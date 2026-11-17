# content-pipeline status
Updated: 2026-11-17

## State
Factory series Part1: floating white promo/CTA banners removed;40s clean export verified;owner review next.
Two-laptop reel: reels/two-laptop-workspace/script approved; voice approved; 7 custom scenes built on B, draft rendering.
Live workspace: D:\Reels\content-pipeline on laptop B. The copy on A is frozen.
Research, planning and reel production use studio/ and reels/.
Talking multi-clip assembly and cutaway rendering pass synthetic checks on B.
Talking flow requires user approval of the script and then ASSEMBLY.md before take.py.

## Next
- [ ] Owner visual review of Part1/out/content-factory-01-overview.mp4;Part2 research script next.
- [ ] Complete two-laptop draft review, pace gate, final render and export on B.
- [ ] Test real phone footage and review the spoken edit with the owner.
- [ ] Make one reel end to end with the approval and voice checks.
- [ ] Send posted-reel Insights; map drops in studio/playbook/lessons.md.
- [ ] Decide Gnani tag A/B test, per-section voicing, house props and pace thresholds.

## Due
- none

## Blockers
- Synthetic draft is below the talking pace bar: 0.49 s/change, 80% moving.
- Checkup: headless WebGL fails and AI plan is unset. Talking render works.
- Real footage is not yet verified.

## Last session
- 2026-11-17: Removed misplaced white intro/outro banners;rerendered,re-reviewed and exported clean Part1.
- 2026-11-16: take.py captions now use the approved script's words on Whisper timings (clips flow, or --script); run1 words match script.txt.
- 2026-11-16: From A over SSH, revised two-laptop script on B around multitasking and remote AI jobs; script approved; voice/check PASS; Chrome check PASS with CHROME_PATH.
- 2026-11-16: All 10 fixture lines matched; later middle takes selected; silent clip skipped.
- Fixed clip-name collisions, short-line context and FFmpeg filter resets that truncated takes.
- 14 unit tests pass. Edge cases, join remapping, both cutaway layouts and image settling pass.
- Draft rendered: 31.53 s, 540x960, 30 fps. Pace: BELOW THE BAR; checker unchanged.
- Details and exact outputs: to_delete/talking-test/REPORT.md. History: docs/PROGRESS_ARCHIVE.md.
