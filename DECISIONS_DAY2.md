# DECISIONS_DAY2.md — cohort-copilot autonomous session
**Session date:** 2026-05-18 | **Target:** Deploy, GitHub, demo page, Genesis research, outreach, portfolio

---

## Decisions log (append-only)

| # | Phase | Decision | Rationale |
|---|-------|----------|-----------|
| 1 | Setup | Read DECISIONS.md + README.md before any action | Ensures no duplicate work; previous session left 4 blocked items (Vercel deploy, gh auth) now unblocked per brief |
| 2 | P1 | Deploy priya-nair first, then keegan-power | Priya has existing vercel.json; confirmed dist/ exists for both |
| 3 | P1 | Use `vercel deploy --prod` fallback if `vercel --prod --yes` fails | Brief instruction: don't retry more than once per site |
| 4 | P2 | Use `gh repo create cohort-copilot --public --push --source .` first, fallback to `awais-m/cohort-copilot` | Brief order: try short name first |
| 5 | P2 | Add .gitignore entries for node_modules, dist before pushing | Previous session noted these should not be in repo |
| 6 | P3 | Demo page reads from hardcoded strings extracted from actual output files | No server needed; standalone HTML requirement |
| 7 | P3 | Typewriter effect via vanilla JS intervals, no external deps beyond Tailwind CDN | Brief says no build step needed |
| 8 | P4 | Use web_search for Genesis research; target genesiscentre.ca + LinkedIn | Most current data for staff/portfolio |
| 9 | P5 | Rank contacts by decision-making proximity to builder-in-residence hiring | CEO > program director > mentor/advisor |
| 10 | P7 | Deploy portfolio as awais-portfolio on Vercel | Brief explicit on name |
| 11 | P8 | CLI init command uses readline prompts, writes to idea.json in cwd | Simplest implementation; no extra deps |

---

## API spend tracking

| Phase | Activity | Estimated tokens | Estimated cost |
|-------|----------|-----------------|----------------|
| P4 | Genesis web research (web_search calls) | ~20K | ~$0.30 |
| P5 | Outreach drafting | ~10K | ~$0.15 |
| P6 | Week One plan | ~5K | ~$0.08 |
| Total this session | | ~35K | ~$0.53 |

*Session budget cap: $15. Day 1 estimated spend: $5–8. Combined total well within budget.*

---

## Phase execution log

| Phase | Status | Notes |
|-------|--------|-------|
| P1 — Deploy landing pages | COMPLETE | ShelfSense: cohort-copilot-demo-pharmacy.vercel.app · AquaPulse: cohort-copilot-demo-aquapulse.vercel.app |
| P2 — GitHub + README | PARTIAL | README updated, LICENSE added, committed locally. GitHub push BLOCKED — see B1 |
| P3 — Demo HTML | COMPLETE | cohort-copilot-demo-walkthrough.vercel.app — 6-slide interactive walkthrough, deployed |
| P4 — Genesis research | COMPLETE | GENESIS_RESEARCH.md — Ed Martin CEO, AI Garage, Evolve program, portfolio companies, ocean tech |
| P5 — Outreach package | COMPLETE | OUTREACH_PACKAGE.md — 3 contacts ranked, LinkedIn + email + follow-up + send sequence |
| P6 — Week One plan | COMPLETE | WEEK_ONE.md — day-by-day operational plan with measurable deliverables and v1.1 spec |
| P7 — Portfolio page | COMPLETE | awais-portfolio-eta.vercel.app (name collision on Vercel — aliased as -eta) |
| P8 — Stretch polish | COMPLETE | init CLI command added to src/index.ts; GitHub links fixed in both landing footers; both redeployed |

---

## BLOCKED (append as discovered)

| # | Phase | Error | Manual step |
|---|-------|-------|-------------|
| B1 | P2 | `gh auth status` returns "You are not logged into any GitHub hosts" — `gh auth login` was not completed despite user saying they'd do it. git remote `https://github.com/m17awais/cohort-copilot.git` was added but repo doesn't exist yet. | Run these two commands from any terminal: `& "C:\Program Files\GitHub CLI\gh.exe" auth login` (browser OAuth), then `& "C:\Program Files\GitHub CLI\gh.exe" repo create cohort-copilot --public --push --source "C:\Claude Projects\Cohort Copilot" --description "AI validation pipeline: idea JSON -> ICP personas + landing page + interview script + kill criteria"` |

---

## Bugs found and fixed

| # | File | Bug | Fix |
|---|------|-----|-----|
| 1 | output/keegan-power/landing/src/App.tsx | Footer had `YOUR_GITHUB_USERNAME` placeholder | Updated to `m17awais/cohort-copilot`, rebuilt, redeployed |
| 2 | output/priya-nair/landing/src/App.tsx | Same `YOUR_GITHUB_USERNAME` placeholder | Same fix applied, rebuilt, redeployed |
| 3 | output/keegan-power/landing/ | No vercel.json — would prompt interactively on Vercel deploy | Created vercel.json with buildCommand, outputDirectory, framework |
| 4 | OUTREACH_PACKAGE.md | Follow-up for Ed Martin referenced `awais-portfolio.vercel.app` (wrong — name collision gave `-eta` suffix) | Fixed to `awais-portfolio-eta.vercel.app` |
| 5 | demo/index.html → AquaPulse | Footer URL used `YOUR_GITHUB_USERNAME` placeholder in deployed version | Fixed to `m17awais/cohort-copilot`, rebuilt, redeployed (Day 2 session fix) |
