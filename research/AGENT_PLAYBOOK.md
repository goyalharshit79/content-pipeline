# AGENT PLAYBOOK: Autonomous Content Research, Viral Outlier Detection & Ideation SOP

> **Target Audience:** Autonomous AI Research & Ideation Agents (MCP-connected or Bash/CLI-capable).
> **Mission:** Discover high-signal viral outlier videos and Reels across YouTube, Instagram, and Reddit using 100% free local tools, extract timed caption segments beginning in the first 15 seconds and audience pain points driving outlier performance, and output a deterministic, schema-validated JSON payload for the downstream Content Generation Pipeline.

---

## 1. System Overview & Architectural Principles

### Context-Window Protection Rule (File-Based State Management)
Scraping 30–100 videos across competitor channels and keyword searches generates megabytes of raw metadata. **Never attempt to load raw bulk scrape arrays directly into your LLM context window.**
Instead, this toolset uses a **two-stage file-pointer pattern**:
1. **Bulk Discovery Tools** (`yt_search_niche_videos`, `yt_fetch_channel_uploads`, `ig_fetch_profile_reels`, `reddit_fetch_subreddit_trends`) write the full dataset to `workspace/data/{run_id}_raw.json` and return a lightweight `BulkFetchSummary` containing `raw_data_filepath` and a 3-item preview.
2. **Statistical & Enrichment Tools** (`calculate_outliers`, `build_ideation_payload`) accept `raw_data_filepath` (or `outliers_filepath`), perform the heavy math and selective transcription on disk, and return only the distilled top `N` outliers (`workspace/data/{run_id}_outliers.json` and `workspace/data/{run_id}_ideation_payload.json`).

---

## 2. Complete Tool Registry

You can invoke every tool below either via **MCP** (`mcp_server.py`) or via **Bash CLI** (`python cli.py <domain> <action> ...`).

| # | Tool Name | CLI Equivalent | Inputs (with Defaults) | Output Schema & State File |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `yt_search_niche_videos` | `python cli.py youtube search-niche --query "..." --max-results 50 --published-after-days 14` | `query: str`, `max_results: int = 50`, `published_after_days: int = 14`, `use_official_api: bool = False` | `BulkFetchSummary` → saves `workspace/data/{run_id}_raw.json` |
| **2** | `yt_fetch_channel_uploads` | `python cli.py youtube fetch-channel --channel-id "UC..." --max-results 30` | `channel_url_or_id: str`, `max_results: int = 30` | `BulkFetchSummary` → saves `workspace/data/{run_id}_raw.json` |
| **3** | `yt_get_video_transcript` | `python cli.py youtube transcript --video-id "..." --hook-seconds 15` | `video_id: str`, `hook_seconds: int = 15` | `TranscriptResult` (`hook_text`, `hook_first_15_sec`, `full_transcript`, `segments`) |
| **4** | `yt_get_top_comments` | `python cli.py youtube comments --video-id "..." --max-comments 25` | `video_id: str`, `max_comments: int = 25` | `CommentFetchResult` (`highlighted_pain_points`, `top_comments`) |
| **5** | `ig_fetch_profile_reels` | `python cli.py instagram fetch-reels --username "..." --max-count 20 --method instaloader` | `username: str`, `max_count: int = 20`, `method: str = "instaloader"` | `BulkFetchSummary` → saves `workspace/data/{run_id}_raw.json` |
| **6** | `ig_extract_and_transcribe_reel` | `python cli.py instagram transcribe-reel --reel-url "..." --engine faster-whisper` | `reel_url: str`, `engine: str = "faster-whisper"` | `TranscriptResult` (`hook_first_15_sec`, `full_transcript`, auto-deletes temp audio) |
| **7** | `reddit_fetch_subreddit_trends` | `python cli.py reddit fetch-trends --subreddit "..." --timeframe week --limit 20` | `subreddit: str`, `timeframe: str = "week"`, `limit: int = 20` | `RedditTrendResult` (`posts` with top 5 comments & pain-point flags) |
| **8** | `calculate_outliers` | `python cli.py analysis calculate-outliers -f "workspace/data/..._raw.json" -m 2.5 -n 10` | `raw_data_filepath: str`, `min_outlier_multiplier: float = 2.5`, `top_n: int = 10` | `OutlierAnalysisResult` → saves `workspace/data/{run_id}_outliers.json` |
| **9** | `build_ideation_payload` | `python cli.py analysis build-payload -f "workspace/data/..._outliers.json"` | `outliers_filepath: str`, `auto_enrich: bool = True` | `IdeationPayload` → saves `workspace/data/{run_id}_ideation_payload.json` |

---

## 3. Standard Operating Procedure (Step-by-Step Agent Workflow)

Execute the following 4 phases in strict sequence whenever tasked with researching a niche or generating content ideas.

### Phase 1: Discovery & Ingestion (Multi-Platform Signal Gathering)
1. **Reddit Early-Signal Sweep (Leading Indicator):**
   - Identify 1–3 core subreddits where the target audience congregates (e.g., `r/LocalLLaMA`, `r/SaaS`, `r/VideoEditing`, `r/Fitness`).
   - Call `reddit_fetch_subreddit_trends(subreddit="...", timeframe="week", limit=20)`.
   - Scan the returned `posts` and `top_comments` where `is_question_or_pain_point == true` to extract emerging vocabulary, complaints, and unsolved problems *before* they saturate video platforms.
2. **YouTube Competitor Baseline & Keyword Sweep:**
   - For known competitor channels: Call `yt_fetch_channel_uploads(channel_url_or_id="...", max_results=30)`. This gives you a clean per-creator view distribution when at least three usable creator uploads are present.
   - For broad topic discovery: Call `yt_search_niche_videos(query="...", max_results=50, published_after_days=14)`.
3. **Instagram Reels Competitor Sweep:**
   - For 1–3 benchmark Instagram creators in the niche: Call `ig_fetch_profile_reels(username="...", max_count=20, method="instaloader")`.
   - Record every returned `raw_data_filepath`.

### Phase 2: Statistical Outlier Filtering
Never guess which video is "viral" based on raw views alone (100,000 views is a flop for a 5M-subscriber channel, but a 20x mega-outlier for a 5,000-subscriber channel).
1. Pass each **YouTube or Instagram** `raw_data_filepath` from Phase 1 into `calculate_outliers(raw_data_filepath="...", min_outlier_multiplier=2.5, top_n=10)`.
2. **How to Interpret the Metrics:**
   - **Creator Outlier Ratio (`creator_outlier_ratio`):**
     $$\text{Creator Outlier Ratio} = \frac{\text{Video Views}}{\text{Baseline Views (Creator Median or labeled Channel Subscribers proxy)}}$$
     - `2.5x – 4.9x`: Strong topic-market fit; repeatable format.
     - `5.0x – 10.0x+`: Breakout viral outlier; packaging + hook + topic resonated far outside the creator's core audience.
   - **Velocity Score (`velocity_score`):**
     $$\text{Velocity Score} = \frac{\text{Video Views}}{\text{Hours Since Published}}$$
     - High velocity (`> 500 views/hr` for small channels, `> 5,000 views/hr` for mid/large channels) combined with a recent upload date (`hours_since_published < 72`) indicates an **active trend wave** you should ride immediately.
   - **Engagement Rate (`engagement_rate`):**
     $$\text{Engagement Rate} = \frac{\text{Likes} + \text{Comments}}{\text{Views}}$$
     - High engagement (`> 0.04` / `4%+`) confirms high audience conviction or debate in the comments.
3. **Dynamic Threshold Adjustment:**
   - If no outliers are found, inspect unscored_count and warnings first. For a tightly clustered baseline, you may lower the threshold to 1.5 and clearly label the weaker result.

### Phase 3: Selective Deep Enrichment (Compute & Rate-Limit Conservation)
**CRITICAL RULE:** Never transcribe all 50–100 scraped videos. Only enrich the top `5–10` winning outliers identified in Phase 2.
1. Call `build_ideation_payload(outliers_filepath="workspace/data/{run_id}_outliers.json", auto_enrich=True)`.
   - Under the hood, this automatically runs `yt_get_video_transcript(hook_seconds=15)` + `yt_get_top_comments(max_comments=25)` for YouTube winners, and `ig_extract_and_transcribe_reel(engine="faster-whisper")` for Instagram Reel winners.
2. Alternatively, if you only want to inspect 1–2 specific outliers manually, call `yt_get_video_transcript`, `yt_get_top_comments`, or `ig_extract_and_transcribe_reel` directly on those specific IDs/URLs.

### Phase 4: Deconstruction & Ideation Framework (Analytical Rubrics)
Once `build_ideation_payload` generates `workspace/data/{run_id}_ideation_payload.json`, apply the following three analytical rubrics to every enriched outlier before synthesizing new content concepts:

#### Rubric A: Psychological Trigger Identification
Classify the primary psychological mechanism used in the outlier's **Title + First 15-Second Hook (`hook_first_15_sec`)**:
1. **Curiosity Gap / Open Loop:** Exposes a counter-intuitive result without revealing the mechanism until later (*"I replaced my $4,000 agency stack with one 40-line Python script..."*).
2. **Contrarian / Myth-Busting:** Attacks a consensus best practice in the niche (*"Stop using RAG for document agents—do this instead"*).
3. **Negative Bias / Costly Warning:** Highlights an expensive mistake the viewer is likely making right now (*"3 settings killing your local LLM throughput"*).
4. **Time-Compression / Speedrun:** Promises condensed mastery or a massive shortcut (*"6 months of ComfyUI trial-and-error in 9 minutes"*).
5. **Specific Proof / Case Study Breakdown:** Anchors on a concrete number, timeframe, or teardown (*"How this faceless page hit 14.2M views in 21 days"*).

#### Rubric B: 15-Second Hook Mad-Libs Template Extraction
Strip out the niche-specific nouns from `hook_first_15_sec` and convert the grammatical cadence into a reusable **Mad-Libs Hook Template**:
- **Raw Hook Example:** *"Everyone tells you to warm up new Instagram accounts for 14 days before posting Reels. I tested 12 fresh accounts on day one, and the ones that posted immediately got 4x the reach—here is the exact upload checklist."*
- **Extracted Mad-Libs Template:**
  > `"Everyone tells you to [COMMON NICHE RULE] for [TIMEFRAME] before [ACTION]. I tested [NUMBER] [SUBJECTS] under [CONTRARIAN CONDITION], and achieved [QUANTIFIED MULTIPLIER/OUTCOME]—here is the exact [DELIVERABLE/SYSTEM]."`

#### Rubric C: Comment Pain-Point Spin-Off Generation
Inspect `highlighted_pain_points` (comments flagged with `?`, `how`, `can you`, `tutorial`, `tried`, `issue`, `problem`, `struggling`) alongside Reddit thread comments:
1. Identify **Unanswered Implementation Gaps**: Where did viewers get stuck after watching the viral video? (e.g., *"Tried this on Windows and ffmpeg threw a path error—how do you fix it?"* or *"Can you show the exact prompt you used in step 2?"*).
2. Turn the top viewer question into a standalone **Spin-Off Video Concept** where the viral video's missing detail becomes your new video's primary hook.

---

## 4. Research brief and user selection

The agent writes an ideas JSON array with `idea_id`, `title`, `angle`, `hook`, `outline`, and `source_urls`. Source URLs must exactly match enriched video URLs. Use `brief build` as documented in README to validate and combine one or more payloads; the resulting versioned brief is the handoff contract. Present ideas, source links, baseline types, and warnings to the user before selecting one. Only after explicit selection use `brief handoff`. Validate factual claims independently before script writing. Transcript segments may cross the 15-second boundary and do not establish exact verbatim wording at that boundary.

## 5. Error Handling & Anti-Ban Protocol

Follow these defensive rules whenever a scraping or transcription error occurs:

1. **Instagram Rate-Limit (`429 Too Many Requests` / `LoginRequired` / Checkpoint):**
   - **Never retry `instaloader` or `instagrapi` in a tight loop.** The toolset uses configured delays, and `ig_fetch_profile_reels` stops when the selected method fails.
   - If a method returns rate-limit warnings:
     1. Switch `--method yt-dlp` and ensure a fresh `workspace/sessions/cookies.txt` exported from an active browser tab is present.
     2. Do not scrape more than **3 Instagram profiles per 30-minute window** on the same burner session.
     3. Pivot immediately to YouTube Shorts (`yt_search_niche_videos(query="<niche> #shorts")`) to gather vertical video outliers without burning Instagram session health.
2. **Disabled or Missing YouTube Transcripts:**
   - When `yt_get_video_transcript` returns `status == "error"` (creator disabled captions or video is music-only):
     - Do **not** abort the pipeline.
     - `build_ideation_payload` automatically falls back to synthesizing the hook from `video.title` + the first 250 characters of `video.description`.
     - If you need a machine transcript of a high-priority YouTube Short that lacks captions, pass its URL into `ig_extract_and_transcribe_reel(reel_url="https://www.youtube.com/shorts/<id>", engine="faster-whisper")`—because `ig_extract_and_transcribe_reel` uses `yt-dlp` + Whisper, it can download and transcribe audio from captionless YouTube Shorts as well.
3. **Reddit `429 Too Many Requests`:**
   - Ensure `REDDIT_USER_AGENT` in `.env` is set to a unique descriptive string (`os:app_name:version (by /u/username)`).
   - Reduce `--limit` from `20` to `10` if querying more than 3 subreddits in back-to-back calls.

## Research brief and selected-idea handoff

Use the enriched YouTube and Instagram payloads as evidence. An agent writes a JSON array of ideas with `idea_id`, `title`, `angle`, `hook`, `outline` (array of strings), and `source_urls` (URLs present in the payload). Do not claim a caption or description is a spoken hook; inspect hook_source and enrichment notes. Run `python cli.py brief build --niche "..." --payload PATH --ideas IDEAS.json` (repeat `--payload` for each source), show the ideas and source links to the user, then only after selection run `python cli.py brief handoff --brief PATH --idea-id ID --project-dir EXISTING_REEL_DIR`. The reel kit reads `research-handoff.json`; verify factual claims independently before writing. No selection or rendering is automatic. Reddit evidence is optional and is not an input to video outlier calculation.
