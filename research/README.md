# Content research: Windows quick start

This project collects YouTube and Instagram evidence for an agent to analyze. It does not select an idea, generate a finished brief by itself, render a reel, or publish content. Reddit is optional.

## Install and check

From PowerShell in this folder:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env # only if it does not already exist
.\.venv\Scripts\python.exe check_setup.py --network
```

Install ffmpeg with `winget install Gyan.FFmpeg` if the check says it is missing, then reopen PowerShell. `--network` checks only public page reachability, not authenticated access. Install optional transcription and Instagram backends with `.\.venv\Scripts\python.exe -m pip install -r requirements-optional.txt`. A first local Whisper transcription can download a model. The check does not print credential values.

Instagram Reels can expose a `video_play_count` distinct from `video_view_count`. The Instaloader path first requests plays and falls back to views only if plays are absent. Each new record preserves the source in `raw_metadata.instagram_count_source`; analysis does not combine different count-source baselines. Old Instagram data without this provenance must be collected again before it can be scored. Logged-in play-count extraction can require additional Instagram requests and may still be blocked or return no count. Missing is never proof of zero views.

For Instagram, configure a dedicated account session in `workspace/sessions/` and `IG_BURNER_USERNAME` in `.env`. For instaloader, use `.\.venv\Scripts\python.exe -m instaloader --login USERNAME --sessionfile workspace/sessions/session-USERNAME`; follow its interactive login. Alternatively configure a Netscape cookie file for yt-dlp. Treat session files as passwords. Instagram may block, challenge or throttle access: stop and resolve the specific warning before retrying. A browser-cookie setting alone does not establish a working session. YouTube API and Groq keys are optional; add them locally to `.env`, never to chat. YouTube Data API calls consume quota. Reddit public access can return 403.

## Automated Instagram collection with Apify

For public creator Reels, use Apify's maintained [Instagram Reel Scraper](https://apify.com/apify/instagram-reel-scraper) with the explicit `apify` method. Set `APIFY_TOKEN` in the project's local `.env` using an [Apify API token](https://console.apify.com/account/integrations). This method needs no Instagram login or browser cookie import. Each invocation starts an Apify run with a US$0.25 charge cap and a maximum of 100 requested Reels. Check [Apify pricing](https://apify.com/apify/instagram-reel-scraper/pricing) for your plan.

```powershell
.\.venv\Scripts\python.exe cli.py instagram fetch-reels --username vaibhavsisinty --max-count 5 --method apify
```

Use the returned `raw_data_filepath` in the existing analysis command. Apify's play and view counts are saved separately, and the count used for scoring is tagged by source. For the pilot, verify at least three positive counts from the same metric for the same creator before relying on their median. If a request times out, check Apify Runs before retrying to avoid a duplicate run.

## Research and review

```powershell
$py = '.\.venv\Scripts\python.exe'
& $py cli.py youtube fetch-channel --channel-id '@CHANNEL' --max-results 20
& $py cli.py instagram fetch-reels --username 'USERNAME' --max-count 5 --method instaloader
& $py cli.py analysis calculate-outliers --raw-data-filepath 'PATH_FROM_RESULT' --min-outlier-multiplier 2.5
& $py cli.py analysis triage --outliers-filepath 'OUTLIERS_PATH_FROM_RESULT' --niche 'NICHE'
& $py cli.py analysis build-payload --outliers-filepath 'TRIAGED_OUTPUT_PATH'
```

Run analysis separately for each video dataset. Each command emits JSON; inspect `status`, warnings and enrichment notes. `partial` means some evidence is missing, and `error` exits nonzero. Creator median requires at least three videos; subscriber-based comparisons are labeled proxies. Items with no usable baseline are counted as unscored. Zero or unavailable view counts are treated as unscored; velocity is null when views or publication date are absent or invalid. The first-15-second transcript uses timed segments and can include the end of a segment crossing the boundary; it is not a word-precise cut. Missing transcript text is never replaced by a caption in the spoken hook field.

The agent reads the enriched payloads, researches the source links, and writes `ideas.json` as a JSON array, for example:

```json
[{"idea_id":"idea_01","title":"Working title","angle":"Proposed angle","hook":"Proposed hook","outline":["First beat","Second beat"],"source_urls":["https://www.youtube.com/watch?v=SOURCE_ID"]}]
```

The source URL must exactly match an outlier in an input payload. The brief validates this association, not the truth of the source's claims. The agent must verify claims independently. Build the brief and present its ideas to the user:

```powershell
& $py cli.py brief build --niche 'NICHE' --payload 'YOUTUBE_PAYLOAD.json' --payload 'INSTAGRAM_PAYLOAD.json' --ideas ideas.json
```

Omit a payload if unavailable. Once the user chooses an idea, create or identify an existing reel project directory, then:

```powershell
& $py cli.py brief handoff --brief 'BRIEF_PATH' --idea-id 'idea_01' --project-dir 'REEL_PROJECT_DIRECTORY'
```

This writes `research-handoff.json` without overwriting an existing handoff. The reel kit reads it during script writing; it does not automatically render or publish. The reel project should be created using its normal `kit start` command before handoff.

Before enrichment, `analysis triage` cheaply checks niche relevance and reusability with Jev and writes `{run_id}_triaged.json` beside the input, ready for `analysis build-payload`. When `TYPESAFE_API_KEY` is set, titles, captions or descriptions, and existing hook text (up to 2000 characters per item) are sent to TypeSafe. Both probabilities must meet `--min-prob` (default 0.5); missing keys and failed requests pass items through with `triage: null`. Optional `--max-items N` caps requests in input order; remaining items also pass through without assessment. The JSON summary reports counts, failed requests, input tokens, and the output path.

## MCP and tests

Configure an MCP client to run the absolute path to `.venv\Scripts\python.exe` with the absolute path to `mcp_server.py` as its argument. In addition to individual research tools, `build_research_brief` and `handoff_selected_idea` mirror the CLI. See `AGENT_PLAYBOOK.md` for the agent workflow.

```powershell
& $py -m unittest discover -s tests -v
```

Raw data and payloads are saved under `workspace/data/`; avoid committing them or session files. If a source fails, retain the warning, check credentials or platform access, and proceed only with evidence actually obtained.
