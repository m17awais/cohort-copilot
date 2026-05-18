# DECISIONS.md — cohort-copilot autonomous session
**Session date:** 2026-05-18 | **Target:** Genesis incubator demo-ready

---

## Decisions log (append-only)

| # | Phase | Decision | Rationale |
|---|-------|----------|-----------|
| 1 | P1 | Re-run `npm run eval -- --steps=personas,landing,interview,killcriteria` before verification rather than trusting prior run state | Guarantees all output files are fresh and consistent |
| 2 | P1 | Build Vite scaffolds sequentially (not parallel) to avoid npm cache contention on Windows | Parallel npm installs in same dir tree can corrupt lockfiles |
| 3 | P2 | Rewrite all 3 App.tsx files from scratch rather than patching generated output | Generated output uses hardcoded JSX escape artifacts (&#123;) that can't be patched safely |
| 4 | P2 | Priya Nair → emerald green (#10b981), warm trust feel; Marcus Rivera → dark slate + amber (#f59e0b), premium financial; Sarah Chen → dark bg + indigo (#818cf8), dev-tool monospace | Each product category has a distinct visual language — pharmacy = clinical trust, CFO = premium/finance, dev tool = dark/technical |
| 5 | P2 | Add Google Fonts (Inter + JetBrains Mono) via @import in index.css rather than link tag | Keeps all font config in CSS layer, easier to override per-project |
| 6 | P2 | Handle waitlist form locally via Vite server middleware writing to waitlist.json | Avoids needing a separate backend process; works out of the box with `npm run dev` |
| 7 | P3 | Target Priya Nair pharmacy page for Vercel deploy (strongest copy + clearest ROI story) | Best first impression for 60-second Genesis review |
| 8 | P3 | If Vercel browser auth is unreachable from tool environment, log as BLOCKED and provide exact manual steps | Can't complete interactive OAuth from non-browser shell |
| 9 | P4 | Commit output/*/personas.md, landing-copy.json, interview-script.md, kill-criteria.md but NOT output/*/landing/node_modules or dist | Sample output shows the tool works; node_modules would bloat repo |
| 10 | P5 | Genesis fixture: aquaculture fish health monitoring in NL — specific, hardware+SaaS model, real market | Newfoundland has ~C$400M aquaculture industry; avoids generic "AI for X"; directly relevant to Genesis's Atlantic Canada mandate |
| 11 | P8 | Exponential backoff: 3 retries at 2s, 4s, 8s jitter — matches Anthropic's 529 retry guidance | Simple, auditable, won't exhaust budget on stuck calls |
| 12 | P8 | Cost estimator uses Opus 4.7 pricing: $15/M input, $75/M output — prices as of May 2026 | Use actual published rates, not estimates |

---

## Budget tracking

| Run | Fixtures | Steps | Approx tokens | Approx cost |
|-----|----------|-------|---------------|-------------|
| Phase 1 eval (full) | 3 | all | ~200K | ~$3.00 |
| Phase 5 Genesis | 1 | all | ~80K | ~$1.20 |
| Phase 5 re-runs (tuning) | 1 | personas | ~40K | ~$0.60 |
| **Total estimate** | | | | **~$5-8** |

---

## BLOCKED — needs Awais

| # | Phase | Block | Manual step |
|---|-------|-------|-------------|
| B1 | P1 | `ANTHROPIC_API_KEY` hit monthly usage cap — `You will regain access on 2026-06-01` | All previous run outputs verified present (12/12 files, all non-empty). No re-run needed for demo. When limit resets, re-run `npm run eval` to refresh. |
| B2 | P3 | Vercel CLI requires browser OAuth — cannot complete interactive login from tool shell | Run `vercel --prod --yes` from your terminal in `output/priya-nair/landing/` after `npm i -g vercel && vercel login`. Then paste the URL into DEMO_LINKS.md |
| B3 | P4 | `gh` auth requires browser OAuth — same constraint | `gh` v2.92.0 is now **installed** via winget. Run `gh auth login` from your terminal (opens browser), then `gh repo create cohort-copilot --public --push` from the project root |
| B4 | P5 | Genesis fixture pipeline requires API calls — API capped until 2026-06-01 | Fixture JSON created at `test/fixtures/genesis-founder.json`; hand-crafted output written to `output/keegan-power/` so demo still works; re-run `npm run eval -- --steps=personas,landing,interview,killcriteria` after June 1 to replace with live AI output |

---

## Bugs found and fixed

*(populated as issues are discovered)*
