#!/usr/bin/env python3
"""CLI Wrapper allowing bash-capable AI agents to invoke all research & outlier tools and receive clean JSON on stdout."""

from __future__ import annotations

import argparse
import json
import sys
from typing import Any, List, Optional

from src.brief import build_brief, handoff
from src.tools.analysis_tools import build_ideation_payload, calculate_outliers
from src.tools.triage_tools import triage_outliers
from src.tools.instagram_tools import (
    ig_extract_and_transcribe_reel,
    ig_fetch_profile_reels,
)
from src.tools.reddit_tools import reddit_fetch_subreddit_trends
from src.tools.youtube_tools import (
    yt_fetch_channel_uploads,
    yt_get_top_comments,
    yt_get_video_transcript,
    yt_search_niche_videos,
)
from src.utils import to_serializable


def _emit_json(model_or_dict: Any) -> None:
    """Serialize Pydantic model or dictionary as clean, formatted JSON to stdout."""
    payload = to_serializable(model_or_dict)
    # ASCII escapes keep JSON valid on Windows consoles with legacy code pages.
    sys.stdout.write(json.dumps(payload, indent=2, ensure_ascii=True) + "\n")
    sys.stdout.flush()


def build_parser() -> argparse.ArgumentParser:
    """Build the hierarchical CLI argument parser (`youtube`, `instagram`, `reddit`, `analysis`)."""
    parser = argparse.ArgumentParser(
        prog="cli.py",
        description="AI-Driven Content Research & Outlier Detection Toolset CLI (outputs clean JSON to stdout).",
    )
    subparsers = parser.add_subparsers(dest="domain", required=True)

    # ==========================================================================
    # 1. YOUTUBE DOMAIN (`python cli.py youtube ...`)
    # ==========================================================================
    yt_parser = subparsers.add_parser(
        "youtube", help="YouTube niche search, channel uploads, transcripts, and comments"
    )
    yt_sub = yt_parser.add_subparsers(dest="action", required=True)

    # youtube search-niche
    yt_search = yt_sub.add_parser(
        "search-niche", help="Search niche videos/Shorts via yt-dlp or YouTube API"
    )
    yt_search.add_argument("--query", "-q", required=True, help="Niche keyword query")
    yt_search.add_argument(
        "--max-results", type=int, default=50, help="Max results to fetch (default: 50)"
    )
    yt_search.add_argument(
        "--published-after-days",
        type=int,
        default=14,
        help="Filter to videos published within N days (default: 14)",
    )
    yt_search.add_argument(
        "--use-official-api",
        action="store_true",
        help="Use YouTube Data API v3 if YOUTUBE_API_KEY is configured",
    )

    # youtube fetch-channel
    yt_chan = yt_sub.add_parser(
        "fetch-channel",
        help="Fetch recent channel uploads via 1-unit UU playlist trick or yt-dlp",
    )
    yt_chan.add_argument(
        "--channel-id",
        "--channel-url",
        dest="channel_url_or_id",
        required=True,
        help="YouTube channel ID (UC...), @handle, or URL",
    )
    yt_chan.add_argument(
        "--max-results",
        type=int,
        default=30,
        help="Max channel uploads to fetch (default: 30)",
    )

    # youtube transcript
    yt_tx = yt_sub.add_parser(
        "transcript",
        help="Fetch video captions and slice the first N hook seconds",
    )
    yt_tx.add_argument(
        "--video-id", required=True, help="YouTube video ID or watch/Shorts URL"
    )
    yt_tx.add_argument(
        "--hook-seconds",
        type=int,
        default=15,
        help="Hook slice duration in seconds (default: 15)",
    )

    # youtube comments
    yt_cm = yt_sub.add_parser(
        "comments",
        help="Fetch top comments and highlight question/pain-point triggers",
    )
    yt_cm.add_argument(
        "--video-id", required=True, help="YouTube video ID or watch/Shorts URL"
    )
    yt_cm.add_argument(
        "--max-comments",
        type=int,
        default=25,
        help="Max top comments to fetch (default: 25)",
    )

    # ==========================================================================
    # 2. INSTAGRAM DOMAIN (`python cli.py instagram ...`)
    # ==========================================================================
    ig_parser = subparsers.add_parser(
        "instagram", help="Instagram Reels profile scraping and Whisper transcription"
    )
    ig_sub = ig_parser.add_subparsers(dest="action", required=True)

    # instagram fetch-reels
    ig_reels = ig_sub.add_parser(
        "fetch-reels",
        help="Fetch profile Reels via Instaloader, Instagrapi, yt-dlp, or Apify",
    )
    ig_reels.add_argument(
        "--username", "-u", required=True, help="Instagram username (without @)"
    )
    ig_reels.add_argument(
        "--max-count",
        type=int,
        default=20,
        help="Max Reels to fetch (default: 20)",
    )
    ig_reels.add_argument(
        "--method",
        choices=["instaloader", "instagrapi", "yt-dlp", "apify"],
        default="instaloader",
        help="Scraping method (default: instaloader)",
    )

    # instagram transcribe-reel
    ig_tx = ig_sub.add_parser(
        "transcribe-reel",
        help="Download Reel audio via yt-dlp and transcribe via faster-whisper or groq",
    )
    ig_tx.add_argument(
        "--reel-url", required=True, help="Full Instagram Reel URL or shortcode"
    )
    ig_tx.add_argument(
        "--engine",
        choices=["faster-whisper", "groq"],
        default=None,
        help="Transcription engine (default from .env)",
    )

    # ==========================================================================
    # 3. REDDIT DOMAIN (`python cli.py reddit ...`)
    # ==========================================================================
    rd_parser = subparsers.add_parser(
        "reddit", help="Zero-auth Reddit subreddit trend and comment pain-point discovery"
    )
    rd_sub = rd_parser.add_subparsers(dest="action", required=True)

    # reddit fetch-trends
    rd_trends = rd_sub.add_parser(
        "fetch-trends",
        help="Fetch top subreddit posts and top 5 comments per post via .json endpoint",
    )
    rd_trends.add_argument(
        "--subreddit", "-s", required=True, help="Subreddit name (e.g. LocalLLaMA)"
    )
    rd_trends.add_argument(
        "--timeframe",
        "-t",
        choices=["hour", "day", "week", "month", "year", "all"],
        default="week",
        help="Timeframe window (default: week)",
    )
    rd_trends.add_argument(
        "--limit",
        "-l",
        type=int,
        default=20,
        help="Number of top posts to fetch (default: 20)",
    )

    # ==========================================================================
    # 4. ANALYSIS DOMAIN (`python cli.py analysis ...`)
    # ==========================================================================
    an_parser = subparsers.add_parser(
        "analysis", help="Outlier calculation engine and structured ideation payload builder"
    )
    an_sub = an_parser.add_subparsers(dest="action", required=True)

    # analysis calculate-outliers
    an_calc = an_sub.add_parser(
        "calculate-outliers",
        help="Compute Creator Outlier Ratio, Velocity Score, and Engagement Rate",
    )
    an_calc.add_argument(
        "--raw-data-filepath",
        "-f",
        required=True,
        help="Path to workspace/data/{run_id}_raw.json",
    )
    an_calc.add_argument(
        "--min-outlier-multiplier",
        "-m",
        type=float,
        default=2.5,
        help="Minimum outlier multiplier threshold (default: 2.5)",
    )
    an_calc.add_argument(
        "--top-n",
        "-n",
        type=int,
        default=10,
        help="Number of top outliers to output (default: 10)",
    )

    an_triage = an_sub.add_parser("triage", help="Filter outliers cheaply with Jev before enrichment")
    an_triage.add_argument("--outliers-filepath", required=True)
    an_triage.add_argument("--niche", required=True)
    an_triage.add_argument("--min-prob", type=float, default=0.5)
    an_triage.add_argument("--max-items", type=int, default=None, help="Maximum items to assess; remaining items pass through")

    # analysis build-payload
    an_pay = an_sub.add_parser(
        "build-payload",
        help="Enrich top outliers with 15s hooks, transcripts, and comments into final ideation payload",
    )
    an_pay.add_argument(
        "--outliers-filepath",
        "-f",
        required=True,
        help="Path to workspace/data/{run_id}_outliers.json",
    )
    an_pay.add_argument(
        "--no-auto-enrich",
        action="store_true",
        help="Skip live transcript/comment enrichment and build payload from existing metadata only",
    )

    brief = subparsers.add_parser("brief", help="Build a sourced research brief or hand off a selected idea")
    bs = brief.add_subparsers(dest="action", required=True)
    build = bs.add_parser("build")
    build.add_argument("--niche", required=True)
    build.add_argument("--payload", action="append", required=True, help="Enriched payload path; repeat for multiple sources")
    build.add_argument("--ideas", required=True, help="JSON array of agent-authored ideas")
    transfer = bs.add_parser("handoff")
    transfer.add_argument("--brief", required=True)
    transfer.add_argument("--idea-id", required=True)
    transfer.add_argument("--project-dir", required=True, help="Existing reel project directory")
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    """CLI entry point."""
    parser = build_parser()
    args = parser.parse_args(argv)

    try:
        if args.domain == "youtube":
            if args.action == "search-niche":
                res = yt_search_niche_videos(
                    query=args.query,
                    max_results=args.max_results,
                    published_after_days=args.published_after_days,
                    use_official_api=args.use_official_api,
                )
            elif args.action == "fetch-channel":
                res = yt_fetch_channel_uploads(
                    channel_url_or_id=args.channel_url_or_id,
                    max_results=args.max_results,
                )
            elif args.action == "transcript":
                res = yt_get_video_transcript(
                    video_id=args.video_id, hook_seconds=args.hook_seconds
                )
            elif args.action == "comments":
                res = yt_get_top_comments(
                    video_id=args.video_id, max_comments=args.max_comments
                )
            else:
                raise ValueError(f"Unsupported youtube action: {args.action}")

        elif args.domain == "instagram":
            if args.action == "fetch-reels":
                res = ig_fetch_profile_reels(
                    username=args.username,
                    max_count=args.max_count,
                    method=args.method,
                )
            elif args.action == "transcribe-reel":
                res = ig_extract_and_transcribe_reel(
                    reel_url=args.reel_url, engine=args.engine
                )
            else:
                raise ValueError(f"Unsupported instagram action: {args.action}")

        elif args.domain == "reddit":
            if args.action == "fetch-trends":
                res = reddit_fetch_subreddit_trends(
                    subreddit=args.subreddit,
                    timeframe=args.timeframe,
                    limit=args.limit,
                )
            else:
                raise ValueError(f"Unsupported reddit action: {args.action}")

        elif args.domain == "analysis":
            if args.action == "calculate-outliers":
                res = calculate_outliers(
                    raw_data_filepath=args.raw_data_filepath,
                    min_outlier_multiplier=args.min_outlier_multiplier,
                    top_n=args.top_n,
                )
            elif args.action == "triage":
                res = triage_outliers(args.outliers_filepath, args.niche, args.min_prob, args.max_items)
            elif args.action == "build-payload":
                res = build_ideation_payload(
                    outliers_filepath=args.outliers_filepath,
                    auto_enrich=not args.no_auto_enrich,
                )
            else:
                raise ValueError(f"Unsupported analysis action: {args.action}")
        elif args.domain == "brief":
            if args.action == "build":
                res = build_brief(args.niche, args.payload, args.ideas)
            else:
                res = handoff(args.brief, args.idea_id, args.project_dir)
        else:
            raise ValueError(f"Unsupported domain: {args.domain}")

        _emit_json(res)
        return 1 if (res.get("status") if isinstance(res, dict) else getattr(res, "status", None)) == "error" else 0

    except Exception as exc:
        _emit_json({"status": "error", "error_message": str(exc)})
        return 1


if __name__ == "__main__":
    sys.exit(main())
