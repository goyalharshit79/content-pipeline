# Writing the script

Every script goes through the same four steps, whoever or whatever writes it:

1. **Research** the idea and save the sources (`KIT.md` section B).
2. **Write `script.md`**, the labelled draft described below.
3. **Run `python tools/script_check.py <project>`** from the workspace root and fix every ✗.
4. **Show the user and stop.** Nothing is voiced or built until they say yes (`KIT.md` section C).

A script the user pastes is used word for word (fix obvious typos only). It still goes through steps 3 and 4: report what the check finds and let them decide.

Before writing, read `playbook/lessons.md`: what this account's own retention numbers have taught so far.

## Why the structure is strict

Instagram ranks Reels mainly on watch time, sends per reach and likes per reach, and Insights shows a skip rate (left in the first 3 seconds) and a retention chart for each reel. So two things decide a script: does the first line survive 3 seconds, and does every later stretch give a reason to stay.

Be honest about the evidence. The platform signals above are Instagram's own statements. The exact numbers people quote for hooks and rehooks ("a pattern interrupt every 4 seconds", "40% hold rate") have no data behind them that we could find. The rules below are working practice, enforced so that every script is built the same way and the account's own retention chart can show which rules matter. When `lessons.md` and this file disagree, `lessons.md` wins.

## Size

| Reel | Words | Seconds | Beats |
|---|---|---|---|
| Default | 100–145 | 35–50 | 2–3 |
| Short (when asked) | 45–80 | 15–28 | 1 |
| Long (only when the user asks for it) | up to 175 | up to 60 | 3 |

Harshad at native speed reads 170–185 words a minute, measured on three finished reels. The check uses 175. Earlier reels ran 63–105 seconds with five to seven points each; that is the first thing to stop doing. One reel carries one promise. A second idea is a second reel.

## The skeleton

`script.md` uses these labels. The check enforces the order, the sizes and the timing.

```
[HOOK]     1–2 sentences, 30 words at most, sentence one 13 words at most.
           Says who it is for and what they get or lose. Names the payoff the PEAK will deliver.
[BEAT]     One idea, 45 words at most. The first BEAT starts by second 8 and is real value, not background.
[REHOOK]   1–2 sentences, 22 words at most. Reopens the question before attention drops.
[BEAT]     ...
[REHOOK]   ...
[PEAK]     The payoff the hook promised, saved for here. Exactly one. Directly before the ask.
[ASK]      "Comment KEYWORD and I'll send you …", 18 words at most. The last words of the reel.
```

Rules the check enforces:

- **Never more than 14 seconds without a HOOK, REHOOK or PEAK.** A 45-second reel has two rehooks.
- **1–3 BEATs.** Put the second-strongest point first and the strongest at the PEAK. The weakest goes in the middle or gets cut. Never open with the easy one ("So let's start small" told viewers the first workflow was skippable).
- **Nothing between PEAK and ASK.** No recap, no "so here's my rule", no "that's how". A line that sounds like an ending is where viewers leave, and the ask then plays to nobody. If a summary is worth having, it is the thing the comment sends.
- **Value before background.** "First, what is it?" as the second section sent the definition ahead of the reason to care. Give the result, then one clause of context inside the beat that needs it.

### The open question

At every moment the viewer should be holding a question they want answered. Write the questions down in the retention map (below). A stretch with no open question is where the chart will dip.

- The HOOK opens the big question, and only the PEAK answers it.
- Each BEAT answers a small question and each REHOOK opens the next one before the viewer notices the last one closed.
- Join ideas with "but" and "so", not "and" or "next". If two sections could swap places without rewriting them, they are a list, and a list gives no reason to stay for item three.

## Hooks

The hook is three things landing together in the first 3 seconds: the spoken line, the on-screen words, and a picture that already shows the payoff or the conflict (the release also opens on a one-second silent hold of that frame, so it has to stand without sound).

Write five hooks and keep the best. Each must pass all three:

- **Specific:** a number, a name or a concrete loss. "Claude's twenty dollar plan" beats "AI tools".
- **About the viewer or about you:** "you", "your", "I", "my". Not "people" or "developers".
- **Incomplete:** it promises something it does not yet give.

| Shape | Example |
|---|---|
| Result first | "I run my whole week on Claude's twenty dollar plan." |
| Costly mistake | "One habit is quietly doubling your Claude bill." |
| Myth flip | "The most popular Claude workflow is the most expensive one." |
| Deadline or change | "Fable is in your plan only until the sixteenth." |
| Named contrast | "Opus scored twenty-one. Fable scored forty-one. Same task." |

Banned (the check rejects these): greetings, "in this video", "let's dive in", "have you ever", "POV:", "hot take:", "quick tip:", any opener on "So", "And" or "Now", and asking viewers to "stick around".

## Rehooks

A rehook is one or two sentences that reopen the loop. It is not a transition phrase and not new information.

| Pattern | Example |
|---|---|
| The catch | "But that only works until your chat gets long." |
| The mistake | "But here's the mistake I made for months, and it doubles your bill." |
| Raise the stakes | "And the next one can eat your whole week in one afternoon." |
| Narrow the promise | "Two of these are free. The third is the one everybody pays for." |
| The question they are now asking | "So why does the popular one cost fifteen times more?" |

Each rehook points forward at something not yet said. Reread it alone: if it could be deleted without the next section losing anything, it is filler.

## Flow between sections

Every section's first sentence ties back to the last thing said. This has been required since the "For websites… For budget…" reel and still is.

- **Bridge shapes:** question hand-off ("So where does it shine?"), contrast turn ("But speed is the easy part"), consequence ("Which gives you a simple rule"), callback (pick up a word from the previous line).
- **No bare labels:** never open a section on "For websites,", "Tip two:", "Weaknesses:".
- **Bridges are not their own sentence.** Measured on the finished reels, the voice reads short standalone bridge lines far too fast: "So let's start small." came out at 1.7 times the normal rate, "So here's the rule." at about twice. Join the bridge to what follows with a comma or a colon ("So here's my rule: small job, one session").
- **Leave air at every section change.** Start a new section with `<pauses>` whenever the picture also changes there. Several earlier scene cuts landed on 0.06–0.15 seconds of silence, which is why they felt sudden.
- **Visual cuts follow the bridges** (`playbook/staging.md`, "Getting from one idea to the next").

## How it should sound

- A friend explaining something over coffee: contractions, full sentences.
- One idea per sentence, 8–18 words.
- Concrete beats clever: "you paste the same error four times" beats "debugging is painful".
- Numbers as words ("forty-one percent"), so captions match the voice. One number per sentence; three stats in a row is a spreadsheet.
- At most two proper names per reel beyond the product the reel is about. The "five categories" reel named nine people and companies in 100 seconds.
- No slogan fragments ("One app. One click. Done."), no "game-changer", "seamless", "leverage", "revolutionize".

## Voice tags (Gnani Timbre v3.0)

How tags really behave, from Gnani's documentation (https://docs.gnani.ai/api/TTS/tts-audio-tags.md, checked 2026-11-16) and from measuring our own takes:

- **A tag stays on until the next tag or the end of the text.** There is no closing tag and no "back to normal" tag. A `<whispers>` or `<slow>` with nothing after it colours every line that follows. The whole script is one request, so nothing resets it.
- **Effects are uneven on Harshad.** `<slow>` slowed its sentence by about 18% in one reel and not at all in another. `<whispers>` came out no quieter than a normal line. `<pauses>` is the only tag that reliably does what it says.
- Unknown or misspelled tags are dropped silently. Tags are billed as characters and never reach the captions.

So the rules are narrow, and the check enforces them:

| Tag | Where it may go | What it is for |
|---|---|---|
| `<pauses>` | start of a section whose picture changes; before the PEAK line | air, and to end whatever tag came before |
| `<excited>` | first word of HOOK, PEAK or ASK | energy on the promise and the payoff |
| `<slow>` | the one sentence that carries the number or the verdict | weight |
| `<sigh>` | before a downside or an admitted mistake (BEAT or REHOOK) | a human beat |
| `<whispers>` | a REHOOK that is a secret or an aside | use rarely; it often does nothing |
| `<laugh>` `<giggle>` `<shouting>` `<exhales>` `<coughs>` `<yawns>` `<sniffles>` `<clears throat>` | nowhere, unless the user asks by name | |

- **Close every delivery tag.** Within 30 words of `<excited>`, `<slow>` or `<whispers>`, another tag must appear. Usually that is the `<pauses>` opening the next section.
- **One tag at a time.** Never two tags side by side (`<pauses> <whispers>`).
- **Six tags a reel at most**, and no delivery tag more than twice.
- **Punctuation first.** A comma, a colon, a question mark or a shorter sentence changes the read more predictably than a tag. Reach for a tag only where punctuation cannot do it.
- **Match the tone to the meaning.** Plan one tone per section before placing any tag: neutral, energetic, weighty or wry. `<excited>` on a caveat, or a sigh before good news, is the wrong-expression problem. If the section's tone is neutral, it gets no tag.
- **Then measure.** After voicing, `python tools/voice_check.py <project>` reports rate, level and silence for every sentence and says which tags did nothing. Drop tags that did nothing; fix lines that were rushed.

## Facts

State only what a source or the user supports. Every claim with a number, a date, a price or a named product goes in `## Sources` with its URL and the date checked. When unsure, stay qualitative ("a lot faster", not "73% faster"). A script with no outside claims says `none: no external claims`.

## The file

```
keyword: WORKFLOW
promise: the one sentence the viewer should be able to repeat afterwards

[HOOK]
<excited> I run my whole week on Claude's twenty dollar plan. <pauses> The popular workflow would burn it in one afternoon.

[BEAT]
Start with the cheap habit: one clear job, one session, and ask for the plan before the code.

[REHOOK]
<pauses> But here's the mistake I made for months, and it quietly doubles your bill.

[BEAT]
Claude rereads the whole chat on every message, so a long messy chat costs more with each reply. Separate work gets separate sessions.

[PEAK]
<pauses> Now the popular one: an orchestrator with worker agents. <slow> Anthropic says it uses about fifteen times the tokens of a normal chat. <pauses> Save it for big research, on a cheaper model.

[ASK]
Comment WORKFLOW and I'll send you the exact commands.

## Retention map
| At | Section | Question in the viewer's head | Picture |
|---|---|---|---|
| 0 s | HOOK | which workflow burns the plan? | the $20 pass, bar near empty |
| 8 s | BEAT | what do you do instead? | one session window, plan ticks |
| 14 s | REHOOK | what mistake? | the chat scroll grows |
| ... | | | |

## Sources
- Multi-agent ≈ 15× tokens: anthropic.com/engineering/multi-agent-research-system (checked 2026-11-16)
```

Lines under `##` headings and the `keyword:` / `promise:` lines are notes for the reader; only the labelled sections are spoken. `script_check.py --approve` writes the spoken text to `script.txt`.

## What the user sees for approval

Send, in the chat, in this order:

1. The promise in one sentence, the length ("120 words, about 44 s") and the keyword.
2. The script with its labels.
3. Two alternative hooks, so they can swap.
4. The sources.
5. Anything the check still warns about, and what you chose to leave.

Then stop and wait.

## Final check

- [ ] `script_check.py` passes with no ✗.
- [ ] The hook's first sentence works as on-screen text on its own.
- [ ] The first BEAT gives something usable, not background.
- [ ] Every REHOOK points forward; none could be deleted unnoticed.
- [ ] The PEAK pays off the hook in the hook's own words, and the ASK follows it directly.
- [ ] Every section opens on a bridge joined to its sentence, and sections whose picture changes open on `<pauses>`.
- [ ] Each section has one planned tone; every delivery tag is closed.
- [ ] Every sentence can be drawn as one clear picture.
- [ ] Read aloud, it sounds like a person.
