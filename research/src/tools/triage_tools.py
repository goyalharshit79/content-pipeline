"""Cheap, fail-open Jev filtering before transcript and comment enrichment."""

from __future__ import annotations

import json
import math
import os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

from config import settings
from src.models import OutlierItem
from src.tools.analysis_tools import _extract_run_id_from_filepath
from src.utils import load_json_state, save_json_state


HOOK_TYPES = ("question", "bold claim", "story", "demonstration", "list", "other")
FORMATS = ("talking head", "screen recording", "animation or explainer", "b-roll with voiceover", "other")


def _questions(niche: str) -> dict:
    return {
        "on_niche": {
            "type": "noul",
            "instructions": f"Is this video about {niche} or directly useful to an audience interested in {niche}?",
        },
        "reusable": {
            "type": "noul",
            "instructions": "Could the core idea be remade as an original short video without the original creator's footage, face or personal story?",
        },
        "hook_type": {
            "type": "choice", "instructions": "Classify the video's hook.",
            "criteria": {label: label for label in HOOK_TYPES},
        },
        "format": {
            "type": "choice", "instructions": "Classify the video's format.",
            "criteria": {label: label for label in FORMATS},
        },
    }


def _probability(value: object) -> bool:
    return (isinstance(value, (int, float)) and not isinstance(value, bool)
            and math.isfinite(value) and 0 <= value <= 1)


def _judge(state: str, questions: dict, api_key: str) -> tuple[dict | None, int]:
    """Keep transport, JSON, and malformed-answer failures local to one item."""
    try:
        request = Request(
            "https://api.typesafe.ai/v1/systemone",
            data=json.dumps({"model": "jev-latest", "state": state, "questions": questions}).encode("utf-8"),
            headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
            method="POST",
        )
        with urlopen(request, timeout=10) as response:
            if response.status != 200:
                return None, 0
            payload = json.load(response)
        answers = payload["answers"]
        for name in ("on_niche", "reusable"):
            if answers[name]["type"] != "noul" or not _probability(answers[name]["noul"]):
                return None, 0
        for name, labels in (("hook_type", HOOK_TYPES), ("format", FORMATS)):
            answer = answers[name]
            if (answer["type"] != "choice" or answer["choice"] not in labels
                    or not _probability(answer["confidence"])
                    or not isinstance(answer["probabilities"], dict)
                    or not answer["probabilities"]
                    or not all(_probability(p) for p in answer["probabilities"].values())):
                return None, 0
        tokens = payload.get("usage", {}).get("input_tokens", 0)
        if not isinstance(tokens, int) or isinstance(tokens, bool) or tokens < 0:
            tokens = 0
        return answers, tokens
    except Exception:
        # Do not expose transport errors, which may contain credentials.
        return None, 0


def triage_outliers(
    outliers_filepath: str, niche: str, min_prob: float = 0.5,
    max_items: int | None = None,
) -> dict:
    """Filter with Jev; failed and unassessed items pass with null triage.

    max_items limits requests in input order. Accept the calculate_outliers
    envelope or the bare list also accepted by build_ideation_payload.
    """
    if not _probability(min_prob):
        raise ValueError("min_prob must be between 0 and 1")
    if max_items is not None and (isinstance(max_items, bool) or not isinstance(max_items, int) or max_items < 0):
        raise ValueError("max_items must be a non-negative integer")
    data = load_json_state(outliers_filepath)
    records = data.get("top_outliers", []) if isinstance(data, dict) else data
    if not isinstance(records, list):
        raise ValueError("Expected an outlier list or top_outliers envelope")
    items = [OutlierItem(**record) for record in records]
    path = Path(outliers_filepath)
    if not path.is_absolute() and not path.exists():
        base = settings.BASE_DIR / path
        path = base if base.exists() else settings.DATA_DIR / path.name
    run_id = _extract_run_id_from_filepath(str(path))
    output_path = path.resolve().with_name(f"{run_id}_triaged.json")
    api_key = os.getenv("TYPESAFE_API_KEY", "").strip()
    limit = len(items) if max_items is None else min(max_items, len(items))
    results = [(None, 0)] * len(items)
    if api_key and limit:
        questions = _questions(niche)

        def judge(index: int) -> tuple[dict | None, int]:
            video = items[index].video
            record = records[index]
            hook = record.get("hook_text") or record.get("hook_first_15_sec") or video.raw_metadata.get("hook_text") or video.raw_metadata.get("hook_first_15_sec") or ""
            state = f"Title: {video.title}\nCaption/description: {video.caption or video.description}\nHook: {hook}"[:2000]
            return _judge(state, questions, api_key)

        with ThreadPoolExecutor(max_workers=4) as pool:
            results[:limit] = list(pool.map(judge, range(limit)))
    passed = []
    failed_requests = 0
    total_tokens = 0
    for index, (record, (answers, tokens)) in enumerate(zip(records, results)):
        triage = None
        total_tokens += tokens
        if answers is not None:
            triage = dict(answers)
            triage["passed"] = answers["on_niche"]["noul"] >= min_prob and answers["reusable"]["noul"] >= min_prob
        elif api_key and index < limit:
            failed_requests += 1
        if triage is None or triage["passed"]:
            passed.append({**record, "triage": triage})
    if isinstance(data, dict):
        output = {**data, "top_outliers": passed, "outliers_found": len(passed)}
        if "outliers_filepath" in output:
            output["outliers_filepath"] = str(output_path)
    else:
        output = passed
    save_json_state(output, str(output_path))
    return {
        "input_count": len(records), "passed_count": len(passed),
        "failed_request_count": failed_requests, "total_input_tokens": total_tokens,
        "output_path": str(output_path),
    }
