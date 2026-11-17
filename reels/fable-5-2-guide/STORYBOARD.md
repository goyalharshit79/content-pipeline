# Fable 5.2: when to use it, and the trick that makes it last

## Concept card
- **The world:** a tool-rental counter. FABLE 5.2 is a heavy-duty industrial machine on loan, with a swinging rental tag that reads RETURN BY 16 NOV. OPUS 5.5 is the everyday cordless driver you own. A weekly-limit tank sits on the counter. It fits because the script is literally about borrowing a powerful tool for a limited time and not wasting it on small jobs.
- **The props (shared, `scenes/props.js`):** `fbUnit` (the FABLE machine with a fan, vents, lamp and an effort dial), `fbOpus` (the driver), `fbTag` (the rental tag), `fbTank` (the weekly usage tank with the 50% FABLE CAP line), `fbDial` (the effort dial alone). Each scene also invents its own props (listed per scene).
- **The wow, per section:** hook, the tag slams onto the machine on "sixteenth". Scores, the Fable tower shoots to twice Opus's height with a ×2 stamp. Catch, the room floods dark and padlocks clamp shut. Trick, a bell on the Opus driver rings Fable in on "big decisions". Effort, the dial clicks to LOW and the price tag shrinks to 1/10.
- **The test:** a rental machine with a 16 NOV tag and an effort dial can only belong to this reel.

## Flow rule (user requirement: no abrupt sections)
Every cut sits on the script's **bridge sentence**, and **one element carries across each cut** (`carry: true` in the next scene, same spot and scale where the previous scene left it, then it moves aside). The presenter is docked at every cut.

| cut | bridge words | carried element (end of scene N = start of scene N+1) |
|---|---|---|
| hook → what | "First, what is it?" | `fbUnit` at x 400 y 820 s 0.95 |
| what → scores | "But speed is the easy part." | speedometer `wtSpeedo` (built in what.js; scores.js redraws it the same: copy the function as `scSpeedo`) at x 790 y 640 s 0.7 |
| scores → shine | "So where does it shine?" | the FABLE score tower: scores.js leaves `fbUnit` small at x 300 y 760 s 0.6 on top of the tall tower. Shine starts from `fbUnit` at x 300 y 760 s 0.6 |
| shine → catch | "Now, the catch." | `fbUnit` at x 540 y 800 s 0.8; the catch floods dark ink (paletteFlood) over it |
| catch → rule | "So here's the rule." | `fbTank` at x 860 y 660 s 0.7 (level 0.35, drained) |
| rule → advisor | "Which brings us to the trick." | `fbOpus` at x 760 y 1060 s 0.85 |
| advisor → effort | "And try low effort first." | `fbUnit` at x 340 y 760 s 0.75 (dial on MED = 1) |
| effort → cta | "Spend your Fable time before the sixteenth." | shutter wipe (`timeline.js`), then `fbTag` returns big |

## Hand-off block (every builder follows this exactly)
- **Names and numbers on screen** (only these, from the Anthropic launch post of 9 Nov 2026 and the Claude Code advisor docs):
  FABLE 5.2 · FABLE 5.1 · OPUS 5.5 · GEMINI 4 CARBON · "UP TO 30% FASTER" · "−55% SAFETY BLOCKS" (say: less than half as often) ·
  REMOTE LABOR INDEX: FABLE 41.3% vs OPUS 21.3% · ×2 · AUTOMATIONBENCH: GEMINI 53.9% vs FABLE 51.4% ·
  HUMANITY'S LAST EXAM: low-effort Fable matched Opus 5.5's top score at UNDER 1/10 THE COST · `/advisor fable` · effort LOW MED HIGH XHIGH MAX ·
  RETURN BY 16 NOV · WEEKLY LIMIT · FABLE CAP 50%. No other stats, no prices, no logos.
- **Colours:** theme tokens only. `C.red` = the one focus right now; `C.ink` outlines; `FB_DARK` (#15161A) for machine plates and terminals; second ink (#00FF00 on T) only for OPUS in the score tower (the "other" team).
- **The hero is always the newest element.** The presenter points at it (`act({ focus: t => ST.focus(t) })`).
- **Zones:** hero zone y 520–1300, keep right column x 640–1000 above y 1150, nothing important below y 1300.
- **Helper naming:** prefix every top-level helper in your file with the scene's prefix (hook `hk`, what `wt`, scores `sc`, shine `sh`, catch `ct`, rule `ru`, advisor `ad`, effort `ef`, cta `cx`), and wrap the scene in an IIFE.

## Shots

### 01 hook · w 0–27 · 0.00–9.06 s (cut to what at wi(28)-0.1)
"Fable five point two just dropped, and it's in your Claude plan only until November sixteenth. Here's when to use it, and the trick that makes it last."
- on the beats: frame 0 the FABLE unit is already slamming down (drop, dust) · "dropped" impact + kick, lamp flicks on · "Claude plan" a membership card (CLAUDE PLAN · PRO / MAX / TEAM rows) slides in left · "only" a calendar strip flips days · "November sixteenth" the RETURN BY 16 NOV tag swings onto the machine (the wow, kick, stamp sound) · "when to use it" two small job cards pop (BIG JOB ✓ / SMALL JOB ✗) · "trick" a key-shaped card with "?" swings in · end state: unit at x 400 y 820 s 0.95 with the tag hanging off its right corner.
- host: shock on "dropped", lean on "sixteenth", thinking on "trick". Camera: stageCam, kicks on "dropped" and "sixteenth".

### 02 what · w 28–64 · 9.06–21.24 s
"First, what is it? Anthropic's most powerful public model, built for the hardest technical work. Next to five point one, it's up to thirty percent faster, and it trips its safety filters less than half as often."
- carry: fbUnit. "what is it?" a spec-sheet clipboard slides in · "most powerful" a power bar fills to the top · "hardest technical work" spec rows tick in (MIGRATIONS, PROOFS, RESEARCH) · "five point one" an older greyed FABLE 5.1 unit card · "thirty percent faster" speedometer `wtSpeedo` needle springs to +30% · "safety filters" a filter/sieve with blocked chips; "less than half" blocked pile shrinks and a −55% BLOCKS tag stamps · end: speedometer at x 790 y 640 s 0.7.

### 03 scores · w 65–94 · 21.24–34.04 s
"But speed is the easy part. The scores are where it pulls away. On real remote-work projects, Fable scores forty-one percent. Opus five point five scores twenty-one. That's nearly double."
- carry: speedometer at x 790 y 640 s 0.7; on "easy part" it gets shoved aside/shrinks. "scores" a measuring wall (height chart) slams in, label REMOTE LABOR INDEX · "remote-work projects" project folders stack as bricks · "forty-one" the FABLE tower (accent) rises with a rolling 41.3% · "twenty-one" OPUS tower (second ink) rises to 21.3% · "nearly double" a ×2 stamp + the Fable tower bonks the ceiling (the wow, kick) · end: fbUnit small (s 0.6) at x 300 y 760 sitting on the FABLE tower.

### 04 shine · w 95–109 · 34.04–41.68 s
"So where does it shine? Long, open-ended work: big code migrations, multi-agent builds, deep research."
- carry: fbUnit at x 300 y 760 s 0.6. "shine" spotlight beam swings on · "Long, open-ended" a long work order scroll unrolls · "code migrations" a crate of code files being forklifted (old → new) · "multi-agent builds" little agent robots on a scaffold · "deep research" a stack of papers with a magnifier · end: fbUnit at x 540 y 800 s 0.8.

### 05 catch · w 110–134 · 41.68–51.68 s
"Now, the catch. It blocks most security and biology work, Gemini four Carbon beats it on business automation, and it eats your usage much faster."
- carry: fbUnit at x 540 y 800 s 0.8; on "catch" paletteFlood dark ink (captions turn paper colour), the unit steps aside. "security" a SECURITY drawer + padlock clamps shut · "biology" BIOLOGY drawer padlock clamps · "Gemini four Carbon" a rival trophy podium: AUTOMATIONBENCH GEMINI 53.9 vs FABLE 51.4 · "usage much faster" fbTank drains fast (bubbles, gurgle) · end: fbTank at x 860 y 660 s 0.7, level 0.35.

### 06 rule · w 135–160 · 51.68–59.94 s
"So here's the rule. Give Fable the one hard problem you've been putting off. For quick questions and everyday coding, Anthropic itself says start with Opus."
- carry: fbTank. "rule" a sorting chute/rulebook stamp RULE · "one hard problem" a boulder labelled HARD PROBLEM rolls into the FABLE lane · "putting off" a dusty sticky note with dates crossed · "quick questions" small pebbles QUICK Q's drop into the OPUS lane · "everyday coding" · "Anthropic itself" a quote card "start with Opus" · end: fbOpus at x 760 y 1060 s 0.85.

### 07 advisor · w 161–190 · 59.94–69.20 s
"Which brings us to the trick. Keep Opus as your main model and type slash advisor fable. Opus does the routine work and only calls Fable for the big decisions."
- carry: fbOpus. "trick" the key card from the hook returns (callback) and unlocks · "main model" MAIN MODEL badge clips onto Opus · "slash advisor fable" terminal types `/advisor fable` → "Advisor set to Fable" · "routine work" conveyor of small task boxes ticks through Opus · "big decisions" a big box stops, a bell rings, a cable lights to the FABLE unit (on the right, small) which answers · end: fbUnit at x 340 y 760 s 0.75, dial MED.

### 08 effort · w 191–211 · 69.20–76.12 s
"And try low effort first. On one tough exam, it matched Opus's best score for under a tenth of the cost."
- carry: fbUnit. "low effort" the dial clicks from MED to LOW (kick) · "tough exam" an exam paper HUMANITY'S LAST EXAM · "matched Opus's best" two score markers meet (= sign) · "a tenth of the cost" a price tag shrinks to 1/10 · end: anything, the shutter wipe covers the last 0.24 s.

### 09 cta · w 212–227 · 76.12–end
"Spend your Fable time before the sixteenth. Comment FABLE and I'll send you the full setup."
- the rental tag returns big with a calendar countdown on "sixteenth", then the comment sheet: FABLE typed, posted, big FABLE pill, DM "sent you the setup" from the presenter's hand. Thumbs-up + wink at the end.
