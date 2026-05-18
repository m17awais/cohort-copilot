# WALKTHROUGH.md — 60-second pitch script

*For screen-share demos at Genesis or via Loom. Read at a relaxed pace — this fits in 60 seconds.*

---

## 0–10s: The problem

> "Genesis founders typically spend 4–6 weeks before they talk to their first paying customer.
> They build a deck, a prototype, sometimes a whole MVP — and only then discover the ICP
> was wrong, the price point was off, or the pain wasn't acute enough to buy.
> This tool compresses that discovery into 90 seconds."

---

## 10–30s: Live demo

*[Open terminal. Show the input file first.]*

> "I'll give it a realistic idea — this one's actually relevant to Genesis.
> A founder in St. John's building a fish health monitoring system for NL salmon farms."

*[Show `test/fixtures/genesis-founder.json` — 5 lines of JSON]*

> "The tool does web research, then produces five ICP personas ranked by who will pay first,
> a full landing page, a customer interview script using Mom Test principles,
> and kill criteria with specific numbers — what conversion rate means pivot, what means press on."

*[Run `npx tsx src/index.ts run test/fixtures/genesis-founder.json --steps=personas`]*
*[Show `output/keegan-power/personas.md` opening in terminal]*

> "Look at persona 1: Site Operations Manager, $3,500–5,000/month WTP,
> and the rationale — 'can authorize a pilot without board approval.'
> That's not generic advice. That's who to call first."

---

## 30–50s: The deployed landing page

*[Open browser to Vercel URL — ShelfSense or AquaPulse]*

> "And here's the landing page it generated — unique visual treatment per product category,
> waitlist form that works, FAQ built from actual market research.
> This would take a founder 2–3 days to build. It ran in 90 seconds."

*[Scroll through the page — hero, dashboard mockup, value props, FAQ]*

> "Every piece of copy is grounded in the persona — the hero headline references the exact
> 18-hour detection gap that real NL site managers talk about. That's because the tool
> did live web research before writing a single word."

---

## 50–60s: Builder-in-residence framing

> "I built this in about 8 hours with Claude Code because I wanted to answer a specific question:
> how much of the early-stage validation work that slows founders down can be automated,
> without producing generic garbage?"

> "The answer is: most of the first week. Personas, landing page, interview prep, kill criteria —
> all of it. What's left is the part that can't be automated: actually talking to the Site Ops Manager
> in Bonavista Bay."

> "As builder-in-residence at Genesis, I'd deploy this for every incoming cohort founder on day one.
> They'd walk into week two already knowing who their top persona is, what to ask them,
> and what answer means they should quit."

---

## Objection handling (if asked)

**"Isn't this just a prompt wrapper?"**
> "The two-pass architecture — web search for research, separate structured call for JSON — is the
> non-obvious part. Naive one-shot prompts produce hallucinated personas. This produces ones
> grounded in real market data. The pipeline design is the product."

**"What about the API cost?"**
> "Full run on all 4 fixtures is about $6 in API spend. Per founder, one run costs under $2.
> That's less than the coffee you'd buy before a discovery call."

**"Can it handle non-tech industries?"**
> "Priya Nair's pharmacy hardware page and Keegan's aquaculture buoys are both non-tech.
> The output for Priya is arguably stronger than for Sarah Chen's developer tool —
> the pain is more concrete and the ROI math is simpler."
