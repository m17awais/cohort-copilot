# ICP Personas — Sarah Chen

**Idea:** We're building an AI-powered code review tool that integrates directly into GitHub pull requests. Unlike existing linter...
**Target Market:** Engineering teams at Series A–C SaaS companies with 10–50 engineers

## Market Research Summary

The AI code review market is growing rapidly (projected $750M-$25B by 2030) driven by AI-generated code flooding PR queues, with CodeRabbit, Greptile, and Copilot as primary incumbents at $10-40/seat. The loudest pain points are alert fatigue from noisy linters and lack of architectural/business context, with Series A-C teams (10-50 engineers) budgeting $6K-$24K/year for dedicated review tooling. Buying committees are led by VPs of Engineering and CTOs, but evaluation is champion-driven by Engineering Managers and Staff Engineers who run hands-on POCs.

## Top Persona (Primary Target)

| Field | Value |
|-------|-------|
| **Role** | Engineering Manager / Tech Lead |
| **Company Size** | 20-50 engineers, Series B SaaS |
| **Pain Point** | My team's PR queue is the bottleneck — reviews wait 4+ days, AI-generated PRs have 1.7x more issues, and reviewers either rubber-stamp or drown in 200 lint warnings that ignore the architecture decisions we already documented. |
| **Current Workaround** | Mandates 24-hour first-review SLAs, stacks CodeRabbit or Copilot review on top of SonarQube/ESLint in CI, maintains ADRs in Notion that no one references during review, and uses LinearB to measure where PRs get stuck. |
| **WTP Signal** | Owns a $6K-$15K/year discretionary tooling line; already comfortable with CodeRabbit Pro at $24/dev/month and would swap or add at similar price if precision is demonstrably better. |
| **Rationale** | Feels the bottleneck most acutely day-to-day, has authority to launch a POC, and is the documented champion role for dev tools buys at this company size — fastest path to a paid pilot. |

## All 5 Personas

### Rank 1: Engineering Manager / Tech Lead
| Field | Value |
|-------|-------|
| **Role** | Engineering Manager / Tech Lead |
| **Company Size** | 20-50 engineers, Series B SaaS |
| **Pain Point** | My team's PR queue is the bottleneck — reviews wait 4+ days, AI-generated PRs have 1.7x more issues, and reviewers either rubber-stamp or drown in 200 lint warnings that ignore the architecture decisions we already documented. |
| **Current Workaround** | Mandates 24-hour first-review SLAs, stacks CodeRabbit or Copilot review on top of SonarQube/ESLint in CI, maintains ADRs in Notion that no one references during review, and uses LinearB to measure where PRs get stuck. |
| **WTP Signal** | Owns a $6K-$15K/year discretionary tooling line; already comfortable with CodeRabbit Pro at $24/dev/month and would swap or add at similar price if precision is demonstrably better. |
| **Rationale** | Feels the bottleneck most acutely day-to-day, has authority to launch a POC, and is the documented champion role for dev tools buys at this company size — fastest path to a paid pilot. |

### Rank 2: VP of Engineering
| Field | Value |
|-------|-------|
| **Role** | VP of Engineering |
| **Company Size** | 30-50 engineers, Series B/C SaaS |
| **Pain Point** | We're shipping more code with AI but production incidents and review cycle time are both creeping up; I need a measurable way to enforce our architecture decisions and post-mortem learnings without hiring more senior reviewers. |
| **Current Workaround** | Quarterly architecture reviews, internal post-mortem wikis, GitHub Copilot Enterprise rollout (~$23K/year for 50 devs), and engineering analytics tools like Jellyfish to surface review bottlenecks. |
| **WTP Signal** | Controls the engineering tools budget and signs $12K-$24K/year contracts; benchmarks against Copilot Enterprise and CodeRabbit and expects clear ROI (PR cycle time, incident reduction). |
| **Rationale** | Economic buyer with budget authority and direct accountability for velocity and quality metrics; slightly slower sales cycle than the EM champion but writes the check. |

### Rank 3: Staff / Principal Engineer
| Field | Value |
|-------|-------|
| **Role** | Staff / Principal Engineer |
| **Company Size** | 15-50 engineers, Series A-C SaaS |
| **Pain Point** | I'm the de facto keeper of our architecture decisions and incident learnings, and I'm spending hours every week catching the same architectural violations in PRs that contradict ADRs I wrote six months ago. |
| **Current Workaround** | Writes and maintains ADRs and post-mortems, manually reviews high-risk PRs, sets up custom lint rules and CodeRabbit/Greptile configs, and pair-programs with juniors to transfer context. |
| **WTP Signal** | No direct budget but is the technical evaluator who runs POCs and influences $10K-$20K decisions; will champion a tool that demonstrably reduces their personal review load. |
| **Rationale** | Primary technical evaluator and the persona whose knowledge the product literally ingests; critical to winning POCs even though they don't sign contracts. |

### Rank 4: Head of Platform / Developer Experience
| Field | Value |
|-------|-------|
| **Role** | Head of Platform / Developer Experience |
| **Company Size** | 25-50 engineers, Series B/C SaaS |
| **Pain Point** | Every team has bolted on their own linters, Copilot, CodeRabbit trials, and Slack PR bots — it's a fragmented mess, and none of it understands our service boundaries or past incidents across the monorepo. |
| **Current Workaround** | Owns CI/CD pipelines with SonarQube + ESLint + Bandit, manages GitHub Apps centrally, evaluates self-hosted PR-Agent for security-sensitive repos, and integrates Axolo for PR-to-Slack workflows. |
| **WTP Signal** | Holds a platform tooling budget of $15K-$30K/year for SDLC tools; price-sensitive on per-seat but values deep integration and reliability over cheapest option. |
| **Rationale** | Strong influencer at companies with 25+ engineers and often the implementer, but emerges as a dedicated role only at the upper end of the target segment, narrowing reach. |

### Rank 5: CTO / Co-founder
| Field | Value |
|-------|-------|
| **Role** | CTO / Co-founder |
| **Company Size** | 10-25 engineers, Series A SaaS |
| **Pain Point** | We're scaling fast, half our code is now AI-coauthored, and I'm watching architectural drift and verification debt accumulate — I don't have time to review every PR but I also can't afford a production incident from a logic bug that contradicts decisions we already made. |
| **Current Workaround** | Personally reviews critical PRs, relies on GitHub Copilot's built-in review, enforces pair programming, and keeps an informal ADR doc that the team is supposed to follow. |
| **WTP Signal** | Will approve $3K-$8K/year for a 10-20 engineer team if shown peer logos and a free-tier trial; highly evidence-driven and skeptical of vendor pitches. |
| **Rationale** | Decision-maker at smaller end of segment but wears too many hats to drive evaluation themselves; converts well when an EM or staff engineer brings them a vetted POC, so secondary entry point. |
