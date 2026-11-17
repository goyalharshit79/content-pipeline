# Workspace guide

- Use the [workspace README](README.md) to locate research, planning, and production.
- Collect and score evidence with `research/cli.py` or the research MCP server. Keep source links, count types, and uncertainty in the brief.
- Keep the weekly queue local. An approved editorial brief is the entry point for production.
- For reel creation and review, follow the local licensed `studio/KIT.md`. Projects and media live in `reels/`.
- The reel release procedure applies to every agent and renderer used in this workspace. Review the script and storyboard, then use `kit render`, `kit review`, `kit render --final`, and `kit export` in that order. A release must pass the current draft's editorial, pace, and effort checks and include a one-second silent hold on the thumbnail frame. Keep failed cuts in preview and fix the findings before release. Route externally authored scenes through the studio release procedure too.
- Keep API keys, sessions, research snapshots, local studio files, reel projects, and archives out of Git.
- The Instagram skill checkout is a pinned reference under `content-management/`. Use the local workflow unless the user asks to install or register the upstream plugin.

## Tool routing
- Ideas, hooks and scripts: draft in ChatGPT or Gemini, then bring the chosen text here. Do not brainstorm at length in a coding agent. Wherever a script was drafted, it becomes `reels/<slug>/script.md` in the labelled format and must pass `python tools/script_check.py reels/<slug>` before the user sees it.
- Images and video clips: Google Flow and Gemini image tools.
- Reel design pack (concept card, shot cards with numbers, shared props, one finished reference scene; `studio/KIT.md` section E): the strongest model available (Claude Opus or Fable-class). This is the step where weaker models produce visibly worse reels.
- Scene code and builds from a finished design pack: Codex first; use Claude only when the kit's Claude skills are needed. A builder follows its shot card number for number and does not redesign.

## Reel flow (every agent, every model)
- Talking reels: research and tag-free script, script check, user approval, `shoot_list.py`, filming, `clips.py`, show `ASSEMBLY.md` and wait for cut approval, `take.py --joins`, scenes covering every join between different clips, then the normal checks and release. See `studio/KIT.md` section T.
1. Idea → research with saved sources → `script.md` → `tools/script_check.py` passes.
2. **Stop. Show the user the script and wait for their yes.** Then `tools/script_check.py <project> --approve "<their words>"`. `voice.py` refuses to run without it. Never approve on your own.
3. Voice → `python tools/voice_check.py <project>` → send the user the audio.
4. Design pack → build → the studio release procedure above.
5. After posting: Insights numbers into `reels/<slug>/performance.md`, lessons into `studio/playbook/lessons.md`.
- Research triage: run `python research/cli.py analysis triage` (when available) before enriching, and read only the items that pass.

## Status rule
- Read STATUS.md at the start of a session.
- Before ending a session that changed anything, update STATUS.md (max 40 lines; keep the five headings). Move finished history into docs/PROGRESS_ARCHIVE.md as a dated entry.
- Never read whole logs, datasets or media; use tail or grep.
