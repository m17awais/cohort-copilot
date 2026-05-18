# Kill Criteria — Sarah Chen

> These are objective, pre-committed thresholds. If signals fall in the "pivot" zone, do not rationalize — execute a structured pivot or shut down.

**Review cadence:** 30 days after landing page launch, then re-evaluate every 30 days for the first 90 days

---

## Signal 1: Landing page waitlist conversion rate

**What to measure:** Unique visitors who submit a valid work email and self-identify as engineering manager, tech lead, or staff+ engineer, divided by total unique visitors landing on the page. Filter out bot traffic and personal Gmail/Yahoo signups before computing the rate.

**How to measure it:** Plausible or PostHog for visitor analytics, Typeform or native form capture with email validation, manual tagging of role from LinkedIn enrichment (Clearbit/Apollo) for the role qualification filter

**Timeframe:** 30 days post-launch, requiring minimum 1,000 visitors from targeted channels (HN, r/ExperiencedDevs, eng leader newsletters, LinkedIn outbound) before the number is statistically meaningful

| Outcome | Threshold | Interpretation |
|---------|-----------|----------------|
| 🔴 Pivot | At or below 3% qualified conversion after 1,000+ targeted visitors — signals the value prop isn't resonating even with the right audience | Current approach is not working |
| 🟢 Press On | At or above 8% qualified conversion sustained over 1,000+ targeted visitors — strong signal that the 'prioritized 3 concerns + architecture-aware' angle differentiates from CodeRabbit/Greptile | Signal is strong enough to continue |

---

## Signal 2: Customer interview WTP responses

**What to measure:** Percentage of completed 30-min interviews with the target persona (eng managers/tech leads at 20-50 engineer Series B SaaS companies) where the interviewee, unprompted by you naming a price, states a specific dollar figure or per-seat price they would pay for the described solution

**How to measure it:** Structured interview script with a 'magic wand' WTP question ('If this existed today and worked as described, what would you expect to pay per developer?'). Log responses in Airtable/Notion with verbatim quotes, role, company size, and current tool spend. Tally only unprompted dollar answers.

**Timeframe:** Complete 20 qualified interviews within 45 days; evaluate at the 20-interview mark

| Outcome | Threshold | Interpretation |
|---------|-----------|----------------|
| 🔴 Pivot | At or below 25% of interviewees offer a specific dollar amount across 20+ interviews — indicates the pain isn't acute enough to trigger budget thinking, or your buyer isn't who you think it is | Current approach is not working |
| 🟢 Press On | At or above 50% of interviewees offer a specific dollar amount, with a median quoted price at or above $20/dev/month, across 20+ interviews — confirms WTP and parity with CodeRabbit pricing anchor | Signal is strong enough to continue |

---

## Signal 3: Time-to-first-paid-pilot

**What to measure:** Calendar days between the first substantive conversation with a qualified buyer (eng manager with budget authority at a 20-50 eng company) and a signed pilot agreement with a non-zero dollar commitment — even a discounted $500-2,000 pilot counts; free pilots do not

**How to measure it:** CRM (HubSpot free tier or Attio) with timestamped 'first conversation' and 'pilot signed' stages. Track conversation-to-pilot conversion rate alongside raw days as a secondary metric.

**Timeframe:** 60 days from starting outbound, assuming a minimum of 15 qualified buyer conversations in the funnel

| Outcome | Threshold | Interpretation |
|---------|-----------|----------------|
| 🔴 Pivot | At or above 90 days for the first paid pilot, or zero paid pilots signed after 60 days of active sales conversations with 15+ qualified buyers — sales cycle is too long for an early-stage tool in a discretionary budget line | Current approach is not working |
| 🟢 Press On | At or below 45 days from first conversation to signed paid pilot, with at least 2 paid pilots closed in the first 60 days — proves the buyer treats this as a discretionary purchase, not a procurement event | Signal is strong enough to continue |

---

## Decision Framework

Treat signal #2 (WTP) as the highest-weight indicator — if engineering leaders won't name a price unprompted, no amount of waitlist traffic or fast pilots will convert to durable revenue. Press on only when at least 2 of 3 signals hit the 'press on' threshold AND WTP is not in the pivot zone. If WTP passes but conversion and pilot velocity both fail, the problem is positioning/distribution (fixable); if WTP fails, the problem is the idea itself and you should pivot the wedge (e.g., focus narrowly on AI-PR review for AI-generated code, or on incident-postmortem-driven review specifically) rather than abandon the space.