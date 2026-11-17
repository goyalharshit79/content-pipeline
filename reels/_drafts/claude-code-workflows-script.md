# Claude Code workflows: script draft v2 (for approval)

Mode: print (same look and Harshad voice as your last reels), slower motion. Keyword: WORKFLOW → PDF cheat sheet.
Target: about 60–65 s. A rehook lands roughly every 12–15 s.

---

[HOOK]
<excited> I run my job, my side projects and this Instagram page on Claude's twenty dollar plan. <pauses> And I almost never hit the limit.
The trick is the right workflow, because the popular one burns your week.

[CONTENT 1 · workflow one]
So let's start small. Workflow one is a single session, plan first. For one clear job, like a bug fix, ask for the plan before the code.

[REHOOK 1]
<sigh> But here's the mistake I made for months.
Claude rereads the whole chat on every message. So one long, messy chat costs more with every reply.

[CONTENT 2 · workflow two]
Which is why workflow two is separate sessions for separate work. My reels in one, my app in another, and a fresh start when a job's done.

[REHOOK 2 · strongest]
Now, the popular one. <pauses> <whispers> It can eat your whole week in one afternoon.

[CONTENT 3 · workflow three]
Workflow three is an orchestrator with worker agents. One Claude splits a big job, and the workers research in parallel.
<slow> But Anthropic says multi-agent setups use about fifteen times the tokens of a normal chat.

[CLOSE · loop pays off]
So here's my rule. Small job? One session. Separate jobs? Separate sessions. Big research? Workers, on a cheaper model.
That's how twenty dollars covers everything.

[ASK]
<excited> Comment WORKFLOW and I'll send you my cheat sheet, with the exact commands for each one.

---

Sources (for the fact check):
- Multi-agent ≈ 15× tokens vs chat: Anthropic, "How we built our multi-agent research system" (anthropic.com/engineering/multi-agent-research-system)
- Parallel sessions/subagents multiply usage; worktrees keep sessions apart: code.claude.com/docs/en/agents
- Subagents can run on a cheaper model (model field in the agent file): Claude Code subagent docs
- Pro limits = rolling 5-hour window + weekly cap, shared across claude.ai and Claude Code (no exact numbers claimed)
