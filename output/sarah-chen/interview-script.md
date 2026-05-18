# Customer Interview Script — Sarah Chen

**Target:** Engineering Managers and Tech Leads at Series B SaaS companies (20-50 engineers) who own developer tooling budgets and feel PR review velocity is their team's bottleneck.

---

## Opening

Thanks for taking the time to chat. I'm researching how engineering teams handle code review at scale — specifically what's working, what's broken, and where time and money are going. This isn't a sales call; I'm just trying to understand your reality and what you've tried. Mind if I ask about how things actually work on your team today?

---

## Questions (ranked by signal-to-noise)

### Q1 💰 `WTP`

**"Walk me through the last tool or service you bought or renewed specifically to improve code review or PR throughput — what did it cost, who approved it, and what triggered the purchase?"**

> Surfaces concrete past spending behavior, budget authority, and the specific pain trigger that loosened the wallet. A vague answer means low urgency; a specific story with dollar amounts confirms WTP signal.

---

### Q2 💰 `WTP`

**"What's currently in your developer tooling budget line, and which of those tools have you cut or replaced in the last 12 months — and why?"**

> Reveals actual budget size, churn patterns, and decision criteria for swapping tools. Confirms whether they'd realistically swap CodeRabbit/SonarQube or stack on top.

---

### Q3 💰 `WTP`

**"Last time a bad PR shipped that caused an incident or rollback, can you walk me through what happened in review — and did anything change in your process or tooling afterward?"**

> Tests whether incidents actually drive purchasing or process change. If they invested money/tools post-incident, that's the strongest WTP signal for a precision-focused review tool.

---

### Q4 🔍 `behavior`

**"Pull up your PR dashboard right now — what's the oldest open PR, and what's actually blocking it?"**

> Forces concrete observation over narrative. Reveals whether the bottleneck is reviewer attention, context loss, CI noise, or something else entirely.

---

### Q5 🔥 `pain`

**"When was the last time someone on your team referenced an ADR or post-mortem during a code review? What happened?"**

> Directly tests the core assumption that architectural context is lost in review. If they can't remember, that confirms the gap; if it happens often, the premise is weaker than assumed.

---

### Q6 ⚔️ `alternatives`

**"Tell me about your experience with CodeRabbit, Copilot review, or SonarQube — what specifically do reviewers do with those outputs today?"**

> Reveals whether existing tools are read, ignored, or rubber-stamped. The behavior around the output matters more than the tool itself.

---

### Q7 🔥 `pain`

**"How did you arrive at the 24-hour SLA, and what happens when it's missed — both for the engineer waiting and for you as the manager?"**

> Tests whether the SLA is a real pain enforcement mechanism or theater. Consequences reveal urgency.

---

### Q8 🗺️ `context`

**"What percentage of PRs on your team are now AI-generated, and how has that changed the review workload in the last six months?"**

> Quantifies the AI-PR pain trend and whether the persona is feeling the 1.7x issue rate in practice or just in theory.

---

### Q9 🔍 `behavior`

**"What does LinearB (or whatever you use) tell you about where PRs actually get stuck — and what have you tried to fix it?"**

> Surfaces past intervention attempts and what failed. Failed fixes are a better predictor of WTP than unaddressed pain.

---

### Q10 🗺️ `context`

**"If I shadowed your most senior reviewer for an hour today, what would I see them doing during a typical PR review?"**

> Gets at the actual mechanics of review — what's automated, what's manual, where attention goes. Reveals workflow integration points and time sinks.

---

## Closing

This has been incredibly helpful. Two quick asks: who are two other engineering managers or tech leads dealing with similar PR bottlenecks that you'd recommend I talk to? And would you be open to me coming back in a few weeks to dig deeper into what I learn?