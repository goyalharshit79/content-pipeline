# Part two production

Use ../kharch-ai-part-1/PRODUCTION.md for the shared approved brief, sources, captured media, and release procedure. User explicitly selected saved animated host and voice, not talking-head footage. Both reel.json files now use print mode.

Pipeline source verification: server/services/pipeline.py first parses emails with AI, resolves the suggested category (with a categorization fallback), and then inserts the categorized transaction. Narration and storyboard follow this order. The assistant queries saved transactions. No invented savings or usage metrics.

The four supplied app screenshots are incorporated into original scene code. Both full drafts have been rendered; review and export receipts determine the final release state. Untouched template scenes are excluded from SCENE_FILES and never appear in the timeline.

## Revision 2 — MCP and Part 3 teaser
User requested MCP coverage and a Part 3 technical teaser at the end of Part 2. The unchanged original narration prefixes are preserved; only the requested tail sections were re-voiced and spliced. Canonical captions join the spoken letters M C P as MCP. Part 1 points to the app and MCP explanation in Part 2; Part 2 ends with the tech stack, authentication and MCP tool-call promise for Part 3. The third reel is outlined, not rendered. Revised releases go in out/v2/ and the original MP4s remain available. Live MCP setup page captured from https://kharchai.in/mcp-setup; checked server/mcp_server.py, server/main.py and server/routers/oauth.py.

Revision 3: natural delivery, no excited/slow/whisper/laughter tags. Two purposeful section pauses; approved words and visual design preserved. Original v1 and v2 releases remain; corrected take exports to out/v3/.
