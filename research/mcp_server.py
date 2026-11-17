"""FastMCP Server Wrapper exposing all 9 atomic Content Research & Outlier Detection tools over stdio."""

from __future__ import annotations

from typing import Any, Dict

from mcp.server.fastmcp import FastMCP

from src.tools.analysis_tools import (
    build_ideation_payload as _build_ideation_payload,
    calculate_outliers as _calculate_outliers,
)
from src.tools.instagram_tools import (
    ig_extract_and_transcribe_reel as _ig_extract_and_transcribe_reel,
    ig_fetch_profile_reels as _ig_fetch_profile_reels,
)
from src.tools.reddit_tools import (
    reddit_fetch_subreddit_trends as _reddit_fetch_subreddit_trends,
)
from src.tools.youtube_tools import (
    yt_fetch_channel_uploads as _yt_fetch_channel_uploads,
    yt_get_top_comments as _yt_get_top_comments,
    yt_get_video_transcript as _yt_get_video_transcript,
    yt_search_niche_videos as _yt_search_niche_videos,
)
from src.utils import to_serializable
from src.tools.triage_tools import triage_outliers as _triage_outliers
from src.brief import build_brief as _build_brief, handoff as _handoff

mcp = FastMCP("content-research-outlier-tools")


@mcp.tool()
def yt_search_niche_videos(
    query: str,
    max_results: int = 50,
    published_after_days: int = 14,
    use_official_api: bool = False,
) -> Dict[str, Any]:
    """Search YouTube for niche videos/Shorts using zero-quota yt-dlp (or YouTube Data API v3).

    Saves the raw dataset to `workspace/data/{run_id}_raw.json` and returns a lightweight summary + filepath.
    """
    result = _yt_search_niche_videos(
        query=query,
        max_results=max_results,
        published_after_days=published_after_days,
        use_official_api=use_official_api,
    )
    return to_serializable(result)


@mcp.tool()
def yt_fetch_channel_uploads(
    channel_url_or_id: str, max_results: int = 30
) -> Dict[str, Any]:
    """Fetch recent uploads from a YouTube channel (`UC...` -> `UU...` 1-unit API trick or zero-API yt-dlp fallback).

    Saves the raw dataset to `workspace/data/{run_id}_raw.json` and returns a lightweight summary + filepath.
    """
    result = _yt_fetch_channel_uploads(
        channel_url_or_id=channel_url_or_id, max_results=max_results
    )
    return to_serializable(result)


@mcp.tool()
def yt_get_video_transcript(
    video_id: str, hook_seconds: int = 15
) -> Dict[str, Any]:
    """Fetch YouTube video captions via `youtube-transcript-api` and slice the first `hook_seconds` into `hook_text`."""
    result = _yt_get_video_transcript(video_id=video_id, hook_seconds=hook_seconds)
    return to_serializable(result)


@mcp.tool()
def yt_get_top_comments(
    video_id: str, max_comments: int = 25
) -> Dict[str, Any]:
    """Fetch top/most-liked comments on a YouTube video and highlight comments matching question/pain-point triggers."""
    result = _yt_get_top_comments(video_id=video_id, max_comments=max_comments)
    return to_serializable(result)


@mcp.tool()
def ig_fetch_profile_reels(
    username: str, max_count: int = 20, method: str = "instaloader"
) -> Dict[str, Any]:
    """Fetch recent Instagram Reels using instaloader, instagrapi, yt-dlp, or the opt-in Apify API.

    Saves the raw dataset to `workspace/data/{run_id}_raw.json` and returns a lightweight summary + filepath.
    """
    result = _ig_fetch_profile_reels(
        username=username, max_count=max_count, method=method
    )
    return to_serializable(result)


@mcp.tool()
def ig_extract_and_transcribe_reel(
    reel_url: str, engine: str = "faster-whisper"
) -> Dict[str, Any]:
    """Download only the audio stream of a viral Instagram Reel via `yt-dlp` and transcribe with `faster-whisper` or Groq."""
    result = _ig_extract_and_transcribe_reel(reel_url=reel_url, engine=engine)
    return to_serializable(result)


@mcp.tool()
def reddit_fetch_subreddit_trends(
    subreddit: str, timeframe: str = "week", limit: int = 20
) -> Dict[str, Any]:
    """Fetch top trending posts and top 5 comments per post from a subreddit via the zero-auth `.json` endpoint."""
    result = _reddit_fetch_subreddit_trends(
        subreddit=subreddit, timeframe=timeframe, limit=limit
    )
    return to_serializable(result)


@mcp.tool()
def calculate_outliers(
    raw_data_filepath: str,
    min_outlier_multiplier: float = 2.5,
    top_n: int = 10,
) -> Dict[str, Any]:
    """Compute Creator Outlier Ratio, Velocity Score, and Engagement Rate and save `{run_id}_outliers.json`."""
    result = _calculate_outliers(
        raw_data_filepath=raw_data_filepath,
        min_outlier_multiplier=min_outlier_multiplier,
        top_n=top_n,
    )
    return to_serializable(result)


@mcp.tool()
def triage_outliers(
    outliers_filepath: str, niche: str, min_prob: float = 0.5,
    max_items: int | None = None,
) -> Dict[str, Any]:
    """Filter outliers with Jev before enrichment; unavailable decisions pass through."""
    return to_serializable(_triage_outliers(outliers_filepath, niche, min_prob, max_items))


@mcp.tool()
def build_ideation_payload(
    outliers_filepath: str, auto_enrich: bool = True
) -> Dict[str, Any]:
    """Enrich top outlier videos/Reels with 15s hooks, transcripts, and comment pain points into a structured ideation payload."""
    result = _build_ideation_payload(
        outliers_filepath=outliers_filepath, auto_enrich=auto_enrich
    )
    return to_serializable(result)


@mcp.tool()
def build_research_brief(niche: str, payload_files: list[str], ideas_file: str) -> Dict[str, Any]:
    """Build a reviewable brief from enriched payloads and agent-authored ideas."""
    return _build_brief(niche, payload_files, ideas_file)

@mcp.tool()
def handoff_selected_idea(brief_file: str, idea_id: str, project_dir: str) -> Dict[str, Any]:
    """Write a user-selected idea and evidence into an existing reel project."""
    return _handoff(brief_file, idea_id, project_dir)

if __name__ == "__main__":
    mcp.run(transport="stdio")
