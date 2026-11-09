"""Pydantic schemas for inputs, outputs, state files, outlier calculations, and ideation payloads."""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Dict, List, Literal, Optional
from pydantic import BaseModel, Field


class VideoItem(BaseModel):
    """Normalized representation of a YouTube video/Short or Instagram Reel."""

    platform: Literal["youtube", "instagram"] = Field(
        ..., description="Source platform ('youtube' or 'instagram')"
    )
    video_id: str = Field(
        ..., description="YouTube video_id or Instagram Reel shortcode"
    )
    shortcode: Optional[str] = Field(
        default=None, description="Instagram shortcode (mirrors video_id for Reels)"
    )
    url: str = Field(..., description="Canonical URL to the video or Reel")
    title: str = Field(
        default="", description="Video title or first line of Instagram Reel caption"
    )
    caption: str = Field(
        default="", description="Full description or Instagram Reel caption"
    )
    description: str = Field(
        default="", description="Full video description (YouTube) or caption"
    )
    view_count: int = Field(
        default=0, ge=0, description="Total views / play_count of the item"
    )
    play_count: Optional[int] = Field(
        default=None, description="Instagram Reel play_count (alias for view_count)"
    )
    like_count: int = Field(default=0, ge=0, description="Total likes on the item")
    comment_count: int = Field(
        default=0, ge=0, description="Total comments on the item"
    )
    channel_id: Optional[str] = Field(
        default=None, description="YouTube channel ID or Instagram user ID"
    )
    channel_name: str = Field(
        default="", description="YouTube channel name or Instagram username"
    )
    channel_follower_count: Optional[int] = Field(
        default=None,
        description="Subscriber or follower count of the creator (if available)",
    )
    upload_date: str = Field(
        default="",
        description="ISO-8601 timestamp or YYYY-MM-DD date string of publication",
    )
    timestamp: Optional[int] = Field(
        default=None, description="Unix epoch timestamp of upload"
    )
    duration: Optional[float] = Field(
        default=None, description="Duration of the video/Reel in seconds"
    )
    audio_title: Optional[str] = Field(
        default=None, description="Audio track title (primarily for Instagram Reels)"
    )
    raw_metadata: Dict[str, Any] = Field(
        default_factory=dict,
        description="Additional platform-specific metadata",
    )


class BulkFetchSummary(BaseModel):
    """Lightweight summary returned to the agent after saving bulk scraped items to disk."""

    status: Literal["success", "partial", "error"] = "success"
    run_id: str = Field(..., description="Unique identifier for this scrape run")
    platform: Literal["youtube", "instagram", "reddit"] = Field(
        ..., description="Platform scraped"
    )
    source_type: str = Field(
        ...,
        description="Type of query executed (e.g., 'niche_search', 'channel_uploads', 'profile_reels')",
    )
    query_or_target: str = Field(
        ..., description="Search query, channel ID/URL, username, or subreddit"
    )
    method_used: str = Field(
        ..., description="Underlying extraction method used (e.g., 'yt-dlp', 'youtube_api', 'instaloader')"
    )
    total_fetched: int = Field(..., description="Number of items saved to disk")
    raw_data_filepath: str = Field(
        ..., description="Path to workspace/data/{run_id}_raw.json"
    )
    preview_items: List[Dict[str, Any]] = Field(
        default_factory=list,
        description="Top 3 preview items (lightweight fields only) to avoid context bloat",
    )
    warnings: List[str] = Field(
        default_factory=list,
        description="Any non-fatal warnings or rate-limit notices encountered",
    )


class TranscriptSegment(BaseModel):
    """Single timed caption segment."""

    start: float = Field(..., description="Start time in seconds")
    duration: float = Field(..., description="Duration in seconds")
    text: str = Field(..., description="Caption text")


class TranscriptResult(BaseModel):
    """Output schema for YouTube or Instagram Reel transcription."""

    status: Literal["success", "error"] = "success"
    video_id_or_url: str = Field(..., description="Target video ID or Reel URL")
    engine_used: str = Field(
        ..., description="'youtube-transcript-api', 'faster-whisper', or 'groq-whisper'"
    )
    hook_seconds: int = Field(
        default=15, description="Duration window in seconds used to slice the hook"
    )
    hook_text: str = Field(
        default="",
        description="Transcript text strictly from the first `hook_seconds` seconds",
    )
    hook_first_15_sec: str = Field(
        default="",
        description="Alias for hook_text (first 15 seconds of spoken hook)",
    )
    full_transcript: str = Field(
        default="", description="Complete concatenated transcript text"
    )
    word_count: int = Field(default=0, description="Total word count of transcript")
    segments: List[TranscriptSegment] = Field(
        default_factory=list, description="Timed transcript segments"
    )
    error_message: Optional[str] = Field(
        default=None, description="Error details if transcription failed"
    )


class CommentItem(BaseModel):
    """Single top comment extracted from a video or post."""

    comment_id: str = Field(default="", description="Unique comment ID")
    author: str = Field(default="", description="Comment author username/handle")
    text: str = Field(..., description="Comment body text")
    like_count: int = Field(default=0, description="Number of likes/upvotes")
    published_at: Optional[str] = Field(
        default=None, description="Published date/time string"
    )
    is_question_or_pain_point: bool = Field(
        default=False,
        description="True if comment matches question/pain-point triggers (?, how, can you, tutorial, tried, issue, etc.)",
    )
    matched_triggers: List[str] = Field(
        default_factory=list,
        description="List of question/pain-point trigger tokens matched",
    )


class CommentFetchResult(BaseModel):
    """Output schema for yt_get_top_comments."""

    status: Literal["success", "error"] = "success"
    video_id: str = Field(..., description="YouTube video ID")
    method_used: str = Field(
        ..., description="'youtube_api' or 'yt-dlp'"
    )
    total_comments_fetched: int = Field(default=0)
    question_pain_point_count: int = Field(
        default=0,
        description="Number of comments flagged with question or pain-point triggers",
    )
    highlighted_pain_points: List[CommentItem] = Field(
        default_factory=list,
        description="Filtered subset of comments containing questions or pain points",
    )
    top_comments: List[CommentItem] = Field(
        default_factory=list,
        description="All fetched top comments sorted by relevance/likes",
    )
    error_message: Optional[str] = Field(default=None)


class RedditCommentItem(BaseModel):
    """Top-level comment from a Reddit thread."""

    author: str = Field(default="")
    body: str = Field(default="")
    score: int = Field(default=0)
    is_question_or_pain_point: bool = Field(default=False)
    matched_triggers: List[str] = Field(default_factory=list)


class RedditPostItem(BaseModel):
    """Single trending post from a subreddit."""

    post_id: str = Field(..., description="Reddit post ID")
    subreddit: str = Field(..., description="Subreddit name without r/")
    title: str = Field(..., description="Post title")
    selftext: str = Field(default="", description="Post body text")
    score: int = Field(default=0, description="Net upvotes (score)")
    upvote_ratio: float = Field(default=0.0, description="Ratio of upvotes (0.0 to 1.0)")
    num_comments: int = Field(default=0, description="Total comment count")
    permalink: str = Field(..., description="Full https://www.reddit.com permalink")
    url: str = Field(default="", description="External or thread URL")
    created_utc: float = Field(default=0.0, description="Creation UTC epoch")
    top_comments: List[RedditCommentItem] = Field(
        default_factory=list, description="Top 5 comments extracted from the post"
    )


class RedditTrendResult(BaseModel):
    """Output schema for reddit_fetch_subreddit_trends."""

    status: Literal["success", "error"] = "success"
    run_id: str = Field(..., description="Unique identifier for this Reddit run")
    subreddit: str = Field(..., description="Target subreddit")
    timeframe: str = Field(..., description="Timeframe filter (hour, day, week, month, year, all)")
    total_posts: int = Field(default=0)
    raw_data_filepath: str = Field(
        ..., description="Path to saved JSON file in workspace/data/"
    )
    posts: List[RedditPostItem] = Field(default_factory=list)
    error_message: Optional[str] = Field(default=None)


class OutlierMetrics(BaseModel):
    """Computed statistical outlier and velocity metrics for a single video/Reel."""

    creator_baseline_views: Optional[float] = Field(
        ...,
        description="Median views of the creator (or channel subscribers / dataset median fallback)",
    )
    baseline_type: Literal[
        "creator_median_views", "channel_subscribers", "dataset_median_views", "unavailable"
    ] = Field(
        ..., description="Which denominator was used to compute the outlier ratio"
    )
    creator_outlier_ratio: Optional[float] = Field(
        ...,
        description="video_views / baseline (e.g., 4.2 means 4.2x the baseline)",
    )
    hours_since_published: Optional[float] = Field(
        ..., description="Hours elapsed since upload_date (minimum 1.0h)"
    )
    velocity_score: Optional[float] = Field(
        ..., description="video_views / hours_since_published (views per hour)"
    )
    engagement_rate: Optional[float] = Field(
        ..., description="(likes + comments) / views as a decimal ratio (e.g. 0.065 = 6.5%)"
    )
    warnings: List[str] = Field(default_factory=list)
    composite_rank_score: float = Field(
        ...,
        description="Weighted composite score combining outlier ratio, velocity, and engagement for ranking",
    )


class OutlierItem(BaseModel):
    """A video/Reel annotated with its computed OutlierMetrics."""

    rank: int = Field(..., description="1-based outlier rank")
    video: VideoItem = Field(..., description="Normalized video/Reel item")
    metrics: OutlierMetrics = Field(..., description="Calculated outlier metrics")


class OutlierAnalysisResult(BaseModel):
    """Output schema for calculate_outliers."""

    status: Literal["success", "error"] = "success"
    run_id: str = Field(..., description="Run identifier")
    source_filepath: str = Field(..., description="Input raw JSON filepath")
    outliers_filepath: str = Field(
        ..., description="Output workspace/data/{run_id}_outliers.json filepath"
    )
    total_analyzed: int = Field(..., description="Total videos analyzed in input file")
    min_outlier_multiplier: float = Field(
        ..., description="Multiplier threshold applied"
    )
    outliers_found: int = Field(
        ..., description="Number of items returned in top_outliers"
    )
    unscored_count: int = 0
    warnings: List[str] = Field(default_factory=list)
    dataset_median_views: float = Field(
        ..., description="Overall median view count across the input dataset"
    )
    top_outliers: List[OutlierItem] = Field(
        default_factory=list, description="Ranked list of top outlier items"
    )
    error_message: Optional[str] = Field(default=None)


class EnrichedOutlierItem(BaseModel):
    """An outlier video/Reel enriched with its 15-second hook, full transcript, and comment pain points."""

    rank: int
    video: VideoItem
    metrics: OutlierMetrics
    hook_first_15_sec: str = Field(
        default="", description="Extracted spoken hook from the first 15 seconds"
    )
    hook_source: Literal["transcript", "unavailable"] = "unavailable"
    metadata_fallback: str = ""
    full_transcript: str = Field(
        default="", description="Complete video/Reel transcript"
    )
    highlighted_pain_points: List[CommentItem] = Field(
        default_factory=list,
        description="Comments containing question triggers or viewer pain points",
    )
    top_comments: List[CommentItem] = Field(
        default_factory=list, description="Top viewer comments"
    )
    enrichment_notes: List[str] = Field(
        default_factory=list,
        description="Notes on transcription engine used or fallback status",
    )


class IdeationPayload(BaseModel):
    """Final structured JSON payload produced by build_ideation_payload for downstream LLM ideation."""

    status: Literal["success", "partial", "error"] = "success"
    run_id: str = Field(..., description="Run identifier")
    generated_at: str = Field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    outliers_source_filepath: str = Field(
        ..., description="Input outliers file path"
    )
    payload_filepath: str = Field(
        ..., description="Saved path to workspace/data/{run_id}_ideation_payload.json"
    )
    total_enriched_outliers: int = Field(default=0)
    warnings: List[str] = Field(default_factory=list)
    enriched_outliers: List[EnrichedOutlierItem] = Field(default_factory=list)
    agent_deconstruction_instructions: Dict[str, str] = Field(
        default_factory=lambda: {
            "step_1_psychological_triggers": (
                "Identify the primary psychological trigger in each outlier's title and hook_first_15_sec "
                "(e.g., Curiosity Gap, Contrarian/Myth-Busting, Negative Bias/Warning, Status/Authority, "
                "Time-Compression/Speedrun, or Specific Proof)."
            ),
            "step_2_hook_mad_libs": (
                "Convert each outlier's hook_first_15_sec into a reusable Mad-Libs template "
                "(e.g., 'Most people think [COMMON BELIEF], but after [SPECIFIC CREDENTIAL/TEST], "
                "I discovered [CONTRARIAN MECHANISM] that achieves [DESIRED OUTCOME] in [TIMEFRAME].')."
            ),
            "step_3_pain_point_spinoffs": (
                "Cross-reference `highlighted_pain_points` from viewer comments against the transcript "
                "to generate sequel/spin-off video concepts that directly answer unanswered audience questions."
            ),
        }
    )
    error_message: Optional[str] = Field(default=None)
