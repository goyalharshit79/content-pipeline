"""Reddit Trend & Pain-Point Toolset: Zero-auth .json endpoint scraper for early niche signal discovery."""

from __future__ import annotations

import time
from typing import Any, Dict, List

import requests

from config import logger, settings
from src.models import RedditCommentItem, RedditPostItem, RedditTrendResult
from src.utils import (
    detect_question_or_pain_point,
    generate_run_id,
    save_json_state,
)

VALID_TIMEFRAMES = ("hour", "day", "week", "month", "year", "all")


def _fetch_post_top_comments(
    permalink: str, headers: Dict[str, str], max_comments: int = 5
) -> List[RedditCommentItem]:
    """Fetch top-level comments for a specific Reddit post using its `.json` permalink."""
    clean_permalink = permalink.rstrip("/")
    if not clean_permalink.startswith("http"):
        url = f"https://www.reddit.com{clean_permalink}.json"
    else:
        url = f"{clean_permalink}.json"

    try:
        resp = requests.get(
            url, params={"limit": max_comments * 2, "sort": "top"}, headers=headers, timeout=15
        )
        if not resp.ok:
            return []
        payload = resp.json()
        if not isinstance(payload, list) or len(payload) < 2:
            return []

        comment_children = payload[1].get("data", {}).get("children", [])
        comments: List[RedditCommentItem] = []
        for child in comment_children:
            if child.get("kind") != "t1":
                continue
            cdata = child.get("data", {})
            body = str(cdata.get("body") or "").strip()
            author = str(cdata.get("author") or "")
            if not body or body in ("[deleted]", "[removed]") or author == "AutoModerator":
                continue
            is_qp, triggers = detect_question_or_pain_point(body)
            comments.append(
                RedditCommentItem(
                    author=author,
                    body=body,
                    score=int(cdata.get("score") or 0),
                    is_question_or_pain_point=is_qp,
                    matched_triggers=triggers,
                )
            )
            if len(comments) >= max_comments:
                break
        return comments
    except Exception as exc:
        logger.debug("Could not fetch comments for %s: %s", permalink, exc)
        return []


def reddit_fetch_subreddit_trends(
    subreddit: str, timeframe: str = "week", limit: int = 20
) -> RedditTrendResult:
    """Fetch top trending posts and top 5 comments per post from a subreddit using the zero-auth `.json` trick.

    Queries `https://www.reddit.com/r/{subreddit}/top.json?t={timeframe}&limit={limit}` with a custom
    `User-Agent` header to avoid 429 blocks, extracts post metadata + top 5 comments per post, and
    saves the full dataset to `workspace/data/{run_id}_raw.json`.

    Args:
        subreddit: Subreddit name (with or without `r/`, e.g., `"LocalLLaMA"`, `"SaaS"`, `"videoediting"`).
        timeframe: Time filter: `"hour"`, `"day"`, `"week"` (default), `"month"`, `"year"`, or `"all"`.
        limit: Number of top posts to fetch (default: 20, max: 100).

    Returns:
        RedditTrendResult containing `posts`, `raw_data_filepath`, and highlighted pain-point triggers.
    """
    clean_sub = subreddit.strip().lstrip("/").removeprefix("r/").strip("/")
    clean_tf = timeframe.lower().strip()
    if clean_tf not in VALID_TIMEFRAMES:
        clean_tf = "week"

    run_id = generate_run_id(f"reddit_{clean_sub}")
    headers = {"User-Agent": settings.REDDIT_USER_AGENT}
    top_url = f"https://www.reddit.com/r/{clean_sub}/top.json"

    try:
        resp = requests.get(
            top_url,
            params={"t": clean_tf, "limit": min(100, max(1, limit)), "raw_json": 1},
            headers=headers,
            timeout=20,
        )
        resp.raise_for_status()
        data = resp.json()
        children = data.get("data", {}).get("children", [])

        posts: List[RedditPostItem] = []
        for idx, child in enumerate(children[:limit]):
            pdata: Dict[str, Any] = child.get("data", {})
            if pdata.get("stickied"):
                continue

            permalink_path = str(pdata.get("permalink") or "")
            full_permalink = (
                f"https://www.reddit.com{permalink_path}"
                if permalink_path.startswith("/")
                else permalink_path
            )

            # Polite micro-delay before fetching post comments so Reddit doesn't rate-limit
            if idx > 0:
                time.sleep(0.6)
            top_comments = (
                _fetch_post_top_comments(permalink_path, headers, max_comments=5)
                if permalink_path
                else []
            )

            posts.append(
                RedditPostItem(
                    post_id=str(pdata.get("id") or ""),
                    subreddit=clean_sub,
                    title=str(pdata.get("title") or ""),
                    selftext=str(pdata.get("selftext") or ""),
                    score=int(pdata.get("score") or 0),
                    upvote_ratio=float(pdata.get("upvote_ratio") or 0.0),
                    num_comments=int(pdata.get("num_comments") or 0),
                    permalink=full_permalink,
                    url=str(pdata.get("url") or full_permalink),
                    created_utc=float(pdata.get("created_utc") or 0.0),
                    top_comments=top_comments,
                )
            )

        raw_filepath = save_json_state(posts, f"{run_id}_raw.json")
        return RedditTrendResult(
            status="success",
            run_id=run_id,
            subreddit=clean_sub,
            timeframe=clean_tf,
            total_posts=len(posts),
            raw_data_filepath=str(raw_filepath),
            posts=posts,
        )

    except Exception as exc:
        logger.error("Reddit trend fetch failed for r/%s: %s", clean_sub, exc)
        empty_path = save_json_state([], f"{run_id}_raw.json")
        return RedditTrendResult(
            status="error",
            run_id=run_id,
            subreddit=clean_sub,
            timeframe=clean_tf,
            total_posts=0,
            raw_data_filepath=str(empty_path),
            posts=[],
            error_message=f"Failed to fetch r/{clean_sub}: {exc}",
        )
