# cohort-copilot

AI validation pipeline for early-stage founders. Idea → personas → live landing page → interview script → quantitative kill criteria.

Built as a demonstration of what AI-assisted founder tooling can look like when it's actually opinionated about the output.

---

## Live demos

| Demo | URL |
|------|-----|
| AquaPulse — NL aquaculture fish health monitoring | **[cohort-copilot-demo-aquapulse.vercel.app](https://cohort-copilot-demo-aquapulse.vercel.app)** |
| ShelfSense — smart pharmacy shelf system | [cohort-copilot-demo-pharmacy.vercel.app](https://cohort-copilot-demo-pharmacy.vercel.app) |

---

## Pipeline

```
idea.json
    │
    ▼
┌─────────────────────────────────────────────────────┐
│  [1] PERSONAS                                       │
│      claude-opus-4-7 + web_search                   │
│      → 5 ranked ICPs, pain points, WTP signals      │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│  [2] LANDING COPY                                   │
│      callClaude (two-pass JSON synthesis)           │
│      → hero, value props, FAQ, CTA copy             │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│  [3] VITE SCAFFOLD                                  │
│      file generation                                │
│      → React + Tailwind SPA, waitlist form          │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│  [4] INTERVIEW SCRIPT                               │
│      callClaude (Mom Test framework)                │
│      → 10 questions ranked by signal-to-noise       │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│  [5] KILL CRITERIA                                  │
│      callClaude                                     │
│      → 3 quantitative pivot/press-on thresholds     │
└─────────────────────────────────────────────────────┘
```

---

## Headline example — Keegan Power (Atlantic aquaculture, NL)

**Input:**
```json
{
  "ideaParagraph": "We're building a real-time fish health monitoring platform for Atlantic salmon aquaculture operations in Newfoundland and Labrador...",
  "founderName": "Keegan Power",
  "targetMarket": "Atlantic salmon aquaculture operators in NL and NS"
}
```

**Top persona output:**

| Field | Value |
|-------|-------|
| **Role** | Site Operations Manager at a 4–10 cage NL salmon farm |
| **Pain Point** | No early warning on mortality events — 12–18 hour response gap costs $200K+ per event |
| **Workaround** | Twice-daily diver checks, standalone DO probes with no alerting, spreadsheet logs |
| **WTP** | $3,500–$5,000/month per site |

**Landing page hero:**
> "See a Mortality Event Coming 18 Hours Early"
> Buoy-mounted sensors track DO, temperature, pH, and sea lice density across your cage clusters every 90 seconds — alerting your team before a $200K loss becomes irreversible.

**Kill criteria (Signal 3 — time-to-pilot):**

| Signal | Pivot | Press On |
|--------|-------|---------|
| Time-to-first-paid-pilot | No signed pilot in 90 days despite 20+ conversations | 1 signed pilot within 75 days + 2 in active negotiation |

**[See live landing page →](https://cohort-copilot-demo-aquapulse.vercel.app)**

---

## What it produces

```
output/keegan-power/
├── personas.md              ← 5 ranked ICP personas with WTP signals
├── landing-copy.json        ← Hero, value props, FAQ, CTAs
├── landing/                 ← Deployable Vite + React + Tailwind app
│   ├── src/App.tsx          ← Persona-tailored landing page
│   └── src/WaitlistForm.tsx ← Waitlist form (writes to waitlist.json locally)
├── interview-script.md      ← 10 questions ranked by signal-to-noise
└── kill-criteria.md         ← 3 quantitative pivot/press-on thresholds
```

---

## Setup

```bash
git clone https://github.com/m17awais/cohort-copilot
cd cohort-copilot
npm install

# Add your Anthropic API key
cp .env.example .env
# Edit .env: ANTHROPIC_API_KEY=sk-ant-...
```

### Run the full pipeline

```bash
# Against your own idea file
npx tsx src/index.ts run your-idea.json

# Or use the interactive CLI
npx tsx src/index.ts init
# Prompts for idea, founder name, target market → writes idea.json

# Against all 4 built-in fixtures
npm run eval

# Run specific steps only
npm run eval -- --steps=personas
npm run eval -- --steps=landing
npm run eval -- --steps=interview,killcriteria
```

### Run a generated landing page locally

```bash
cd output/keegan-power/landing
npm install
npm run dev
# Waitlist form submissions write to waitlist.json
```

### Deploy to Vercel

```bash
npm i -g vercel
cd output/keegan-power/landing
vercel --prod --yes
```

---

## Fixtures included

| File | Founder | Idea type |
|------|---------|-----------|
| `test/fixtures/genesis-founder.json` | Keegan Power | Aquaculture fish health monitoring (NL) |
| `test/fixtures/hardware-idea.json` | Priya Nair | Smart pharmacy shelf system |
| `test/fixtures/saas-idea.json` | Sarah Chen | AI code review tool |
| `test/fixtures/marketplace-idea.json` | Marcus Rivera | Fractional CFO marketplace |

---

## Architecture

- **Model:** `claude-opus-4-7` — most capable for market research synthesis
- **Tools:** `web_search_20250305` on the personas step — pulls live market data, not static knowledge
- **Two-pass JSON synthesis:** First pass extracts raw research; second pass synthesizes into structured output with consistent schema
- **Retry logic:** Exponential backoff (2s, 4s, 8s) matching Anthropic's 529 guidance
- **Cost per run:** ~$1.20–$3.00 depending on research depth (personas step is the expensive one)

---

## Tech stack

- **Runtime:** Node.js 20+ / TypeScript / tsx
- **AI:** Anthropic SDK — `claude-opus-4-7` with `web_search_20250305`
- **Landing pages:** Vite 5 + React 18 + Tailwind CSS 3
- **CLI:** Commander.js

---

## Built by Awais

I'm a content creator and builder who ships with Claude Code.

Recent work:
- **cohort-copilot** — this tool, built in two sessions as a demo for Genesis founders
- **Orbit Wars** — Kaggle competition agent built with Claude Code
- **Roblox games** — scripted and deployed using AI-assisted development

I build things that are immediately useful to real people, and I document the process.

→ [LinkedIn](https://linkedin.com/in/awais-m) · [GitHub](https://github.com/m17awais)

---

## License

MIT
