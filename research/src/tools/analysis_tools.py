"""Outlier Math & Enrichment Engine: Statistical viral outlier detection and automated ideation payload builder."""

from __future__ import annotations

import math
import re
import statistics
from collections import defaultdict
from pathlib import Path
from typing import Dict, List

from src.models import (
    EnrichedOutlierItem,
    IdeationPayload,
    OutlierAnalysisResult,
    OutlierItem,
    OutlierMetrics,
    VideoItem,
)
from src.tools.instagram_tools import ig_extract_and_transcribe_reel
from src.tools.youtube_tools import yt_get_top_comments, yt_get_video_transcript
from src.utils import (
    compute_hours_since_published,
    generate_run_id,
    load_json_state,
    save_json_state,
    to_serializable,
)


def _extract_run_id_from_filepath(filepath: str) -> str:
    """Derive the base run_id from a `{run_id}_raw.json` or `{run_id}_outliers.json` filename."""
    stem = Path(filepath).stem
    clean = re.sub(r"_(raw|outliers|triaged|ideation_payload)$", "", stem)
    return clean or generate_run_id("analysis")


def _creator_comparison_key(video: VideoItem) -> str:
    """Do not combine Instagram play/view sources into a single baseline."""
    creator = (video.channel_id or video.channel_name or "").strip().lower()
    if not creator:
        return ""
    if video.platform == "instagram":
        metric = video.raw_metadata.get("instagram_count_source")
        if not metric or metric == "unavailable":
            return ""
        return f"instagram:{creator}:{metric}"
    return f"youtube:{creator}"


def calculate_outliers(
    raw_data_filepath: str,
    min_outlier_multiplier: float = 2.5,
    top_n: int = 10,
) -> OutlierAnalysisResult:
    """Compute Creator Outlier Ratio, Velocity Score, and Engagement Rate across a scraped dataset.

    Creator medians require at least three positive observed view counts; a follower
    count is an explicitly labeled proxy. Missing or zero view counts, missing creator
    baselines, and unavailable dates are reported rather than invented.

    Saves the filtered and ranked top `top_n` outliers to `workspace/data/{run_id}_outliers.json`.

    Args:
        raw_data_filepath: Path to `workspace/data/{run_id}_raw.json` produced by a fetch tool.
        min_outlier_multiplier: Minimum `creator_outlier_ratio` threshold to qualify as a true outlier (default: 2.5).
        top_n: Maximum number of top-ranked outlier items to output (default: 10).

    Returns:
        OutlierAnalysisResult with `outliers_filepath` and ranked `top_outliers`.
    """
    run_id = _extract_run_id_from_filepath(raw_data_filepath)
    try:
        raw_list = load_json_state(raw_data_filepath)
    except Exception as exc:
        return OutlierAnalysisResult(
            status="error",
            run_id=run_id,
            source_filepath=raw_data_filepath,
            outliers_filepath="",
            total_analyzed=0,
            min_outlier_multiplier=min_outlier_multiplier,
            outliers_found=0,
            dataset_median_views=0.0,
            error_message=f"Could not load raw data file: {exc}",
        )

    if not isinstance(raw_list, list) or not raw_list:
        empty_out = save_json_state([], f"{run_id}_outliers.json")
        return OutlierAnalysisResult(
            status="error",
            run_id=run_id,
            source_filepath=raw_data_filepath,
            outliers_filepath=str(empty_out),
            total_analyzed=0,
            min_outlier_multiplier=min_outlier_multiplier,
            outliers_found=0,
            dataset_median_views=0.0,
            error_message="Input dataset is empty or not a list of video/Reel items.",
        )

    videos: List[VideoItem] = []
    for item in raw_list:
        if isinstance(item, VideoItem):
            videos.append(item)
        elif isinstance(item, dict) and "video_id" in item and "platform" in item:
            videos.append(VideoItem(**item))

    if not videos:
        empty_out = save_json_state([], f"{run_id}_outliers.json")
        return OutlierAnalysisResult(
            status="error",
            run_id=run_id,
            source_filepath=raw_data_filepath,
            outliers_filepath=str(empty_out),
            total_analyzed=0,
            min_outlier_multiplier=min_outlier_multiplier,
            outliers_found=0,
            dataset_median_views=0.0,
            error_message="No valid VideoItem records found in raw data file.",
        )

    creator_views: Dict[str, List[int]] = defaultdict(list)
    all_views: List[int] = []
    creator_formats: Dict[str, set[str]] = defaultdict(set)
    for v in videos:
        views = max(0, int(v.view_count or v.play_count or 0))
        if views > 0:
            all_views.append(views)
        creator_key = _creator_comparison_key(v)
        if creator_key and views > 0:
            creator_views[creator_key].append(views)
            if v.duration is not None:
                creator_formats[creator_key].add("short" if v.duration <= 180 else "long")

    dataset_median = float(statistics.median(all_views)) if all_views else 0.0

    creator_medians: Dict[str, float] = {
        k: float(statistics.median(v_list))
        for k, v_list in creator_views.items()
    }

    scored_candidates: List[OutlierItem] = []
    for v in videos:
        views = float(max(0, int(v.view_count or v.play_count or 0)))
        likes = float(max(0, int(v.like_count or 0)))
        comments = float(max(0, int(v.comment_count or 0)))
        creator_key = _creator_comparison_key(v)

        warnings = []
        if v.platform == "instagram" and v.raw_metadata.get("instagram_count_source") in (None, "", "unavailable"):
            baseline = None
            baseline_type = "unavailable"
            warnings.append("Instagram metric source is unknown; recapture data before comparing.")
        elif creator_key and len(creator_views.get(creator_key, [])) >= 3 and creator_medians[creator_key] > 0:
            baseline = creator_medians[creator_key]
            baseline_type = "creator_median_views"
            if len(creator_formats[creator_key]) > 1:
                warnings.append("Creator baseline mixes short and long videos; compare cautiously.")
        elif v.channel_follower_count and v.channel_follower_count > 0:
            baseline = float(v.channel_follower_count)
            baseline_type = "channel_subscribers"
            warnings.append("Follower count is a proxy, not typical creator views.")
        else:
            baseline = None
            baseline_type = "unavailable"
            warnings.append("Insufficient creator history for an outlier comparison.")

        outlier_ratio = round(views / baseline, 3) if baseline and views > 0 else None
        if views <= 0:
            warnings.append("View count is zero or unavailable; ratios and velocity unavailable.")
        hours_elapsed = compute_hours_since_published(v.upload_date, v.timestamp)
        velocity = round(views / hours_elapsed, 2) if hours_elapsed and views > 0 else None
        if hours_elapsed is None:
            warnings.append("Publication date is missing or in the future; velocity unavailable.")
        engagement_rate = round((likes + comments) / views, 5) if views > 0 else None
        composite = round((outlier_ratio or 0) * 0.65 + (math.log10(max(1.0, velocity or 0)) * 0.25) + (engagement_rate or 0) * 10, 4)

        metrics = OutlierMetrics(
            creator_baseline_views=round(baseline, 2) if baseline else None,
            baseline_type=baseline_type,  # type: ignore[arg-type]
            creator_outlier_ratio=outlier_ratio,
            hours_since_published=hours_elapsed,
            velocity_score=velocity,
            engagement_rate=engagement_rate,
            composite_rank_score=composite,
            warnings=warnings,
        )
        scored_candidates.append(OutlierItem(rank=0, video=v, metrics=metrics))

    filtered = [
        item
        for item in scored_candidates
        if item.metrics.creator_outlier_ratio is not None and item.metrics.creator_outlier_ratio >= min_outlier_multiplier
    ]

    filtered.sort(
        key=lambda x: (
            x.metrics.creator_outlier_ratio,
            x.metrics.velocity_score or 0,
            x.metrics.engagement_rate or 0,
        ),
        reverse=True,
    )

    top_outliers = filtered[: max(1, top_n)]
    for idx, item in enumerate(top_outliers, start=1):
        item.rank = idx

    outliers_filepath = save_json_state(
        {
            "run_id": run_id,
            "source_filepath": raw_data_filepath,
            "total_analyzed": len(videos),
            "min_outlier_multiplier": min_outlier_multiplier,
            "dataset_median_views": round(dataset_median, 2),
            "outliers_found": len(top_outliers),
            "unscored_count": sum(x.metrics.creator_outlier_ratio is None for x in scored_candidates),
            "warnings": ["Some items lack usable view counts or a reliable baseline and were not scored."] if any(x.metrics.creator_outlier_ratio is None for x in scored_candidates) else [],
            "top_outliers": to_serializable(top_outliers),
        },
        f"{run_id}_outliers.json",
    )

    return OutlierAnalysisResult(
        status="success",
        run_id=run_id,
        source_filepath=raw_data_filepath,
        outliers_filepath=str(outliers_filepath),
        total_analyzed=len(videos),
        min_outlier_multiplier=min_outlier_multiplier,
        outliers_found=len(top_outliers),
        unscored_count=sum(x.metrics.creator_outlier_ratio is None for x in scored_candidates),
        warnings=["Some items lack usable view counts or a reliable baseline and were not scored."] if any(x.metrics.creator_outlier_ratio is None for x in scored_candidates) else [],
        dataset_median_views=round(dataset_median, 2),
        top_outliers=top_outliers,
    )


def build_ideation_payload(
    outliers_filepath: str, auto_enrich: bool = True
) -> IdeationPayload:
    """Enrich top outlier videos/Reels with 15s hooks, full transcripts, and comment pain points.

    Automatically triggers:
      - `yt_get_video_transcript` + `yt_get_top_comments` for YouTube outliers.
      - `ig_extract_and_transcribe_reel` for Instagram Reel outliers.
    Compiles and saves the final structured payload to `workspace/data/{run_id}_ideation_payload.json`.

    Args:
        outliers_filepath: Path to `workspace/data/{run_id}_outliers.json` produced by `calculate_outliers`.
        auto_enrich: If True (default), fetches transcripts, 15s hooks, and top comments for each outlier.

    Returns:
        IdeationPayload ready for downstream LLM deconstruction and content generation.
    """
    run_id = _extract_run_id_from_filepath(outliers_filepath)
    try:
        raw_outliers_data = load_json_state(outliers_filepath)
    except Exception as exc:
        return IdeationPayload(
            status="error",
            run_id=run_id,
            outliers_source_filepath=outliers_filepath,
            payload_filepath="",
            error_message=f"Could not read outliers file: {exc}",
        )

    if isinstance(raw_outliers_data, dict):
        outlier_records = raw_outliers_data.get("top_outliers", [])
    elif isinstance(raw_outliers_data, list):
        outlier_records = raw_outliers_data
    else:
        outlier_records = []

    enriched_list: List[EnrichedOutlierItem] = []

    for idx, rec in enumerate(outlier_records, start=1):
        outlier_item = (
            rec if isinstance(rec, OutlierItem) else OutlierItem(**rec)
        )
        video = outlier_item.video
        notes: List[str] = []
        hook_15s = ""
        full_transcript = ""
        hook_source = "unavailable"
        metadata_fallback = ""
        highlighted_pain_points = []
        top_comments = []

        if auto_enrich:
            if video.platform == "youtube":
                tx_res = yt_get_video_transcript(video.video_id, hook_seconds=15)
                if tx_res.status == "success":
                    hook_15s = tx_res.hook_text
                    hook_source = "transcript" if hook_15s else "unavailable"
                    full_transcript = tx_res.full_transcript
                    notes.append(
                        f"Transcript fetched via {tx_res.engine_used} ({tx_res.word_count} words)."
                    )
                else:
                    fallback_hook = f"{video.title}. {video.description[:250]}".strip()
                    metadata_fallback = fallback_hook
                    notes.append(
                        f"Transcript unavailable ({tx_res.error_message}); title/description saved separately."
                    )

                cm_res = yt_get_top_comments(video.video_id, max_comments=25)
                if cm_res.status == "success":
                    highlighted_pain_points = cm_res.highlighted_pain_points
                    top_comments = cm_res.top_comments[:10]
                    notes.append(
                        f"Extracted {cm_res.total_comments_fetched} comments ({cm_res.question_pain_point_count} pain-point triggers)."
                    )
                else:
                    notes.append(f"Comments notice: {cm_res.error_message}")

            elif video.platform == "instagram":
                ig_tx = ig_extract_and_transcribe_reel(video.url)
                if ig_tx.status == "success":
                    hook_15s = ig_tx.hook_first_15_sec
                    hook_source = "transcript" if hook_15s else "unavailable"
                    full_transcript = ig_tx.full_transcript
                    notes.append(
                        f"Reel transcribed via {ig_tx.engine_used} ({ig_tx.word_count} words)."
                    )
                else:
                    metadata_fallback = video.caption[:250] if video.caption else video.title
                    notes.append(
                        f"Reel audio transcription skipped/failed ({ig_tx.error_message}); caption saved separately."
                    )

        enriched_list.append(
            EnrichedOutlierItem(
                rank=outlier_item.rank or idx,
                video=video,
                metrics=outlier_item.metrics,
                hook_first_15_sec=hook_15s,
                full_transcript=full_transcript,
                hook_source=hook_source,
                metadata_fallback=metadata_fallback,
                highlighted_pain_points=highlighted_pain_points,
                top_comments=top_comments,
                enrichment_notes=notes,
            )
        )

    payload_obj = IdeationPayload(
        status="partial" if auto_enrich and any(x.hook_source == "unavailable" or any("notice:" in n.lower() for n in x.enrichment_notes) for x in enriched_list) else "success",
        run_id=run_id,
        outliers_source_filepath=outliers_filepath,
        payload_filepath="",
        total_enriched_outliers=len(enriched_list),
        warnings=raw_outliers_data.get("warnings", []) if isinstance(raw_outliers_data, dict) else [],
        enriched_outliers=enriched_list,
    )
    saved_path = save_json_state(payload_obj, f"{run_id}_ideation_payload.json")
    payload_obj.payload_filepath = str(saved_path)
    save_json_state(payload_obj, f"{run_id}_ideation_payload.json")
    return payload_obj
