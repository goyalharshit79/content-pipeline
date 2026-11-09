"""Utility functions for rate limiting, cookie management, date parsing, and file state management."""

from __future__ import annotations

import json
import random
import re
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from config import logger, settings


def to_serializable(obj: Any) -> Any:
    """Recursively convert Pydantic v1/v2 models, lists, or dicts into JSON-serializable structures."""
    if hasattr(obj, "model_dump"):
        return obj.model_dump(mode="json")
    if hasattr(obj, "dict"):
        return obj.dict()
    if isinstance(obj, list):
        return [to_serializable(item) for item in obj]
    if isinstance(obj, dict):
        return {k: to_serializable(v) for k, v in obj.items()}
    return obj


def generate_run_id(prefix: str = "run") -> str:
    """Generate a concise, sortable run identifier (e.g., 'yt_search_20261109_124039_a1b2c3')."""
    clean_prefix = re.sub(r"[^a-zA-Z0-9_]", "_", prefix.lower()).strip("_")
    timestamp = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S")
    short_uid = uuid.uuid4().hex[:6]
    return f"{clean_prefix}_{timestamp}_{short_uid}"


def save_json_state(data: Any, filename: str) -> Path:
    """Save arbitrary JSON-serializable or Pydantic data to workspace/data/{filename}."""
    settings.ensure_directories()
    filepath = settings.DATA_DIR / filename
    payload = to_serializable(data)

    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
    logger.info("Saved state file: %s", filepath)
    return filepath


def load_json_state(filepath: str | Path) -> Any:
    """Load JSON state from disk, resolving relative paths against BASE_DIR or DATA_DIR if needed."""
    path = Path(filepath)
    if not path.is_absolute() and not path.exists():
        candidate_base = settings.BASE_DIR / path
        candidate_data = settings.DATA_DIR / path.name
        if candidate_base.exists():
            path = candidate_base
        elif candidate_data.exists():
            path = candidate_data

    if not path.exists():
        raise FileNotFoundError(f"State file not found: {filepath}")

    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def human_sleep(
    min_seconds: Optional[float] = None, max_seconds: Optional[float] = None
) -> float:
    """Sleep for a randomized human-like interval to protect burner accounts from rate limits."""
    low = min_seconds if min_seconds is not None else settings.IG_MIN_SLEEP_SECONDS
    high = max_seconds if max_seconds is not None else settings.IG_MAX_SLEEP_SECONDS
    delay = random.uniform(max(0.1, low), max(low + 0.1, high))
    logger.debug("Sleeping for %.2f seconds (rate-limit protection)...", delay)
    time.sleep(delay)
    return delay


def get_yt_dlp_cookie_opts() -> Dict[str, Any]:
    """Return yt-dlp cookie configuration using cookies.txt if present, or browser cookies fallback."""
    if settings.COOKIES_FILE_PATH.exists() and settings.COOKIES_FILE_PATH.stat().st_size > 0:
        logger.info("Using cookies file at %s", settings.COOKIES_FILE_PATH)
        return {"cookiefile": str(settings.COOKIES_FILE_PATH)}
    if settings.BROWSER_FOR_COOKIES:
        return {"cookiesfrombrowser": (settings.BROWSER_FOR_COOKIES,)}
    return {}


def parse_upload_date_to_datetime(
    upload_date: Optional[str], timestamp: Optional[int | float] = None
) -> Optional[datetime]:
    """Parse yt-dlp 'YYYYMMDD', ISO-8601 strings, or Unix epoch into a timezone-aware UTC datetime."""
    if timestamp is not None and timestamp > 0:
        try:
            return datetime.fromtimestamp(float(timestamp), tz=timezone.utc)
        except (ValueError, OSError):
            pass

    if not upload_date:
        return None

    clean = str(upload_date).strip()
    if re.fullmatch(r"\d{8}", clean):
        try:
            return datetime.strptime(clean, "%Y%m%d").replace(tzinfo=timezone.utc)
        except ValueError:
            pass

    try:
        iso_clean = clean.replace("Z", "+00:00")
        dt = datetime.fromisoformat(iso_clean)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except ValueError:
        pass

    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", clean):
        try:
            return datetime.strptime(clean, "%Y-%m-%d").replace(tzinfo=timezone.utc)
        except ValueError:
            pass

    return None


def compute_hours_since_published(
    upload_date: Optional[str],
    timestamp: Optional[int | float] = None,
    reference_now: Optional[datetime] = None,
) -> Optional[float]:
    """Compute hours elapsed since publication (clamped to a minimum of 1.0 hour to avoid division by zero)."""
    now = reference_now or datetime.now(timezone.utc)
    dt = parse_upload_date_to_datetime(upload_date, timestamp)
    if dt is None:
        return None
    delta_hours = (now - dt).total_seconds() / 3600.0
    return max(1.0, round(delta_hours, 2)) if delta_hours >= 0 else None


def detect_question_or_pain_point(text: str) -> Tuple[bool, List[str]]:
    """Check if a comment or post text contains question or pain-point trigger tokens."""
    if not text:
        return False, []
    lowered = text.lower()
    matched: List[str] = []
    for trigger in settings.COMMENT_QUESTION_TRIGGERS:
        if trigger == "?":
            if "?" in lowered:
                matched.append("?")
        else:
            pattern = r"\b" + re.escape(trigger.lower()) + r"\b"
            if re.search(pattern, lowered):
                matched.append(trigger)
    return (len(matched) > 0, matched)
