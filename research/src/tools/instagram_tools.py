"""Instagram Reels Toolset: Burner-session Instaloader/Instagrapi scraping (Option B) and yt-dlp + Faster-Whisper/Groq transcription (Option C)."""

from __future__ import annotations

import os
import re
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

import requests

from config import logger, settings
from src.models import (
    BulkFetchSummary,
    TranscriptResult,
    TranscriptSegment,
    VideoItem,
)
from src.utils import (
    generate_run_id,
    get_yt_dlp_cookie_opts,
    human_sleep,
    parse_upload_date_to_datetime,
    save_json_state,
)


def _instaloader_reel_count(post: Any) -> tuple[int, str]:
    """Prefer Reel plays, retaining the source because plays and views may differ."""
    plays = getattr(post, "video_play_count", None)
    if plays is not None:
        return max(0, int(plays)), "video_play_count"
    views = getattr(post, "video_view_count", None)
    if views is not None:
        return max(0, int(views)), "video_view_count"
    return 0, "unavailable"


def _fetch_reels_via_instaloader(
    username: str, max_count: int, warnings: List[str]
) -> List[VideoItem]:
    """Option B1: Fetch Instagram Reels using `instaloader` with burner session files and human-like sleep delays."""
    import instaloader

    L = instaloader.Instaloader(
        download_pictures=False,
        download_videos=False,
        download_video_thumbnails=False,
        download_geotags=False,
        download_comments=False,
        save_metadata=False,
        compress_json=False,
        quiet=True,
    )

    # Load burner session file from workspace/sessions/ if available
    burner_user = settings.IG_BURNER_USERNAME
    if burner_user:
        session_file = settings.SESSIONS_DIR / f"session-{burner_user}"
        if session_file.exists():
            try:
                L.load_session_from_file(burner_user, str(session_file))
                logger.info("Loaded Instaloader session from %s", session_file)
            except Exception as exc:
                raise RuntimeError(f"Could not load Instaloader session: {exc}") from exc
        elif settings.IG_BURNER_PASSWORD:
            try:
                L.login(burner_user, settings.IG_BURNER_PASSWORD)
                L.save_session_to_file(str(session_file))
                logger.info("Logged in and saved Instaloader session to %s", session_file)
            except Exception as exc:
                raise RuntimeError(f"Instaloader login failed: {exc}") from exc

    profile = instaloader.Profile.from_username(L.context, username)
    follower_count = getattr(profile, "followers", None)
    reels: List[VideoItem] = []

    for post in profile.get_posts():
        if len(reels) >= max_count:
            break
        # Instagram distinguishes Reels from other video posts by product_type.
        if not getattr(post, "is_video", False):
            continue
        product_type = getattr(post, "_node", {}).get("product_type")
        if product_type != "clips":
            if not product_type:
                warnings.append("Skipped a video whose Reel type could not be verified.")
            continue

        shortcode = str(post.shortcode)
        caption = str(post.caption or "")
        first_line = caption.splitlines()[0][:120] if caption else f"Reel {shortcode}"
        play_count, count_source = _instaloader_reel_count(post)
        likes_count = int(getattr(post, "likes", 0) or 0)
        comments_count = int(getattr(post, "comments", 0) or 0)
        dt_utc: datetime = post.date_utc.replace(tzinfo=timezone.utc)

        reels.append(
            VideoItem(
                platform="instagram",
                video_id=shortcode,
                shortcode=shortcode,
                url=f"https://www.instagram.com/reel/{shortcode}/",
                title=first_line,
                caption=caption,
                description=caption,
                view_count=play_count,
                play_count=play_count,
                like_count=likes_count,
                comment_count=comments_count,
                channel_id=str(getattr(profile, "userid", "")),
                channel_name=username,
                channel_follower_count=int(follower_count) if follower_count else None,
                upload_date=dt_utc.isoformat(),
                timestamp=int(dt_utc.timestamp()),
                duration=float(getattr(post, "video_duration", 0.0) or 0.0) or None,
                audio_title="Original Audio",
                raw_metadata={"instagram_count_source": count_source},
            )
        )

        # Rate-limit safety between post inspections
        if len(reels) < max_count:
            human_sleep()

    return reels


def _fetch_reels_via_instagrapi(
    username: str, max_count: int, warnings: List[str]
) -> List[VideoItem]:
    """Option B2: Fetch Instagram Reels using `instagrapi` with burner session JSON in `workspace/sessions/`."""
    from instagrapi import Client

    cl = Client()
    cl.delay_range = [
        int(settings.IG_MIN_SLEEP_SECONDS),
        int(settings.IG_MAX_SLEEP_SECONDS),
    ]

    burner_user = settings.IG_BURNER_USERNAME or "default"
    session_json = settings.SESSIONS_DIR / f"instagrapi_{burner_user}.json"
    if session_json.exists():
        try:
            cl.load_settings(str(session_json))
            logger.info("Loaded Instagrapi session settings from %s", session_json)
        except Exception as exc:
            raise RuntimeError(f"Instagrapi session load failed: {exc}") from exc

    if settings.IG_BURNER_USERNAME and settings.IG_BURNER_PASSWORD:
        try:
            cl.login(settings.IG_BURNER_USERNAME, settings.IG_BURNER_PASSWORD)
            cl.dump_settings(str(session_json))
        except Exception as exc:
            raise RuntimeError(f"Instagrapi login failed: {exc}") from exc

    user_info = cl.user_info_by_username(username)
    user_id = str(user_info.pk)
    follower_count = int(getattr(user_info, "follower_count", 0) or 0)

    human_sleep()
    clips = cl.user_clips(int(user_id), amount=max_count)
    reels: List[VideoItem] = []

    for clip in clips:
        shortcode = str(clip.code)
        caption = str(clip.caption_text or "")
        first_line = caption.splitlines()[0][:120] if caption else f"Reel {shortcode}"
        raw_plays = getattr(clip, "play_count", None)
        raw_views = getattr(clip, "view_count", None)
        if raw_plays is not None:
            play_count, count_source = int(raw_plays), "instagrapi.play_count"
        elif raw_views is not None:
            play_count, count_source = int(raw_views), "instagrapi.view_count"
        else:
            play_count, count_source = 0, "unavailable"
        likes_count = int(getattr(clip, "like_count", 0) or 0)
        comments_count = int(getattr(clip, "comment_count", 0) or 0)
        taken_at = getattr(clip, "taken_at", None)
        if isinstance(taken_at, datetime):
            dt_utc = (
                taken_at.replace(tzinfo=timezone.utc)
                if taken_at.tzinfo is None
                else taken_at.astimezone(timezone.utc)
            )
            iso_date = dt_utc.isoformat()
            epoch = int(dt_utc.timestamp())
        else:
            iso_date = ""
            epoch = None

        audio_title = "Original Audio"
        clips_meta = getattr(clip, "clips_metadata", None) or {}
        if isinstance(clips_meta, dict):
            music_info = clips_meta.get("music_info") or {}
            music_asset = music_info.get("music_asset_info") or {}
            if music_asset.get("title"):
                audio_title = str(music_asset["title"])

        reels.append(
            VideoItem(
                platform="instagram",
                video_id=shortcode,
                shortcode=shortcode,
                url=f"https://www.instagram.com/reel/{shortcode}/",
                title=first_line,
                caption=caption,
                description=caption,
                view_count=play_count,
                play_count=play_count,
                like_count=likes_count,
                comment_count=comments_count,
                channel_id=user_id,
                channel_name=username,
                channel_follower_count=follower_count or None,
                upload_date=iso_date,
                timestamp=epoch,
                duration=float(getattr(clip, "video_duration", 0.0) or 0.0) or None,
                audio_title=audio_title,
                raw_metadata={"instagram_count_source": count_source},
            )
        )

    return reels


def _fetch_reels_via_yt_dlp(
    username: str, max_count: int, warnings: List[str]
) -> List[VideoItem]:
    """Option C Fallback: Scrape `https://www.instagram.com/{username}/reels/` via `yt-dlp` with cookies."""
    import yt_dlp

    reels_url = f"https://www.instagram.com/{username.lstrip('@')}/reels/"
    ydl_opts: Dict[str, Any] = {
        "quiet": True,
        "no_warnings": True,
        "extract_flat": False,
        "skip_download": True,
        "ignoreerrors": True,
        "playlistend": max_count,
        **get_yt_dlp_cookie_opts(),
    }

    reels: List[VideoItem] = []
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(reels_url, download=False)
        entries = (info or {}).get("entries") or []
        for entry in entries[:max_count]:
            if not entry or not isinstance(entry, dict):
                continue
            shortcode = str(entry.get("id") or entry.get("display_id") or "")
            if not shortcode:
                continue
            entry_url = str(entry.get("webpage_url") or "")
            if entry_url and "/reel/" not in entry_url:
                warnings.append("Skipped an entry that was not identified as a Reel.")
                continue
            caption = str(entry.get("description") or entry.get("title") or "")
            first_line = (
                caption.splitlines()[0][:120] if caption else f"Reel {shortcode}"
            )
            raw_views = entry.get("view_count")
            play_count = int(raw_views) if raw_views is not None else 0
            count_source = "yt_dlp.view_count" if raw_views is not None else "unavailable"
            likes_count = int(entry.get("like_count") or 0)
            comments_count = int(entry.get("comment_count") or 0)
            timestamp = entry.get("timestamp")
            dt = parse_upload_date_to_datetime(entry.get("upload_date"), timestamp)

            reels.append(
                VideoItem(
                    platform="instagram",
                    video_id=shortcode,
                    shortcode=shortcode,
                    url=entry.get("webpage_url")
                    or f"https://www.instagram.com/reel/{shortcode}/",
                    title=first_line,
                    caption=caption,
                    description=caption,
                    view_count=play_count,
                    play_count=play_count,
                    like_count=likes_count,
                    comment_count=comments_count,
                    channel_id=str(entry.get("channel_id") or entry.get("uploader_id") or ""),
                    channel_name=username.lstrip("@"),
                    upload_date=dt.isoformat() if dt else "",
                    timestamp=int(timestamp) if timestamp else None,
                    duration=float(entry["duration"]) if entry.get("duration") else None,
                    audio_title=str(entry.get("track") or "Original Audio"),
                    raw_metadata={"instagram_count_source": count_source},
                )
            )
    return reels


def _fetch_reels_via_apify(
    username: str, max_count: int, warnings: List[str]
) -> List[VideoItem]:
    """Fetch metadata from Apify's maintained Instagram Reel Scraper Actor."""
    if not settings.APIFY_TOKEN:
        raise ValueError("APIFY_TOKEN is missing. Set it in the local .env file")
    if not re.fullmatch(r"[A-Za-z0-9._]{1,30}", username):
        raise ValueError("Apify requires an Instagram username")
    if not 1 <= max_count <= 100:
        raise ValueError("Apify max-count must be between 1 and 100")

    try:
        response = requests.post(
            "https://api.apify.com/v2/acts/apify~instagram-reel-scraper/run-sync-get-dataset-items",
            headers={"Authorization": f"Bearer {settings.APIFY_TOKEN}"},
            params={"maxTotalChargeUsd": "0.25", "maxItems": max_count, "timeout": 120},
            json={"username": [username], "resultsLimit": max_count, "skipPinnedPosts": True},
            timeout=135,
            allow_redirects=False,
        )
    except requests.Timeout:
        raise RuntimeError("Apify request timed out. Check Apify Runs before retrying") from None
    except requests.RequestException:
        raise RuntimeError("Could not connect to Apify") from None

    if response.status_code != 201:
        raise RuntimeError(f"Apify returned HTTP {response.status_code}. Check Apify Runs for details")
    try:
        rows = response.json()
    except ValueError:
        raise RuntimeError("Apify returned invalid JSON") from None
    if not isinstance(rows, list):
        raise RuntimeError("Apify response was not a list of Reel records")

    reels: List[VideoItem] = []
    seen_shortcodes: set[str] = set()
    skipped = 0
    for row in rows:
        if len(reels) == max_count:
            break
        if not isinstance(row, dict) or row.get("error"):
            skipped += 1
            continue
        shortcode = row.get("shortCode")
        owner = row.get("ownerUsername")
        if (
            not isinstance(shortcode, str)
            or not re.fullmatch(r"[A-Za-z0-9_-]+", shortcode)
            or not isinstance(owner, str)
            or not re.fullmatch(r"[A-Za-z0-9._]{1,30}", owner)
            or row.get("productType") not in (None, "clips")
        ):
            skipped += 1
            continue
        if shortcode in seen_shortcodes:
            continue
        seen_shortcodes.add(shortcode)

        plays, views = row.get("videoPlayCount"), row.get("videoViewCount")
        plays = plays if type(plays) is int and plays >= 0 else None
        views = views if type(views) is int and views >= 0 else None
        count_source = "unavailable"
        effective_count = 0
        if plays is not None:
            count_source, effective_count = "apify.videoPlayCount", plays
        elif views is not None:
            count_source, effective_count = "apify.videoViewCount", views

        caption = str(row.get("caption") or "")
        published = parse_upload_date_to_datetime(row.get("timestamp"))
        duration = row.get("videoDuration")
        likes, comments = row.get("likesCount"), row.get("commentsCount")
        reels.append(VideoItem(
            platform="instagram",
            video_id=shortcode,
            shortcode=shortcode,
            url=f"https://www.instagram.com/reel/{shortcode}/",
            title=(caption.splitlines()[0].strip() if caption else "")[:120] or f"Reel {shortcode}",
            caption=caption,
            description=caption,
            view_count=effective_count,
            play_count=plays,
            like_count=max(likes, 0) if type(likes) is int else 0,
            comment_count=max(comments, 0) if type(comments) is int else 0,
            channel_id=str(row["ownerId"]) if row.get("ownerId") else None,
            channel_name=owner,
            upload_date=published.isoformat() if published else "",
            timestamp=int(published.timestamp()) if published else None,
            duration=float(duration) if type(duration) in (int, float) and duration > 0 else None,
            raw_metadata={
                "instagram_count_source": count_source,
                "reported_play_count": plays,
                "reported_view_count": views,
            },
        ))

    if skipped:
        warnings.append(f"Apify returned {skipped} error or unsupported row(s).")
    if not reels:
        warnings.append("Apify returned no usable Reels. Check the creator handle and Apify Runs.")
    return reels


def ig_fetch_profile_reels(
    username: str, max_count: int = 20, method: str = "instaloader"
) -> BulkFetchSummary:
    """Fetch recent Instagram Reels from a creator profile using local tools or Apify.

    Implements BOTH Option B (`instaloader` / `instagrapi` with burner sessions in `workspace/sessions/`
    and `random.uniform(5, 15)` sleep delays) AND Option C (`yt-dlp` scraping of
    `https://www.instagram.com/{username}/reels/` using browser cookies or `cookies.txt`).
    Uses only the chosen method and reports errors without automatic retries across methods.

    Args:
        username: Instagram handle (without `@`, e.g., `"alexhormozi"`).
        max_count: Maximum number of Reels to fetch (default: 20).
        method: Preferred method: `"instaloader"` (default), `"instagrapi"`, `"yt-dlp"`, or `"apify"`.

    Returns:
        BulkFetchSummary with `raw_data_filepath` saved to `workspace/data/{run_id}_raw.json`.
    """
    clean_user = username.strip().lstrip("@")
    run_id = generate_run_id(f"ig_{clean_user}")
    warnings: List[str] = []
    reels: List[VideoItem] = []
    chosen_method = method.lower().strip()

    actual_method_used = chosen_method
    try:
        if chosen_method == "instaloader":
            reels = _fetch_reels_via_instaloader(clean_user, max_count, warnings)
        elif chosen_method == "instagrapi":
            reels = _fetch_reels_via_instagrapi(clean_user, max_count, warnings)
        elif chosen_method == "yt-dlp":
            reels = _fetch_reels_via_yt_dlp(clean_user, max_count, warnings)
        elif chosen_method == "apify":
            reels = _fetch_reels_via_apify(clean_user, max_count, warnings)
        else:
            raise ValueError(f"Unknown Instagram method: {chosen_method}")
    except Exception as exc:
        warnings.append(f"Instagram {chosen_method} failed for @{clean_user}: {exc}. Check authentication or rate limits before retrying.")

    if any(not (r.view_count or r.play_count) for r in reels):
        warnings.append("Some Reels have zero or unavailable view counts and cannot be scored reliably.")
    raw_filepath = save_json_state(reels, f"{run_id}_raw.json")
    preview = [
        {
            "shortcode": r.shortcode,
            "play_count": r.play_count,
            "count_source": r.raw_metadata.get("instagram_count_source"),
            "likes_count": r.like_count,
            "comments_count": r.comment_count,
            "caption_preview": r.caption[:80],
            "url": r.url,
        }
        for r in reels[:3]
    ]

    return BulkFetchSummary(
        status=("partial" if warnings else "success") if reels else ("error" if warnings else "partial"),
        run_id=run_id,
        platform="instagram",
        source_type="profile_reels",
        query_or_target=clean_user,
        method_used=actual_method_used,
        total_fetched=len(reels),
        raw_data_filepath=str(raw_filepath),
        preview_items=preview,
        warnings=warnings,
    )


def _download_reel_audio_temp(reel_url: str) -> Path:
    """Download only the audio stream (.m4a/.mp3) of an Instagram Reel to `workspace/temp_audio/`."""
    import yt_dlp

    settings.ensure_directories()
    temp_stem = f"reel_{uuid.uuid4().hex[:10]}"
    outtmpl = str(settings.TEMP_AUDIO_DIR / f"{temp_stem}.%(ext)s")

    ydl_opts: Dict[str, Any] = {
        "format": "bestaudio/best",
        "outtmpl": outtmpl,
        "quiet": True,
        "no_warnings": True,
        "postprocessors": [
            {
                "key": "FFmpegExtractAudio",
                "preferredcodec": "mp3",
                "preferredquality": "128",
            }
        ],
        **get_yt_dlp_cookie_opts(),
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        ydl.download([reel_url])

    # Find downloaded file matching temp_stem
    matches = list(settings.TEMP_AUDIO_DIR.glob(f"{temp_stem}.*"))
    if not matches:
        raise FileNotFoundError(
            f"yt-dlp completed but no audio file was created for {reel_url}"
        )
    return matches[0]


def _transcribe_with_faster_whisper(
    audio_path: Path, hook_seconds: int = 15
) -> TranscriptResult:
    """Transcribe local audio file using `faster-whisper` (100% free/offline)."""
    from faster_whisper import WhisperModel
    import numpy as np
    import subprocess

    # Decode through the already-required ffmpeg; avoids PyAV API drift.
    decoded = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(audio_path), "-f", "f32le", "-ac", "1", "-ar", "16000", "pipe:1"],
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True,
    )
    audio = np.frombuffer(decoded.stdout, dtype="<f4").copy()
    if not len(audio):
        raise ValueError("Audio decoder returned no samples")

    model = WhisperModel(
        settings.WHISPER_MODEL_SIZE,
        device=settings.WHISPER_DEVICE,
        compute_type=settings.WHISPER_COMPUTE_TYPE,
    )
    segments_gen, _info = model.transcribe(audio, beam_size=5)

    segments: List[TranscriptSegment] = []
    hook_parts: List[str] = []
    full_parts: List[str] = []

    for seg in segments_gen:
        text = str(seg.text or "").strip()
        if not text:
            continue
        start = float(seg.start)
        duration = max(0.0, float(seg.end) - start)
        segments.append(TranscriptSegment(start=start, duration=duration, text=text))
        full_parts.append(text)
        if start < float(hook_seconds):
            hook_parts.append(text)

    hook_str = " ".join(hook_parts).strip()
    full_str = " ".join(full_parts).strip()
    return TranscriptResult(
        status="success",
        video_id_or_url=str(audio_path.name),
        engine_used="faster-whisper",
        hook_seconds=hook_seconds,
        hook_text=hook_str,
        hook_first_15_sec=hook_str,
        full_transcript=full_str,
        word_count=len(full_str.split()) if full_str else 0,
        segments=segments,
    )


def _transcribe_with_groq(
    audio_path: Path, hook_seconds: int = 15
) -> TranscriptResult:
    """Transcribe audio using Groq Whisper API (`whisper-large-v3-turbo` via `GROQ_API_KEY`)."""
    if not settings.GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is not configured in .env")

    from groq import Groq

    client = Groq(api_key=settings.GROQ_API_KEY)
    with open(audio_path, "rb") as audio_file:
        transcription = client.audio.transcriptions.create(
            file=(audio_path.name, audio_file.read()),
            model=settings.GROQ_WHISPER_MODEL,
            response_format="verbose_json",
        )

    raw_segments = getattr(transcription, "segments", None) or []
    segments: List[TranscriptSegment] = []
    hook_parts: List[str] = []
    full_parts: List[str] = []

    for seg in raw_segments:
        start = float(seg.get("start", 0.0) if isinstance(seg, dict) else getattr(seg, "start", 0.0))
        end = float(seg.get("end", start) if isinstance(seg, dict) else getattr(seg, "end", start))
        text = str(seg.get("text", "") if isinstance(seg, dict) else getattr(seg, "text", "")).strip()
        if not text:
            continue
        segments.append(
            TranscriptSegment(start=start, duration=max(0.0, end - start), text=text)
        )
        full_parts.append(text)
        if start < float(hook_seconds):
            hook_parts.append(text)

    full_str = " ".join(full_parts).strip() or str(getattr(transcription, "text", "")).strip()
    hook_str = " ".join(hook_parts).strip()

    return TranscriptResult(
        status="success",
        video_id_or_url=str(audio_path.name),
        engine_used=f"groq ({settings.GROQ_WHISPER_MODEL})",
        hook_seconds=hook_seconds,
        hook_text=hook_str,
        hook_first_15_sec=hook_str,
        full_transcript=full_str,
        word_count=len(full_str.split()) if full_str else 0,
        segments=segments,
    )


def ig_extract_and_transcribe_reel(
    reel_url: str, engine: Optional[str] = None
) -> TranscriptResult:
    """Download the audio stream of an Instagram Reel via `yt-dlp` and transcribe its 15s hook & full script.

    Uses `--cookies-from-browser` (or `workspace/sessions/cookies.txt`) to download only the `.mp3`/`.m4a`
    audio stream into `workspace/temp_audio/`, transcribes via local `faster-whisper` (default) or
    Groq Whisper API (`whisper-large-v3-turbo`), slices the first 15 seconds into `hook_first_15_sec`,
    and automatically deletes the temporary audio file in a `finally` block.

    Args:
        reel_url: Full Instagram Reel URL (`https://www.instagram.com/reel/...`) or shortcode.
        engine: Transcription backend: `"faster-whisper"` (default, 100% free/offline) or `"groq"`.

    Returns:
        TranscriptResult with `hook_first_15_sec`, `hook_text`, `full_transcript`, and `segments`.
    """
    clean_url = reel_url.strip()
    if not clean_url.startswith("http"):
        clean_url = f"https://www.instagram.com/reel/{clean_url.strip('/')}/"

    audio_path: Optional[Path] = None
    try:
        audio_path = _download_reel_audio_temp(clean_url)
        chosen_engine = (engine or settings.DEFAULT_TRANSCRIPTION_ENGINE).lower().strip()

        if chosen_engine == "groq":
            result = _transcribe_with_groq(audio_path, hook_seconds=15)
        elif chosen_engine != "faster-whisper":
            raise ValueError(f"Unknown transcription engine: {chosen_engine}")
        else:
            try:
                result = _transcribe_with_faster_whisper(audio_path, hook_seconds=15)
            except Exception as whisper_exc:
                if settings.GROQ_API_KEY:
                    logger.warning(
                        "Local faster-whisper failed (%s); falling back to Groq API.",
                        whisper_exc,
                    )
                    result = _transcribe_with_groq(audio_path, hook_seconds=15)
                else:
                    raise whisper_exc

        result.video_id_or_url = clean_url
        return result

    except Exception as exc:
        logger.error("Failed to extract/transcribe Reel %s: %s", clean_url, exc)
        return TranscriptResult(
            status="error",
            video_id_or_url=clean_url,
            engine_used=engine or settings.DEFAULT_TRANSCRIPTION_ENGINE,
            hook_seconds=15,
            error_message=f"Reel audio extraction or transcription failed: {exc}",
        )
    finally:
        # Always clean up the temporary audio file
        if audio_path and audio_path.exists():
            try:
                os.remove(audio_path)
                logger.debug("Cleaned up temporary Reel audio file: %s", audio_path)
            except OSError as cleanup_err:
                logger.warning(
                    "Could not remove temp audio %s: %s", audio_path, cleanup_err
                )
