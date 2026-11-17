# Hand-off: finish multi-clip and b-roll support for talking reels

Workspace: `D:\Personal Stufff\reel\content-pipeline` (Windows, Git Bash and PowerShell available). Read `AGENTS.md` and `studio/modes/talking/GUIDE.md` first. Delete this file when the work is done.

## Goal

The user films several clips of themselves talking (any order, with retakes and flubs) plus silent cutaway clips (b-roll, screen recordings). The pipeline must turn those into one clean talking-head take that the existing `talking` mode can edit, with cutaways usable inside scenes.

## What already exists (written today, partly tested)

| File | State |
|---|---|
| `tools/clips.py` | Written. Transcribes clips with local Whisper, matches each line of `script.txt`, keeps the last complete take, joins pieces into `vo_raw/assembled.mkv`, writes `vo_raw/joins.json`, `ASSEMBLY.md`, extracts cutaways to `frames/broll/<name>/` and generates `broll.js`. **Last full run happened before the final edits** (number-word normalising in `norm()`, looser head/tail check in `find_line`, `find_line` now returns `(kept, loose)`). Not re-run since. |
| `studio/tools/take.py` | Patched: new `--joins f.json` merges clip joins into `build/face.json` `cuts`. **Never run.** Original is in `to_delete/studio-backup-2026-11-16/tools/take.py`. |
| `tools/shoot_list.py` | Written and run once successfully (writes `SHOOT.md` from the approved script and the retention map's Picture column). |
| `tools/script_check.py` | Working. Today it gained a `talking` rule: voice tags are an error when `reel.json` style is `talking`. That rule is untested. |
| `tools/voice_check.py` | Working, not part of this task. |

Result of the last run on the test footage, before the final edits: 9 of 10 lines matched correctly (right clip order, flub ignored, later retake chosen, "15" matched "fifteen"). Line 1 failed because Whisper wrote "$20" for "twenty dollar". The final edits are meant to fix that.

## Test fixtures

`to_delete/talking-test/footage/` holds synthetic clips made with Windows speech (`speak.ps1` shows the spoken lines):
- `01_open.mp4`: lines 1–2, a flubbed start of line 3, "Sorry, again.", full line 3.
- `02_ending.mp4`: chatter, then lines 7–10. Recorded 9 dB quieter and at 25 fps.
- `03_middle.mov`: landscape 1920×1080. Lines 4–6, "Let me do that once more.", lines 4–6 again. The second set must win.
- `04_silent.mp4`: no speech, wrongly placed in the main folder. Must be reported, not crash.
- `broll/Laptops.mp4` (landscape, 5 s), `broll/plan-mode.mp4` (portrait, 4 s): no audio.

`to_delete/talking-test/project/script.md` is the fixture script. Make a fresh project for testing: `node studio/tools/kit.mjs start to_delete/talking-test/run1 --style talking`, copy `script.md` in, then `python tools/script_check.py <project> --approve "test fixture"`. Approving is fine **only** for projects under `to_delete/talking-test/`.

Environment: use `studio/.venv/Scripts/python.exe` (has faster-whisper and numpy), `export PYTHONIOENCODING=utf-8`, and `CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe"` for `kit frames` / `kit render`.

## Work to do

1. **Re-run `clips.py`** on the fixtures. Expect all 10 lines found, script order, takes = 2 for lines 4–6 with the later one kept (around 17–30 s in `03_middle.mov`), `assembled.mkv` at 1080×1920, 30 fps, and joins on frame boundaries. Fix whatever fails.
2. **Run `take.py`** with `--video vo_raw/assembled.mkv --joins vo_raw/joins.json --transcriber whisper`. Check `build/face.json` `cuts` contains the clip joins remapped to the tightened clock, and that `build/words.json` reads as the script in order.
3. **Prove the cutaways render.** In the test project write a small `scenes.js` that uses `broll()` once full screen on a `DARK` scene with `{ voice: 'onface', cap: 1330 }` and once in a window on a `SPLIT` or `PAPER` scene. Run `kit frames` at times inside each scene and look at the stills: the right frame of the right clip is visible, captions are readable over it, no console errors, and the cutaway holds its last frame after the clip ends. `TH.settle` must wait for the cutaway image (it waits for visible images; confirm).
4. **Run a draft render and `kit pace`** on the test project and report what the talking pace gate says with cutaways in the reel. Do not change `pace.py`; report only.
5. **Edge cases**, each with a test or a recorded manual check: `--no-script` mode, a script line missing from the footage (exit code 3, nothing assembled, `ASSEMBLY.md` lists it), paths with spaces (this workspace path has one), phone clips with rotation metadata, two clips whose names give the same slug, `--landscape blur`, a very short script line (3 words or fewer).
6. **Unit tests** in `tools/tests/test_clips.py` (plain `unittest`, no ffmpeg, no Whisper): `norm`, `find_line`, `plan_from_script` and `to_spans` on hand-made word lists, covering retake choice, flub rejection, number words, short lines and merging of consecutive lines.
7. **Docs.** Update `studio/modes/talking/GUIDE.md` section 1 and `studio/KIT.md` section T with the flow below, and add one line to the "Reel flow" list in `AGENTS.md`. Update `STATUS.md` (max 40 lines, keep its five headings).

   Flow for a talking reel: idea → research → `script.md` (no voice tags; the Picture column of the retention map uses `face`, `broll: name, what`, `screen: name, what`, `shot: name, what`) → `script_check.py` → **stop for the user's approval** → `shoot_list.py` → the user films → `clips.py` → **show the user `ASSEMBLY.md` and wait for their OK on the cut** → `take.py --joins` → scenes, with a cutaway or full-screen graphic over every join between different clips → the normal check and release steps.

   Doc style: plain words, short sentences, no em dashes, written for a non-technical owner. Match the tone of `studio/playbook/writing.md`.

## Rules

- Never call the Gnani, ElevenLabs or OpenAI APIs. Never run `studio/tools/voice.py` without `--reuse`. Never print or read `.env`.
- Never run `script_check.py --approve` on anything under `reels/`.
- Do not touch anything under `reels/`. Do not edit `studio/modes/talking/runtime/` or `studio/tools/pace.py`, `effort.py`, `quality.mjs`, `kit.mjs`. If one of those genuinely has to change, stop and say why in the report instead.
- No git commits, no branch changes.
- Keep all test output under `to_delete/talking-test/`.

## Report back

A short list: what you changed (file and what), each check you ran with its actual output line, what failed and how you fixed it, and anything you could not verify. Say plainly which parts were only tested on synthetic clips.
