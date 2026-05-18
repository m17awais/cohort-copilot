# cohort-copilot

A CLI tool that takes a founder's idea and produces — in one run — ICP personas backed by live web research, a deployable landing page, a customer interview script, and kill criteria with quantitative thresholds.

Built as a demonstration of what AI-assisted founder tooling can look like when it's actually opinionated about the output.

---

## What it does

You give it this:

```json
{
  "ideaParagraph": "We're building a real-time fish health monitoring platform...",
  "founderName": "Keegan Power",
  "targetMarket": "Atlantic salmon aquaculture operators in NL and NS"
}
```

It produces this in ~90 seconds of AI time:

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

## The 5-step pipeline

```
Input JSON
    │
    ▼
[1] PERSONAS ── web_search (claude-opus-4-7)
    │           Researches market, produces 5 ranked ICPs
    │           with role, pain, workaround, WTP signal
    ▼
[2] LANDING COPY ── callClaude
    │           Hero headline, 3 value props, 4-question FAQ,
    │           CTA copy — tailored to top-ranked persona
    ▼
[3] VITE SCAFFOLD ── file generation
    │           React + Tailwind landing page, waitlist form
    │           that writes signups to waitlist.json locally
    ▼
[4] INTERVIEW SCRIPT ── callClaude (Mom Test)
    │           10 questions ranked by signal-to-noise,
    │           3 opening WTP questions, rationale for each
    ▼
[5] KILL CRITERIA ── callClaude
                3 quantitative signals (landing CVR,
                interview WTP %, time-to-pilot) with
                explicit pivot vs press-on thresholds
```

---

## Sample output — Keegan Power (Atlantic aquaculture)

### Top ICP persona

| Field | Value |
|-------|-------|
| **Role** | Site Operations Manager at a 4–10 cage NL salmon farm |
| **Company Size** | Medium independent operator, 1,200–2,500 tonne annual capacity |
| **Pain Point** | I have no early warning on mortality events — by the time divers see dead fish at the bottom of a cage, we have already lost 12–18 hours of response window and the event costs us $200K or more. |
| **Current Workaround** | Twice-daily manual diver inspections, standalone DO/temp probes with no alerting, spreadsheet incident logs shared via email |
| **WTP Signal** | $3,500–$5,000/month per site — $4,200/site/month is less than 3% of one prevented loss |

### Landing page hero
> **"See a Mortality Event Coming 18 Hours Early"**
> Buoy-mounted sensors track DO, temperature, pH, and sea lice density across your cage clusters every 90 seconds — alerting your team before a $200K loss becomes irreversible.

### Kill criteria (Signal 3)
| | |
|---|---|
| **Metric** | Time-to-first-paid-pilot |
| **🔴 Pivot** | No signed paid pilot within 90 days despite 20+ conversations |
| **🟢 Press on** | 1 signed pilot within 75 days + 2 in active negotiation |

---

## Setup

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/cohort-copilot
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

# Against all 3 built-in fixtures (SaaS, marketplace, hardware)
npm run eval

# Run a single step only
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
cd output/priya-nair/landing
vercel --prod --yes --name cohort-copilot-demo
```

---

## Fixtures included

| File | Founder | Idea type |
|------|---------|-----------|
| `test/fixtures/saas-idea.json` | Sarah Chen | AI code review tool |
| `test/fixtures/marketplace-idea.json` | Marcus Rivera | Fractional CFO marketplace |
| `test/fixtures/hardware-idea.json` | Priya Nair | Smart pharmacy shelf system |
| `test/fixtures/genesis-founder.json` | Keegan Power | Aquaculture fish health monitoring |

---

## Tech stack

- **Runtime:** Node.js 20+ / TypeScript / tsx
- **AI:** Anthropic SDK — `claude-opus-4-7` with `web_search_20250305`
- **Landing pages:** Vite 5 + React 18 + Tailwind CSS 3
- **CLI:** Commander.js

---

## Live demo

→ [ShelfSense — Priya Nair pharmacy landing page](PASTE_VERCEL_URL_HERE)

---

Built in [X] hours with [Claude Code](https://claude.ai/code) by Awais
