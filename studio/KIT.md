---
name: content-pipeline
description: content-pipeline studio. Makes ready-to-post 1080x1920 Instagram Reels / TikToks / Shorts, either animated explainers (it researches the idea, writes a retention-structured script and stops for the user's approval, then voices it, animates every scene, reviews its own frames, exports an mp4) or edited talking-head reels from the user's own face take (layouts, captions, graphics over the footage). Use whenever the user asks for a reel, short, TikTok, explainer video, faceless video, talking-head edit, animated video for social, or says /content-pipeline.
---

# content-pipeline studio guide

You're the editor and this folder is your studio. You write the words and the shot code; the studio's tools voice, render, check and export. `KIT_DIR` = the folder this file is in (`<workspace>/studio`). Run every tool by absolute path, e.g. `node "$KIT_DIR/tools/kit.mjs" frames <project> 2.5`.

**The flow, in one line:** checkup (once) → idea + research → script → **STOP: the user approves the script** → voice + voice check → design pack (concept, shot cards, shared props) → build → check → ship → measure.

**Two hard stops, for every agent and every model:**
1. **Nothing is voiced, storyboarded or built until the user has approved the script in the chat.** `voice.py` refuses to run without the approval record.
2. **Nothing is built until the voice check is clean and the user has been sent the audio.**

A one-line idea from the user is a request for a researched script to approve. It is never a request to go straight to a finished reel, even when they say "make a reel about X".

**House rules win.** Where this workspace's rules (`playbook/staging.md` "House pace", `playbook/writing.md`, `playbook/lessons.md`) differ from a mode guide's numbers, follow the house rules.

---

## The three modes

| Mode | On screen | Reach for it when |
|---|---|---|
| `print` (default) | a riso print on warm stock: engraved line shading, one accent ink, paper-white cards with hard shadows, big condensed caps captions with a marker underline on the key word, a sticker presenter in the corner who points at the focus and acts every phrase, blind wipes | tips, tools, lists, takes, news: anything "here's how / here's why" |
| `depth` | 3D explainers of what goes on inside things, in lit rooms: warm plaster walls, lamps and depth of field, Bix the boxy host (overalls by default, suit and fedora optional), machines, light dashboards, a workbench for close-up object stories, a storefront CTA; taped titles and big caption tiles | how a physical thing or a system works (gadgets, apps, cars, the body, networks) |
| `talking` | the user's own face take, edited: split window, seam, punch-in, full-canvas graphics, dark cards, per-word captions | the user sends a video of themselves talking |

**Branding** comes from `reel.json` and is the same in every mode:
- `"theme"`: `"studio"` (default), `"harbor"`, `"ochre"` or `"ink"` (v1.0 names clay / cobalt / forest / mono still work), or `{ "preset", "accent", "paper", "ink2", "ink" }`.
- `"brand": { "handle": "@name" }`.

**Where a mode lives:** everything about a mode is in `modes/<mode>/`: its manual (`GUIDE.md`), runtime, parts, starter project and example shots. New modes plug in through `modes/MODE-RULES.md`.

---

## A · Checkup (first time on a computer, ~2 minutes)

`node "$KIT_DIR/tools/checkup.mjs"` checks Node, ffmpeg, Python, the headless browser, the selected provider's key and the voice, and prints the exact fix for each gap. Walk the user through the fixes one at a time, in plain words. They may not be technical, and `SETUP.md` has the details.
- **What you may run** (with the user's OK): `npm install` and `npm run browser` inside `studio/`, plus `pip3 install numpy`.
- **Keys:** the user saves their key in the file the checkup names. Never ask for a key in chat; never print or log one.
- **Voice** (animated modes only): if none is saved, pick one with them (section D). It's saved for every future reel.
- **Plan:** ask once which AI plan they're on. You can't detect it. Save it with `checkup.mjs --set-plan <max|pro|api|team|codex|cursor|other>`. It picks crew or solo build (section F).
- **Brand:** ask once for their handle and theme (show the four), and save them with `checkup.mjs --set-brand @handle --set-theme <studio|harbor|ochre|ink>` (either flag works alone). `kit start` copies them into each project.
- **Host look** (print only): offer to build their host from a photo (`playbook/host.md`), or no host. It's saved in their config.

Run the checkup again whenever a tool fails with a setup-looking error.

---

## B · Idea and research (before a word of script)

**Research first.** Start the project folder (`kit start`, section D) so the research has a home, then:
1. **Find the primary sources** for the idea: the product's own page, docs, changelog, the original post or paper. Search results and other creators' videos are leads, not sources. If the user picked the idea from the research queue, read `research-handoff.json` in the project.
2. **Save `sources.json`** in the project: `{"checked": "<date>", "sources": [{"claim", "url"}]}`. Every number, date, price and product claim the script might use goes in with the page it came from. A claim with no source does not go in the script.
3. **Pick the angle.** Write down in one line each: who this is for, the one thing they will be able to do or avoid afterwards (the promise), and the single most surprising sourced fact. That fact is usually the PEAK. If there is no surprising fact, tell the user the idea is thin and offer a sharper angle before writing.
4. **Read `playbook/lessons.md`.**

**Then settle five things** from the prompt: **topic/angle**, **their script or yours**, **mode**, **CTA keyword**, **language**. Infer the rest. Only ask when the topic itself is unclear.
- **A video of them talking** → `talking`. Jump to section T.
- **A pasted script** is used **word for word**. Fix only obvious typos.
- **Mode:** from the table above. Use `print` when unsure.
- **CTA keyword:** one memorable uppercase word tied to the topic (COFFEE, PLUGINS). It goes in `reel.json`.
- **Language:** set `"language": "xx"` in `reel.json` (ru, es, de, ar…). The voice, captions, CTA and UI text follow it.
  - Latin, Cyrillic, Greek and Vietnamese fonts ship with the kit.
  - For other scripts, run `python3 "$KIT_DIR/tools/glyphs.py" check <project>` after the voice.
- **Voice vs host:** if the saved voice clearly doesn't fit the person they describe, say so and offer `voicebank.py search`. For non-English scripts, prefer a voice tagged with that language.

---

## C · Script, then stop for approval

Follow `playbook/writing.md` exactly. In short:
- Write `<project>/script.md` with the labels `[HOOK] [BEAT] [REHOOK] [PEAK] [ASK]`, a retention map and `## Sources`.
- Default 100–145 words (35–50 s). One promise per reel, 1–3 beats, a rehook at least every 14 s, the payoff saved for the PEAK, the ask directly after it with no recap.
- Every section opens on a bridge. Each section has one planned tone; voice tags follow the table in `writing.md` and every delivery tag is closed.
- The release opens on a one-second silent hold of the thumbnail frame; the hook's first sentence has to work as that frame's on-screen text.

**Check it:** from the workspace root, `python tools/script_check.py <project>`. Fix every ✗. Do not show the user a script that fails.

**Then stop.** Send the user the promise, the length, the labelled script, two alternative hooks, the sources and any warnings you left (`writing.md`, "What the user sees for approval"). End your turn and wait.

**Only after they say yes in the chat:** `python tools/script_check.py <project> --approve "<their words>"`. It writes `script.txt` and `approval.json`. If they ask for changes, edit `script.md`, check again, show them again. Never run `--approve` on your own judgment, on a previous reel's approval, or because the user said "make a reel" at the start. Any edit to `script.txt` after approval needs a new approval.

A script the user pasted is used word for word. Still run the check, tell them what it found, and approve only on their yes.

---

## D · Project + voice

This workspace defaults to **Gnani Timbre v3.0 / Harshad / Indian English**.
Load `GNANI_API_KEY` from the workspace-root `.env`; it is ignored by Git. Never
copy a credential into Python, JavaScript, `reel.json`, logs or a command example.
Generate the **whole script in one request**; caption phrases are made afterward.
Gnani uses native speed 1.0, no pitch changes, no extra speed-up and no internal
pause removal by default. Do not split sentences to fit captions.

On Windows, run its voice step with the installed workspace Python:
```
studio/.venv/Scripts/python.exe studio/tools/voice.py <REELS>/<slug> --provider gnani --voice Harshad
```
Use this path instead of the generic Python command below when the system Python
does not have `faster-whisper`. Provider options live in `reel.json` under `voice`:
`provider`, `gnani_model`, `gnani_voice`, `gnani_speed`, `speed`, `cut_silence`.
Use `language: "en-IN"` for Indian English. `speed` is optional post-processing;
`gnani_speed` is native synthesis speed. Keep both at 1.0 unless asked otherwise.
The original ElevenLabs/OpenAI/imported-file paths remain available explicitly.

```
node "$KIT_DIR/tools/kit.mjs" start <REELS>/<slug> --style <print|depth|talking>
python3 "$KIT_DIR/tools/voice.py" <REELS>/<slug>
```
- `<REELS>` is the workspace's `reels/` folder (else `./reels/`). `<slug>` is a short kebab-case topic.
- `voice.py` needs the approval from section C and stops without it.
- `voice.py` writes:
  - `audio/vo.mp3`: levelled to −14 LUFS. With Gnani (this workspace's default) the pauses and the speed are left as spoken; other providers cut pauses over 0.45 s to 0.28 s and speed up ×1.15;
  - `build/words.json` and `build/word_index.txt`: every word with its time.
- **Every animation is cued on those words.**
- **Check the take before building anything:** `python tools/voice_check.py <project>` (workspace root). It measures every sentence's rate, level and the silence before it, and says which tags did nothing, which lines were rushed and which section changes have no air.
  - Findings: fix those lines in `script.md` (join a rushed bridge to the next sentence, add `<pauses>` at the section start, drop a tag that did nothing), show the user the changed lines, approve again, voice again. Only the changed script costs credits.
  - Clean or not, send the user `audio/vo.mp3` with a two-line summary ("44 s, 173 wpm, no rushed lines") and build only when they are happy with how it sounds. You cannot hear the take; they can.
- **Choosing a voice:**
  - Gnani: choose a voice from the matching model's catalog at
    https://docs.gnani.ai/api/TTS/available-voices . `--voice` selects the Gnani
    name; `--gnani-model` selects its model. Do not pair a v2.5 voice with v3.0.
    Preview full sentences with `voicebank.py preview Harshad "Your sample." --provider gnani`.
  - ElevenLabs (when selected):
  1. `voicebank.py search "<what they want>" [--lang xx]` and give them 3 preview links.
  2. `voicebank.py add <owner> <voice_id> "<name>"`, then `voicebank.py use <voice_id> --name "<name>"`.
- **Other voice sources:**
  - their own voice-only recording: `voice.py <project> --provider file --audio take.mp3`;
  - OpenAI voices: `voicebank.py provider openai`.
- **Credits:** one generation per reel. If the script changes, generate again. Timing-only fixes use `--reuse` (free).

---

## E · The design pack (plan before code)

**Who writes it.** The design pack decides how the reel looks, so it is written by the strongest model available (Claude Opus or Fable-class). Results from weaker models drop sharply when they are asked to invent the look and write the code in one go; they hold up well when they build to a precise card. If you are not the strongest model the user has, say so and ask whether they want the pack designed in a stronger session first. Building shots from a finished pack can go to any capable model (section F).

**The pack is finished when a builder who has never seen the script could build any shot from its card alone.** It has five parts, all in the project before any shot is built:

1. The concept card (below), including the **fixed chrome**: the one element that stays in place all reel and updates per section (a tracker, a meter, a readout).
2. The shot cards (below), one scene per script section, with numbers, not adjectives.
3. The shared props file, written and previewed by the designer (section F, "Crew hand-off rules"). Every invented object is drawn there once. Render a props sheet and look at it.
4. The hand-off block.
5. **One finished reference scene:** the designer builds the hook scene completely and renders stills. Every other scene is matched to it for density, sizes, spring feel and line weight.

**Concept card.** Read `playbook/taste.md` (the bar) and `playbook/ideas.md` (print) or `playbook/ideas-3d.md` (depth). Then write at the top of `STORYBOARD.md`:
- **The world:** one physical object, machine or place whose behaviour *is* the argument, and why it fits.
- **The props:** 3–6, invented from THIS script's words. The examples in `playbook/` and `modes/<mode>/examples/` teach techniques; never paste them.
- **The wow:** one per section.
- **The test:** "could this frame sit in someone else's reel?" If yes, it's generic. Invent again.

**Shot cards.** Open `build/word_index.txt`. One scene per script section (a long BEAT may take two); 6–8 scenes for a 45 s reel. Scene cuts go on the first stressed word of each section's bridge. Read `playbook/staging.md` ("House pace" and "Getting from one idea to the next"), the mode manual's quality section and its reference frames first. Then fill this card for EVERY scene:
```
scene NN · [LABEL] · "<words>" · w i0–i1 · s–e
  in        : rung (carry-over / match / push / wipe) + exactly what crosses the cut, from where to where
  chrome    : what the fixed element shows in this scene (tracker on 2, meter at 46%)
  layout    : every piece with its box in scene space: name x,y,w,h (hero 140,600,800,520 · tag 620,560,300,110 …)
  entries   : cue word → which piece enters or changes, how (drop / slide / type / roll), spring values
  holds     : each state the viewer must read, and until which word it stays (1.0 s or more)
  alive     : each landed piece's idle life (ticks, sways, types, blinks, floats)
  host      : (print) what it points at + its act per phrase · (3D) who/what acts
  camera    : float direction · kick on which one or two words
  new props : which shared props it calls; anything not in the props file is added there first
  out       : the final readable state, and what the next scene carries away from it
  done when : 3–5 checks a builder can verify on stills ("the 15× tower is fully on screen at 52.3 s", "nothing under y 1300")
```
A card with an empty `in`, `layout` or `done when` line is not finished. "Punchy", "dynamic" and "clean" are not instructions; positions, sizes, words and seconds are.

Staging rules (`playbook/staging.md`):
- **Build up, one focus.** The stage grows: each stressed word adds or changes one thing, and earlier things stay and keep moving. There is one focus at a time.
- **Readable on mute.** The picture makes sense with the sound off.
- **Never still, never rushed.** Something is always moving (idle life, camera float), and every state the viewer must read holds for 1.0 s or more.
- **Hits land on the stressed word.**
- **The hook is full from the first frame.** It shows the payoff or the conflict straight away.
- **Every scene change has something crossing it**, and the picture changes kind after each rehook.

---

## F · Build

Read `modes/<mode>/GUIDE.md` in full before writing code: the bar, the look, the tokens, the API, the shot contract and recipes. The runtime gives you HOW things move (springs, swings, gravity, the building stage, host acting, camera, typing, rolling numbers, transitions) and the house finish. WHAT moves is your props, written as new code in the project. Strong reels run 50–110 lines of custom shot code and 3–7 hand-drawn objects per second.
- **Cue on words, never seconds:** use the mode's word lookup (print: `wordAt('word')`, depth: `at('word')`; both listed in the manual).
- **Colours come from the mode's theme tokens** (named in its manual), never hex codes, so a theme recolours everything. Fixed material colours of a prop (wood, brass, skin, a screen's dark glass) use the mode's named material tokens where it has them (print draws them as tone greys and the `C` tokens; depth names its materials in its manual); in 3D a prop's own paint colour may be a literal, but anything that should follow the brand (accent, tiles, badges) comes from the theme.
- **Preview each new prop alone** (`kit frames <project> <t> --only <id>`). Preview sheets: `kit frames <project> 0 1 2 3 4 5 --only presenter` (print presenter: portrait, poses, expressions, hairstyles, aims, moods).
- **Read the end of every `kit frames` / `kit render` output.** "error while drawing frames" means those frames are broken: fix them first.
- **Build to the card.** A builder implements its shot card number for number, calls the shared props, and matches the reference scene. It does not redesign: if a card cannot work as written, it reports back with a still instead of inventing a different scene. Before reporting a scene done, it renders stills at every `holds` time and at the scene's first and last frame, and ticks the card's `done when` checks one by one in its report.
- **Which model builds.** Any capable coding model can build from a finished pack (Sonnet, Codex, GPT). The designer reviews every builder's stills against the reference scene before the draft render, and fixes or sends back whatever doesn't match. Never give a builder a shot whose card is unfinished.
- **Crew build vs solo build:**

  | | Crew build (plans max / api / team) | Solo build (pro / codex / cursor / other / unknown) |
  |---|---|---|
  | Builders | one sub-agent per 1–2 shots, in parallel | you build every shot yourself, one at a time |
  | Each builder gets / scope | `playbook/taste.md`, the mode manual, `playbook/ideas(-3d).md`, the concept card, its shot cards and words, the neighbours' hand-off state | 3–6 richer shots |
  | Stills | each renders `--out <shot>` | at key moments only |
  | Review | 2–3 rounds | 1–2 rounds and one draft |

  In solo build, tell the user up front that a reel uses a good part of their usage window.

  **Crew hand-off rules** (so builders agree):
  - **Shared props live in one file written by you (the lead) before any builder starts:** in print `scenes/props.js`, listed first in `SCENE_FILES` in `timeline.js` so it loads first (other modes: see the mode's guide). Anything two shots both draw (the story object, a recurring card, a character's look) is defined there once; builders call it, never redraw it.
  - **Write a hand-off block in `STORYBOARD.md`** before spawning builders: names and ids (every person, product, file, number on screen), colours (theme tokens used for each), which slot/seat/item is the hero, and the end state of each shot that the next one starts from. Every builder reads it and follows it exactly; a builder that needs a new shared fact asks you to add it, never invents its own.
- Everything is saved in `reels/<slug>/` as you go. "Continue the reel" means: read `STORYBOARD.md` and the shot files, and carry on. Never regenerate the voice unless the script changed.

---

## G · Check (mandatory, this is what makes it look pro)

Full checklist: `playbook/self-review.md`.
1. **Before animating:** Review the script and storyboard against the brief. Confirm the viewer understands the hook and gets its payoff. Trace factual claims to sources. For a workflow example, identify the input, the judgment, and the next action. Fix gaps before building shots.
2. **Frames and draft:** Inspect the thumbnail at scene time 0, the middle of every shot, and the frames around each cut. Use the full draft from `kit render <project>` and live playback to review the flow, captions, and safe areas. Check cue timing in `build/sfx.json` and listen to the mix from `kit sound <project>`. Resolve blocking findings before approval.
3. **Required review:** Write `quality-review.json` in the reel folder, using the draft revision printed by the full draft render. It identifies the draft and its source inputs, including the narration. Record what you observed and where. The agent doing the review or a human reviewer can fill it in. A factual script needs sources. A script with no external claims should say so.

   ```json
   {
     "draftRevision": "<draft revision printed by kit render>",
     "verdict": "pass",
     "hookAndPayoff": "<what the thumbnail and hook promise, where the reel delivers it>",
     "claimsAndSources": "<claims checked and source URLs, or why no external claims apply>",
     "visualFlow": "<timestamped examples of shot continuity and purposeful animation>",
     "captionsAndFraming": "<what you checked at phone size and on mute>",
     "audio": "<what you checked in the audio mix, including cue timing>"
   }
   ```

4. **Automated gates:** Run `kit review <project>`. It checks the editorial record against that draft, then runs `kit pace` and `kit effort`. Both must pass. Fix the issues, render a fresh draft, and review again after changes. Keep previews in `build/` until the reel passes.
5. **Final render and export:** Run `kit render <project> --final`, then `kit export <project>`. Both require a current passing review. Export checks the encoded 1080×1920, 30 fps H.264 + AAC file and its duration before writing `out/<name>.mp4`. Never use a draft, another renderer, or a manual encode as a release shortcut.
6. **Opening hold:** Every export starts with the first frame held for exactly one second (30 frames). The hold is silent, including music and effects. The original timeline starts immediately after it, so scene timestamps, word timing, draft previews, and motion checks continue to use the active-story clock. Check the opener in the final export before handing it off.

One render runs at a time (built-in lock). Drafts first, final once.

---

## T · Talking-head mode (`talking`)

Their own face take drives everything, with no TTS. Read `modes/talking/GUIDE.md` in full first.
Commands below run from the workspace root. On Windows use `studio/.venv/Scripts/python.exe` for `python`.

1. **Prepare:** idea, research and saved sources, then `node studio/tools/kit.mjs start <project> --style talking`. Write labelled `script.md` without voice tags. The retention map's Picture column uses `face`, `broll: name, what`, `screen: name, what`, or `shot: name, what`.
2. **Check and stop:** run `python tools/script_check.py <project>`. Show the script and wait for the user's approval. Only then run `python tools/script_check.py <project> --approve "<their words>"`.
3. **Film:** run `python tools/shoot_list.py <project>` and give the user `SHOOT.md`. They film the talking clips and silent cutaways. Put cutaways inside the footage folder's `broll/` folder.
4. **Assemble and stop:** run `python tools/clips.py <project> --clips <footage-folder>`. It follows script order, keeps the last complete takes, reports missing lines, and prepares cutaways. Show `ASSEMBLY.md` to the user and wait for their OK on the cut. `--no-script` keeps filename order instead. `--landscape blur` keeps wide face footage over a blurred fill.
5. **Tighten:** run `python studio/tools/take.py <project> --video vo_raw/assembled.mkv --joins vo_raw/joins.json --transcriber whisper`. It writes the polished voice, face frames and word times. Joins are moved onto the tightened clock. Tell the user its length. For one continuous take, pass that video and omit `--joins`.
6. **Shots:** use word times for each scene. Cover every join between different clips with a cutaway or full-screen graphic. Use one layout every 1.5-3 s, one graphic per named thing, KEY words for captions and real screenshots. In `scenes.js`, `broll(s, 'name')` fills a `DARK` scene with `{ voice: 'onface', cap: 1330 }`. Add `{ x, y, w, h, fit: 'contain' }` for a window on `PAPER` or `SPLIT`. Names are in `ASSEMBLY.md`; each cutaway holds its last frame.
7. **Build and check:** inspect stills, render a draft and follow section G. Editorial review, pace and effort must pass before review, final render and export.

---

## R · Revise (when they ask for changes after seeing a reel)
- **Keep everything they didn't mention.** Same script, voice take, shots, layout and props. Change only what they asked for; never rebuild the reel.
- **Map the request to the smallest edit:** a shot's moment or size → edit that shot file; "bigger text" → the caption/card sizes; "more motion" → add beats inside the existing shots; "shorter" → cut lines and re-time; a new style → only then start a new project.
- **Voice:** keep the take. To change one line, re-voice just that sentence and splice it in at the pauses (check every word is heard); re-record the whole take only if they ask for a new voice or speed. A changed script needs their yes and a fresh `script_check.py --approve` before `voice.py` will run; run `voice_check.py` on the new take.
- **Re-render only what changed**, then re-run section G (pace + effort) on the new draft.
- **Version it:** export to `out/v2/`, `out/v3/` … and keep the earlier versions.
- **Show what changed:** before/after stills of the changed moments, plus one line per change.

## H · Ship

Give them:
- the path to `out/<name>.mp4`;
- a caption (2–3 lines of context, the CTA keyword, 3–5 hashtags);
- a reminder that "Comment KEYWORD" needs a DM auto-reply (ManyChat, ReplyRush, or Instagram's automations) carrying what they promised (`playbook/posting.md`).

Offer one round of changes: faster hook, different voice, swap a shot, different theme.

## M · Measure (closes the loop)

A reel is not finished when it is exported. It is finished when its numbers have been read.
- When you hand over a reel, ask the user to send a screenshot of its Insights about three days after posting: the retention chart, skip rate, average watch time, sends and saves.
- When they send it (for this reel or an older one), follow `playbook/lessons.md` → "How to add a lesson": save the numbers as `reels/<slug>/performance.md`, map every steep drop to the line and picture at that second, and add what it teaches to `lessons.md`.
- At the start of every new script, read `lessons.md` and say which lessons shaped this script.

---

## Always
- Their script, brand names and claims are used exactly as given. Never invent stats, prices or quotes about real products.
- No one else's logos, footage or characters unless the user supplies them and has the rights.
- Never print keys. Never post or upload anything; you only create files.
- When a tool errors, read the message, fix the cause (often setup: run the checkup) and retry. Don't silently switch approaches.
- Keep them posted in plain words at each stage (research ✓, script sent for approval, approved ✓, voice ✓, design pack ✓, shots 3/7, check, final), without log dumps.
- The two hard stops at the top of this file apply in every mode, on every model, and to revisions.

## Map
- `tools/`:
  - `kit.mjs` (start · frames · render · pace · effort · sound · export · live)
  - `voice.py`, `take.py`, `voicebank.py`, `sound.py`, `glyphs.py`, `checkup.mjs`
- `modes/<mode>/`: runtime, parts and starter project; plus `modes/MODE-RULES.md`.
- Workspace `tools/` (one folder above the kit): `script_check.py` (script structure, tags, approval), `voice_check.py` (measures the take), `make-pdf.mjs`, `cutout.py`.
- `playbook/`:
  - `taste.md` (read first)
  - `lessons.md` (what this account's own numbers have taught; read before every script)
  - `writing.md`, `staging.md`
  - `ideas.md` + `ideas-3d.md`
  - `self-review.md`, `host.md`, `posting.md`
  - `modes/<mode>.md`
- `modes/<mode>/examples/`: worked scenes to learn techniques from (print 16 scenes + 6 prop studies + reference strips, depth 28 shots), each listed in its `SHOTS.md` with when to use it.
- `SETUP.md` is setup for humans; `README.md` says what this is.
