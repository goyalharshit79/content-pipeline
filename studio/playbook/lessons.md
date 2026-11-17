# Lessons from this account's own reels

Read this before writing a script or a storyboard. Add to it after every posted reel. When this file and another playbook file disagree, this file wins, because it comes from this account's own numbers.

## How to add a lesson

About three days after a reel is posted, ask the user for a screenshot of its Insights (the retention chart, skip rate, average watch time, sends, saves) and save the numbers in `reels/<slug>/performance.md`:

```
posted: 2026-11-20 · measured: 2026-11-23 · length: 44 s
skip rate (left in first 3 s): 38%
average watch time: 14 s (32%)
sends: 41 · saves: 120 · likes: 310 · reach: 9,800
retention chart: 62% at 3 s · 41% at 10 s · steep drop 14–17 s · 22% at 30 s · 15% at end
```

Then map each steep drop to the line being spoken at that second (`build/word_index.txt` has every word's time; add 1 s for the opening hold) and write one line here: what was on screen and in the voice at the drop, and the rule it suggests. A lesson seen in one reel is a guess. Mark it confirmed when a second reel shows the same thing.

## Confirmed by measurement (2026-11-16, from the audio and scripts of the finished reels)

- Reels ran 63–105 s against a kit default of 35–60 s. Nothing enforced the limit. Default is now 35–50 s.
- The voice reads at 170–185 words a minute. Estimates of length use 175.
- Short standalone bridge sentences get rushed: "So let's start small." at 1.7× the normal rate, "So here's the rule." at about 2×. Join bridges to the next sentence.
- Several scene cuts sat on 0.06–0.15 s of silence in the voice (workflows reel: into "fifteen times", into the rule, into the CTA). Sections whose picture changes now open with `<pauses>`.
- `<whispers>` on Harshad was no quieter than a normal line. `<slow>` worked once (about 18% slower) and did nothing once. `<pauses>` works.
- Gnani tags stay on until the next tag. Earlier scripts left `<slow>` running for 40 words.

## Guesses to test against Insights (not yet confirmed)

- Viewers leave at "First, what is it?" style background sections placed straight after the hook (Fable guide, Pairavi).
- Viewers leave at lines that sound like an ending ("So here's my rule…", "That's how twenty dollars covers everything"), before the ask.
- Opening the list with the weakest item ("So let's start small") loses people before the strong items.
- Reels with many named people and companies (the "five categories" reel had nine) lose people in the middle.
- The series reels (Kharch parts 1–3) end on "In part two…" with no payoff inside the reel itself.

## From the user

- 2026-11-13: earlier reels were too fast to follow. Slower, simpler animation; hook → content → rehook; script approved before any build.
- 2026-11-10: every section needs a bridge; a flat read with no expression is unfinished.

- 2026-11-17: For the miniature factory series, owner rejected static box stations as too simple. Each station needs distinct artifacts tied to its actual pipeline step, an exposed working mechanism, and clearly visible material flowing through the interstation pipes. Preserve the miniature mechanical style; detail and causal action matter more than decorative machinery.

## Production observations from factory Part1 (2026-11-17)
- Repeated narration words need exact phrases or indexed occurrences. Bare fixes matched the brief before the repair beat;bare get matched the negative approval sentence before the giveaway. Validate cue order before full renders.
- Gnani alignment can emit a zero-length word even when sentence-level voice check passes. Require positive display intervals for every caption word;preserve original alignment and document any interpolated repair. Part1 posting/the interval was repaired without audio or wording changes.

- 2026-11-17 (owner): remove floating white FOLLOW THE SERIES/free-pipeline/learn-every-step promo banners from factory intro/outro. They look out of place and poorly positioned. Keep the message in narration and normal captions;retain established branding and station chrome.
