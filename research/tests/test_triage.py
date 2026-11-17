import io
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from config import settings
from src.models import OutlierItem
from src.tools.analysis_tools import build_ideation_payload
from src.tools.triage_tools import triage_outliers
from src.utils import load_json_state


def response(on_niche=0.9, reusable=0.9):
    data = {
        "answers": {
            "on_niche": {"type": "noul", "noul": on_niche},
            "reusable": {"type": "noul", "noul": reusable},
            "hook_type": {"type": "choice", "choice": "question", "confidence": 0.9,
                          "probabilities": {"question": 0.9, "other": 0.1}},
            "format": {"type": "choice", "choice": "talking head", "confidence": 0.9,
                       "probabilities": {"talking head": 0.9, "other": 0.1}},
        },
        "usage": {"input_tokens": 120},
    }
    result = io.BytesIO(json.dumps(data).encode())
    result.status = 200
    return result


class TriageTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        patcher = patch.object(settings, "DATA_DIR", self.root)
        patcher.start()
        self.addCleanup(patcher.stop)
        key = patch.dict(os.environ, {"TYPESAFE_API_KEY": "test-key"})
        key.start()
        self.addCleanup(key.stop)
        self.records = [{
            "rank": index + 1,
            "video": {"platform": "youtube", "video_id": str(index),
                      "url": f"https://example.com/{index}", "title": f"title-{index}",
                      "caption": "caption", "description": "description"},
            "metrics": {"creator_baseline_views": 100, "baseline_type": "creator_median_views",
                        "creator_outlier_ratio": 3, "hours_since_published": None,
                        "velocity_score": None, "engagement_rate": None, "composite_rank_score": 2},
            "hook_text": "Existing hook",
        } for index in range(3)]
        self.path = self.root / "case_outliers.json"
        self.write()

    def write(self, bare=False):
        data = self.records if bare else {"run_id": "case", "outliers_found": 3, "top_outliers": self.records}
        self.path.write_text(json.dumps(data), encoding="utf-8")

    @patch("src.tools.triage_tools.urlopen")
    def test_filter_and_existing_loader_and_enrichment(self, http):
        def judge(request, timeout):
            body = json.loads(request.data)
            self.assertEqual(timeout, 10)
            self.assertEqual(request.method, "POST")
            self.assertEqual(request.full_url, "https://api.typesafe.ai/v1/systemone")
            self.assertEqual(request.get_header("Authorization"), "Bearer test-key")
            self.assertEqual(body["model"], "jev-latest")
            self.assertEqual(set(body["questions"]), {"on_niche", "reusable", "hook_type", "format"})
            self.assertIn("Existing hook", body["state"])
            self.assertIn("caption", body["state"])
            self.assertLessEqual(len(body["state"]), 2000)
            if "title-1" in body["state"]:
                return response(0.49, 0.9)
            if "title-2" in body["state"]:
                return response(0.9, 0.49)
            return response(0.5, 0.5)
        http.side_effect = judge
        summary = triage_outliers(str(self.path), "science")
        self.assertEqual(summary["input_count"], 3)
        self.assertEqual(summary["passed_count"], 1)
        self.assertEqual(summary["failed_request_count"], 0)
        self.assertEqual(summary["total_input_tokens"], 360)
        self.assertEqual(http.call_count, 3)
        self.assertEqual(Path(summary["output_path"]), self.root / "case_triaged.json")
        saved = load_json_state(summary["output_path"])
        self.assertEqual(saved["outliers_found"], 1)
        self.assertTrue(saved["top_outliers"][0]["triage"]["passed"])
        self.assertEqual(OutlierItem(**saved["top_outliers"][0]).video.video_id, "0")
        payload = build_ideation_payload(summary["output_path"], auto_enrich=False)
        self.assertNotEqual(payload.status, "error")
        self.assertEqual(payload.run_id, "case")
        self.assertEqual(len(payload.enriched_outliers), 1)

    @patch("src.tools.triage_tools.urlopen")
    def test_no_key_passes_everything_including_with_budget(self, http):
        with patch.dict(os.environ, {"TYPESAFE_API_KEY": ""}):
            summary = triage_outliers(str(self.path), "science", max_items=1)
        self.assertEqual(summary["passed_count"], 3)
        self.assertEqual(summary["failed_request_count"], 0)
        self.assertEqual(summary["total_input_tokens"], 0)
        self.assertTrue(all(item["triage"] is None for item in load_json_state(summary["output_path"])["top_outliers"]))
        http.assert_not_called()

    @patch("src.tools.triage_tools.urlopen")
    def test_failures_pass_through(self, http):
        bad_json = io.BytesIO(b"bad json")
        bad_json.status = 200
        non_200 = io.BytesIO(b"{}")
        non_200.status = 503
        http.side_effect = [TimeoutError("timeout"), bad_json, non_200]
        summary = triage_outliers(str(self.path), "science")
        self.assertEqual(summary["passed_count"], 3)
        self.assertEqual(summary["failed_request_count"], 3)

    @patch("src.tools.triage_tools.urlopen")
    def test_invalid_answers_pass_through(self, http):
        http.side_effect = lambda *a, **kw: response(on_niche=float("nan"))
        summary = triage_outliers(str(self.path), "science")
        self.assertEqual(summary["passed_count"], 3)
        self.assertEqual(summary["failed_request_count"], 3)

    @patch("src.tools.triage_tools.urlopen")
    def test_budget_preserves_unassessed_and_bare_list(self, http):
        self.write(bare=True)
        http.side_effect = lambda *a, **kw: response(0.1)
        summary = triage_outliers(str(self.path), "science", max_items=1)
        self.assertEqual(http.call_count, 1)
        self.assertEqual(summary["passed_count"], 2)
        saved = load_json_state(summary["output_path"])
        self.assertEqual([OutlierItem(**item).rank for item in saved], [2, 3])
        self.assertTrue(all(item["triage"] is None for item in saved))

    @patch("src.tools.triage_tools.urlopen")
    def test_state_truncation(self, http):
        self.records[0]["video"]["caption"] = "x" * 4000
        self.write()
        def judge(request, timeout):
            self.assertEqual(len(json.loads(request.data)["state"]), 2000)
            return response()
        http.side_effect = judge
        triage_outliers(str(self.path), "science", max_items=1)

    def test_no_key_cli_synthetic_file(self):
        result = subprocess.run(
            [sys.executable, str(settings.BASE_DIR / "cli.py"), "analysis", "triage",
             "--outliers-filepath", str(self.path), "--niche", "science"],
            env={**os.environ, "TYPESAFE_API_KEY": ""},
            capture_output=True, text=True, timeout=30,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout)["passed_count"], 3)


if __name__ == "__main__":
    unittest.main()
