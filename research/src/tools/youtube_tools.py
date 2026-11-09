"""YouTube Research Toolset: Niche search, channel upload fetching, transcript hook slicing, and comment pain-point extraction."""

from __future__ import annotations

import re
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List, Optional
from urllib.parse import urlparse

import requests

from config import logger, settings
from src.models import (
    BulkFetchSummary,
    CommentFetchResult,
    CommentItem,
    TranscriptResult,
    TranscriptSegment,
    VideoItem,
)
from src.utils import (
    detect_question_or_pain_point,
    generate_run_id,
    parse_upload_date_to_datetime,
    save_json_state,
)


def _normalize_yt_dlp_entry(entry: Dict[str, Any]) -> Optional[VideoItem]:
    """Convert a raw yt-dlp info_dict entry into a normalized VideoItem."""
    if not entry or not isinstance(entry, dict):
        return None
    video_id = entry.get("id")
    if not video_id:
        return None

    url = entry.get("webpage_url") or f"https://www.youtube.com/watch?v={video_id}"
    upload_date_raw = entry.get("upload_date") or ""
    timestamp = entry.get("timestamp") or entry.get("release_timestamp")
    dt = parse_upload_date_to_datetime(upload_date_raw, timestamp)
    iso_date = dt.isoformat() if dt else upload_date_raw

    return VideoItem(
        platform="youtube",
        video_id=str(video_id),
        url=str(url),
        title=str(entry.get("title") or ""),
        description=str(entry.get("description") or ""),
        caption=str(entry.get("description") or ""),
        view_count=int(entry.get("view_count") or 0),
        like_count=int(entry.get("like_count") or 0),
        comment_count=int(entry.get("comment_count") or 0),
        channel_id=entry.get("channel_id") or entry.get("uploader_id"),
        channel_name=str(
            entry.get("channel") or entry.get("uploader") or entry.get("creator") or ""
        ),
        channel_follower_count=(
            int(entry["channel_follower_count"])
            if entry.get("channel_follower_count") is not None
            else None
        ),
        upload_date=iso_date,
        timestamp=int(timestamp) if timestamp is not None else None,
        duration=float(entry["duration"]) if entry.get("duration") is not None else None,
        raw_metadata={
            "categories": entry.get("categories") or [],
            "tags": (entry.get("tags") or [])[:15],
            "availability": entry.get("availability"),
        },
    )


def _search_via_youtube_api(
    query: str, max_results: int, cutoff_dt: datetime
) -> List[VideoItem]:
    """Fallback/toggle implementation using official YouTube Data API v3 (`search.list` + `videos.list` + `channels.list`)."""
    api_key = settings.YOUTUBE_API_KEY
    if not api_key:
        raise ValueError("YOUTUBE_API_KEY is not configured in .env")

    published_after_rfc3339 = cutoff_dt.strftime("%Y-%m-%dT%H:%M:%SZ")
    search_url = "https://www.googleapis.com/youtube/v3/search"
    video_ids: List[str] = []
    next_page_token: Optional[str] = None

    while len(video_ids) < max_results:
        batch_size = min(50, max_results - len(video_ids))
        params: Dict[str, Any] = {
            "part": "id",
            "q": query,
            "type": "video",
            "order": "viewCount",
            "publishedAfter": published_after_rfc3339,
            "maxResults": batch_size,
            "key": api_key,
        }
        if next_page_token:
            params["pageToken"] = next_page_token

        resp = requests.get(search_url, params=params, timeout=20)
        resp.raise_for_status()
        payload = resp.json()
        items = payload.get("items", [])
        for item in items:
            vid = item.get("id", {}).get("videoId")
            if vid:
                video_ids.append(vid)
        next_page_token = payload.get("nextPageToken")
        if not next_page_token or not items:
            break

    if not video_ids:
        return []

    return _hydrate_youtube_video_ids_via_api(video_ids, api_key)


def _hydrate_youtube_video_ids_via_api(
    video_ids: List[str], api_key: str
) -> List[VideoItem]:
    """Hydrate up to N video IDs in batches of 50 using `videos.list` (1 unit per 50 videos) and `channels.list`."""
    results: List[VideoItem] = []
    channel_Map: Dict[str, int] = {}
    raw_video_objects: List[Dict[str, Any]] = []

    for i in range(0, len(video_ids), 50):
        chunk = video_ids[i : i + 50]
        v_resp = requests.get(
            "https://www.googleapis.com/youtube/v3/videos",
            params={
                "part": "snippet,statistics,contentDetails",
                "id": ",".join(chunk),
                "key": api_key,
            },
            timeout=20,
        )
        v_resp.raise_for_status()
        raw_video_objects.extend(v_resp.json().get("items", []))

    # Collect unique channel IDs to fetch subscriber counts in batches of 50
    unique_channel_ids = list(
        {
            v.get("snippet", {}).get("channelId")
            for v in raw_video_objects
            if v.get("snippet", {}).get("channelId")
        }
    )
    for i in range(0, len(unique_channel_ids), 50):
        c_chunk = unique_channel_ids[i : i + 50]
        c_resp = requests.get(
            "https://www.googleapis.com/youtube/v3/channels",
            params={
                "part": "statistics",
                "id": ",".join(c_chunk),
                "key": api_key,
            },
            timeout=20,
        )
        if c_resp.ok:
            for c_item in c_resp.json().get("items", []):
                cid = c_item.get("id")
                subs = c_item.get("statistics", {}).get("subscriberCount")
                if cid and subs is not None:
                    channel_Map[cid] = int(subs)

    for v in raw_video_objects:
        vid = v.get("id")
        snippet = v.get("snippet", {})
        stats = v.get("statistics", {})
        content_details = v.get("contentDetails", {})
        cid = snippet.get("channelId")
        published_at = snippet.get("publishedAt", "")
        dt = parse_upload_date_to_datetime(published_at)
        duration_sec = _parse_iso8601_duration(content_details.get("duration", ""))

        results.append(
            VideoItem(
                platform="youtube",
                video_id=vid,
                url=f"https://www.youtube.com/watch?v={vid}",
                title=snippet.get("title", ""),
                description=snippet.get("description", ""),
                caption=snippet.get("description", ""),
                view_count=int(stats.get("viewCount", 0)),
                like_count=int(stats.get("likeCount", 0)),
                comment_count=int(stats.get("commentCount", 0)),
                channel_id=cid,
                channel_name=snippet.get("channelTitle", ""),
                channel_follower_count=channel_Map.get(cid),
                upload_date=dt.isoformat() if dt else published_at,
                timestamp=int(dt.timestamp()) if dt else None,
                duration=duration_sec,
            )
        )
    return results


def _parse_iso8601_duration(duration_str: str) -> Optional[float]:
    """Parse ISO-8601 duration (e.g., 'PT1M32S') into total seconds."""
    if not duration_str:
        return None
    match = re.fullmatch(
        r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?", duration_str.strip()
    )
    if not match:
        return None
    hours = float(match.group(1) or 0)
    minutes = float(match.group(2) or 0)
    seconds = float(match.group(3) or 0)
    return hours * 3600 + minutes * 60 + seconds


def yt_search_niche_videos(
    query: str,
    max_results: int = 50,
    published_after_days: int = 14,
    use_official_api: bool = False,
) -> BulkFetchSummary:
    """Search YouTube for niche videos/Shorts using zero-quota `yt-dlp` (or optional YouTube Data API v3).

    Saves the full dataset to `workspace/data/{run_id}_raw.json` and returns a lightweight
    `BulkFetchSummary` to protect the calling AI agent's context window.

    Args:
        query: Keyword or niche search query (e.g., "AI automation agency", "obsidian workflow #shorts").
        max_results: Maximum number of video results to inspect (default: 50).
        published_after_days: Filter to videos published within the last N days (default: 14).
        use_official_api: If True and YOUTUBE_API_KEY is set, uses YouTube Data API v3 instead of yt-dlp.

    Returns:
        BulkFetchSummary containing `raw_data_filepath`, `total_fetched`, and top 3 preview items.
    """
    run_id = generate_run_id("yt_search")
    cutoff_dt = datetime.now(timezone.utc) - timedelta(days=max(1, published_after_days))
    cutoff_yyyymmdd = cutoff_dt.strftime("%Y%m%d")
    warnings: List[str] = []
    videos: List[VideoItem] = []
    method_used = "yt-dlp"

    if use_official_api and settings.YOUTUBE_API_KEY:
        try:
            method_used = "youtube_api"
            videos = _search_via_youtube_api(query, max_results, cutoff_dt)
        except Exception as exc:
            warnings.append(
                f"YouTube API search failed ({exc}); falling back to zero-quota yt-dlp."
            )
            method_used = "yt-dlp"

    if method_used == "yt-dlp":
        try:
            import yt_dlp

            ydl_opts: Dict[str, Any] = {
                "quiet": True,
                "no_warnings": True,
                "extract_flat": False,
                "skip_download": True,
                "ignoreerrors": True,
                "daterange": yt_dlp.utils.DateRange(start=cutoff_yyyymmdd),
            }
            search_spec = f"ytsearch{max_results}:{query}"
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                info = ydl.extract_info(search_spec, download=False)
                entries = (info or {}).get("entries") or []
                for entry in entries:
                    item = _normalize_yt_dlp_entry(entry)
                    if not item:
                        continue
                    dt = parse_upload_date_to_datetime(item.upload_date, item.timestamp)
                    if dt and dt < cutoff_dt:
                        continue
                    videos.append(item)
        except Exception as exc:
            logger.error("yt-dlp niche search failed: %s", exc)
            warnings.append(f"yt-dlp error: {exc}")

    # Sort descending by view_count
    videos.sort(key=lambda v: v.view_count, reverse=True)
    raw_filepath = save_json_state(videos, f"{run_id}_raw.json")

    preview = [
        {
            "video_id": v.video_id,
            "title": v.title,
            "view_count": v.view_count,
            "channel_name": v.channel_name,
            "upload_date": v.upload_date,
            "url": v.url,
        }
        for v in videos[:3]
    ]

    return BulkFetchSummary(
        status=("partial" if warnings else "success") if videos else ("partial" if not warnings else "error"),
        run_id=run_id,
        platform="youtube",
        source_type="niche_search",
        query_or_target=query,
        method_used=method_used,
        total_fetched=len(videos),
        raw_data_filepath=str(raw_filepath),
        preview_items=preview,
        warnings=warnings,
    )


def _resolve_channel_uploads_playlist_id(
    channel_url_or_id: str, api_key: str
) -> Optional[str]:
    """Convert a `UC...` channel ID or handle into its `UU...` uploads playlist ID (1 quota unit)."""
    clean = channel_url_or_id.strip()
    # Direct UC... channel ID -> replace leading UC with UU
    if clean.startswith("UC") and len(clean) >= 20 and "/" not in clean:
        return "UU" + clean[2:]

    # Extract UC... or @handle from URL if provided
    handle: Optional[str] = None
    if "youtube.com" in clean:
        parsed = urlparse(clean)
        parts = [p for p in parsed.path.split("/") if p]
        if len(parts) >= 2 and parts[0] == "channel" and parts[1].startswith("UC"):
            return "UU" + parts[1][2:]
        if parts and parts[0].startswith("@"):
            handle = parts[0]
    elif clean.startswith("@"):
        handle = clean

    if handle:
        resp = requests.get(
            "https://www.googleapis.com/youtube/v3/channels",
            params={"part": "contentDetails", "forHandle": handle, "key": api_key},
            timeout=15,
        )
        if resp.ok:
            items = resp.json().get("items", [])
            if items:
                return (
                    items[0]
                    .get("contentDetails", {})
                    .get("relatedPlaylists", {})
                    .get("uploads")
                )
    return None


def yt_fetch_channel_uploads(
    channel_url_or_id: str, max_results: int = 30
) -> BulkFetchSummary:
    """Fetch recent uploads from a YouTube channel to establish a creator baseline and spot outliers.

    Supports BOTH:
      1. The 1-quota-unit YouTube Data API v3 workaround (converting `UC...` channel ID to `UU...`
         uploads playlist ID via `playlistItems.list` + `videos.list`) when `YOUTUBE_API_KEY` is configured.
      2. A zero-API `yt-dlp` fallback that scrapes `/videos` and `/shorts` tabs directly.

    Args:
        channel_url_or_id: A YouTube channel ID (`UC...`), handle (`@creator`), or full channel URL.
        max_results: Maximum recent uploads to retrieve (default: 30).

    Returns:
        BulkFetchSummary with `raw_data_filepath` pointing to `workspace/data/{run_id}_raw.json`.
    """
    run_id = generate_run_id("yt_channel")
    warnings: List[str] = []
    videos: List[VideoItem] = []
    method_used = "yt-dlp"

    # Attempt 1-quota-unit UC->UU playlistItems.list workaround if API key exists
    if settings.YOUTUBE_API_KEY:
        try:
            uploads_playlist_id = _resolve_channel_uploads_playlist_id(
                channel_url_or_id, settings.YOUTUBE_API_KEY
            )
            if uploads_playlist_id:
                method_used = "youtube_api_uu_playlist"
                video_ids: List[str] = []
                next_page_token: Optional[str] = None
                while len(video_ids) < max_results:
                    batch = min(50, max_results - len(video_ids))
                    params: Dict[str, Any] = {
                        "part": "contentDetails",
                        "playlistId": uploads_playlist_id,
                        "maxResults": batch,
                        "key": settings.YOUTUBE_API_KEY,
                    }
                    if next_page_token:
                        params["pageToken"] = next_page_token
                    resp = requests.get(
                        "https://www.googleapis.com/youtube/v3/playlistItems",
                        params=params,
                        timeout=20,
                    )
                    resp.raise_for_status()
                    data = resp.json()
                    for item in data.get("items", []):
                        vid = item.get("contentDetails", {}).get("videoId")
                        if vid:
                            video_ids.append(vid)
                    next_page_token = data.get("nextPageToken")
                    if not next_page_token or not data.get("items"):
                        break

                if video_ids:
                    videos = _hydrate_youtube_video_ids_via_api(
                        video_ids[:max_results], settings.YOUTUBE_API_KEY
                    )
        except Exception as exc:
            warnings.append(
                f"1-unit UU playlist API fetch failed ({exc}); falling back to zero-API yt-dlp."
            )
            method_used = "yt-dlp"

    # Zero-API yt-dlp fallback for /videos and /shorts tabs
    if not videos:
        method_used = "yt-dlp"
        clean_target = channel_url_or_id.strip().rstrip("/")
        if clean_target.startswith("UC") and "/" not in clean_target:
            base_channel_url = f"https://www.youtube.com/channel/{clean_target}"
        elif clean_target.startswith("@"):
            base_channel_url = f"https://www.youtube.com/{clean_target}"
        elif clean_target.startswith("http"):
            # Strip trailing /videos or /shorts if already present
            base_channel_url = re.sub(r"/(videos|shorts|streams|featured)$", "", clean_target)
        else:
            base_channel_url = f"https://www.youtube.com/@{clean_target}"

        tabs_to_scrape = [f"{base_channel_url}/videos", f"{base_channel_url}/shorts"]
        per_tab_limit = max(1, (max_results + 1) // 2)
        seen_ids: set[str] = set()

        try:
            import yt_dlp

            ydl_opts: Dict[str, Any] = {
                "quiet": True,
                "no_warnings": True,
                "extract_flat": False,
                "skip_download": True,
                "ignoreerrors": True,
                "playlistend": per_tab_limit,
            }
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                for tab_url in tabs_to_scrape:
                    if len(videos) >= max_results:
                        break
                    try:
                        info = ydl.extract_info(tab_url, download=False)
                        entries = (info or {}).get("entries") or []
                        for entry in entries:
                            item = _normalize_yt_dlp_entry(entry)
                            if item and item.video_id not in seen_ids:
                                seen_ids.add(item.video_id)
                                videos.append(item)
                                if len(videos) >= max_results:
                                    break
                    except Exception as tab_exc:
                        warnings.append(f"Tab scrape notice ({tab_url}): {tab_exc}")
        except Exception as exc:
            logger.error("yt-dlp channel upload fetch failed: %s", exc)
            warnings.append(f"yt-dlp channel error: {exc}")

    raw_filepath = save_json_state(videos, f"{run_id}_raw.json")
    preview = [
        {
            "video_id": v.video_id,
            "title": v.title,
            "view_count": v.view_count,
            "like_count": v.like_count,
            "upload_date": v.upload_date,
            "url": v.url,
        }
        for v in videos[:3]
    ]

    return BulkFetchSummary(
        status=("partial" if warnings else "success") if videos else ("partial" if not warnings else "error"),
        run_id=run_id,
        platform="youtube",
        source_type="channel_uploads",
        query_or_target=channel_url_or_id,
        method_used=method_used,
        total_fetched=len(videos),
        raw_data_filepath=str(raw_filepath),
        preview_items=preview,
        warnings=warnings,
    )


def _extract_youtube_id(video_id_or_url: str) -> str:
    """Extract the 11-character YouTube video ID if a full URL was passed."""
    clean = video_id_or_url.strip()
    if "youtube.com" in clean or "youtu.be" in clean:
        match = re.search(r"(?:v=|/shorts/|youtu\.be/|/embed/)([A-Za-z0-9_-]{11})", clean)
        if match:
            return match.group(1)
    return clean


def yt_get_video_transcript(
    video_id: str, hook_seconds: int = 15
) -> TranscriptResult:
    """Fetch captions for a YouTube video using `youtube-transcript-api` and slice the spoken hook.

    Automatically isolates the first `hook_seconds` (default 15s) into `hook_text` and
    `hook_first_15_sec` alongside `full_transcript` so the agent can deconstruct the opening hook.

    Args:
        video_id: YouTube video ID (or full YouTube video/Shorts URL).
        hook_seconds: Number of seconds from the beginning of the video to classify as the hook (default: 15).

    Returns:
        TranscriptResult containing `hook_text`, `hook_first_15_sec`, `full_transcript`, and timed segments.
    """
    clean_id = _extract_youtube_id(video_id)
    try:
        from youtube_transcript_api import YouTubeTranscriptApi

        raw_segments: List[Dict[str, Any]] = []
        # Support both youtube-transcript-api >= 1.0 instance `.fetch()` and 0.6.x `.get_transcript()`
        if hasattr(YouTubeTranscriptApi, "get_transcript"):
            try:
                raw_segments = YouTubeTranscriptApi.get_transcript(
                    clean_id, languages=["en", "en-US", "en-GB"]
                )
            except Exception:
                transcript_list = YouTubeTranscriptApi.list_transcripts(clean_id)
                first_available = next(iter(transcript_list))
                raw_segments = first_available.fetch()
        else:
            ytt_api = YouTubeTranscriptApi()
            try:
                fetched = ytt_api.fetch(clean_id, languages=["en", "en-US", "en-GB"])
            except Exception:
                fetched = next(iter(ytt_api.list(clean_id))).fetch()
            raw_segments = (
                fetched.to_raw_data() if hasattr(fetched, "to_raw_data") else list(fetched)
            )

        segments: List[TranscriptSegment] = []
        hook_parts: List[str] = []
        full_parts: List[str] = []

        for seg in raw_segments:
            if isinstance(seg, dict):
                start = float(seg.get("start", 0.0))
                duration = float(seg.get("duration", 0.0))
                text = str(seg.get("text", "")).replace("\n", " ").strip()
            else:
                start = float(getattr(seg, "start", 0.0))
                duration = float(getattr(seg, "duration", 0.0))
                text = str(getattr(seg, "text", "")).replace("\n", " ").strip()

            if not text:
                continue
            segments.append(
                TranscriptSegment(start=start, duration=duration, text=text)
            )
            full_parts.append(text)
            if start < float(hook_seconds):
                hook_parts.append(text)

        hook_str = " ".join(hook_parts).strip()
        full_str = " ".join(full_parts).strip()
        return TranscriptResult(
            status="success",
            video_id_or_url=clean_id,
            engine_used="youtube-transcript-api",
            hook_seconds=hook_seconds,
            hook_text=hook_str,
            hook_first_15_sec=hook_str,
            full_transcript=full_str,
            word_count=len(full_str.split()) if full_str else 0,
            segments=segments,
        )

    except Exception as exc:
        logger.warning(
            "youtube-transcript-api failed for %s: %s", clean_id, exc
        )
        return TranscriptResult(
            status="error",
            video_id_or_url=clean_id,
            engine_used="youtube-transcript-api",
            hook_seconds=hook_seconds,
            error_message=f"Transcript unavailable or disabled for {clean_id}: {exc}",
        )


def yt_get_top_comments(
    video_id: str, max_comments: int = 25
) -> CommentFetchResult:
    """Fetch top/most-liked comments on a YouTube video and highlight viewer questions & pain points.

    Uses the official YouTube Data API v3 (`commentThreads.list` sorted by relevance) if
    `YOUTUBE_API_KEY` is configured, or falls back to zero-quota `yt-dlp` comment extraction.
    Automatically flags comments containing question triggers (`?`, `how`, `can you`, `tutorial`,
    `tried`, `issue`, etc.).

    Args:
        video_id: YouTube video ID (or full YouTube watch/Shorts URL).
        max_comments: Maximum top comments to retrieve (default: 25).

    Returns:
        CommentFetchResult with `highlighted_pain_points` and `top_comments`.
    """
    clean_id = _extract_youtube_id(video_id)
    comments: List[CommentItem] = []
    method_used = "yt-dlp"

    if settings.YOUTUBE_API_KEY:
        try:
            method_used = "youtube_api"
            resp = requests.get(
                "https://www.googleapis.com/youtube/v3/commentThreads",
                params={
                    "part": "snippet",
                    "videoId": clean_id,
                    "order": "relevance",
                    "maxResults": min(100, max_comments),
                    "textFormat": "plainText",
                    "key": settings.YOUTUBE_API_KEY,
                },
                timeout=20,
            )
            resp.raise_for_status()
            for item in resp.json().get("items", []):
                top_c = (
                    item.get("snippet", {})
                    .get("topLevelComment", {})
                    .get("snippet", {})
                )
                text = str(top_c.get("textDisplay") or "").strip()
                if not text:
                    continue
                is_qp, triggers = detect_question_or_pain_point(text)
                comments.append(
                    CommentItem(
                        comment_id=str(item.get("id") or ""),
                        author=str(top_c.get("authorDisplayName") or ""),
                        text=text,
                        like_count=int(top_c.get("likeCount") or 0),
                        published_at=top_c.get("publishedAt"),
                        is_question_or_pain_point=is_qp,
                        matched_triggers=triggers,
                    )
                )
        except Exception as exc:
            logger.warning(
                "YouTube API comments failed for %s (%s); falling back to yt-dlp.",
                clean_id,
                exc,
            )
            method_used = "yt-dlp"

    if not comments:
        method_used = "yt-dlp"
        try:
            import yt_dlp

            ydl_opts: Dict[str, Any] = {
                "quiet": True,
                "no_warnings": True,
                "skip_download": True,
                "getcomments": True,
                "extractor_args": {
                    "youtube": {
                        "max_comments": [str(max_comments), str(max_comments), "0", "0"],
                        "comment_sort": ["top"],
                    }
                },
            }
            url = f"https://www.youtube.com/watch?v={clean_id}"
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                info = ydl.extract_info(url, download=False)
                raw_comments = (info or {}).get("comments") or []
                for c in raw_comments[:max_comments]:
                    text = str(c.get("text") or "").strip()
                    if not text:
                        continue
                    is_qp, triggers = detect_question_or_pain_point(text)
                    comments.append(
                        CommentItem(
                            comment_id=str(c.get("id") or ""),
                            author=str(c.get("author") or ""),
                            text=text,
                            like_count=int(c.get("like_count") or 0),
                            published_at=str(c.get("timestamp") or ""),
                            is_question_or_pain_point=is_qp,
                            matched_triggers=triggers,
                        )
                    )
        except Exception as exc:
            return CommentFetchResult(
                status="error",
                video_id=clean_id,
                method_used=method_used,
                error_message=f"Failed to fetch comments for {clean_id}: {exc}",
            )

    # Sort comments by like_count descending
    comments.sort(key=lambda c: c.like_count, reverse=True)
    highlighted = [c for c in comments if c.is_question_or_pain_point]

    return CommentFetchResult(
        status="success",
        video_id=clean_id,
        method_used=method_used,
        total_comments_fetched=len(comments),
        question_pain_point_count=len(highlighted),
        highlighted_pain_points=highlighted,
        top_comments=comments,
    )
