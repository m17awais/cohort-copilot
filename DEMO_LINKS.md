# Demo Links

## Deployed Landing Pages

| Founder | Product | URL | Status |
|---------|---------|-----|--------|
| Keegan Power (aquaculture) | **AquaPulse** | **https://cohort-copilot-demo-aquapulse.vercel.app** | LIVE ✓ (use for Genesis pitch) |
| Priya Nair (pharmacy) | ShelfSense | https://cohort-copilot-demo-pharmacy.vercel.app | LIVE ✓ |
| Sarah Chen (dev tools) | ContextReview | — | Not deployed |
| Marcus Rivera (CFO) | PilotCFO | — | Not deployed |

## Interactive Demo Walkthrough

| Item | URL | Status |
|------|-----|--------|
| **Demo walkthrough** | **https://cohort-copilot-demo-walkthrough.vercel.app** | LIVE ✓ — 6-slide autoplay, share this link in outreach |

## Portfolio

| Item | URL | Status |
|------|-----|--------|
| Awais portfolio | https://awais-portfolio-eta.vercel.app | LIVE ✓ |

## GitHub Repository

| Item | URL | Status |
|------|-----|--------|
| Repo | https://github.com/m17awais/cohort-copilot | **NEEDS ONE MANUAL STEP — see below** |

---

## One remaining manual step

GitHub auth was not completed (requires browser OAuth — cannot be done from tool shell).

Run these two commands from your terminal:

```powershell
# Step 1: authenticate (opens browser)
& "C:\Program Files\GitHub CLI\gh.exe" auth login

# Step 2: create repo and push all commits
& "C:\Program Files\GitHub CLI\gh.exe" repo create cohort-copilot --public --push --source "C:\Claude Projects\Cohort Copilot" --description "AI validation pipeline: idea JSON -> ICP personas + landing page + interview script + kill criteria"
```

After pushing, paste the GitHub URL above and update README.md (replace `m17awais` with your actual username if different).

---

## Vercel project inspect links

- AquaPulse: https://vercel.com/m17awais-4276s-projects/cohort-copilot-demo-aquapulse
- ShelfSense: https://vercel.com/m17awais-4276s-projects/cohort-copilot-demo-pharmacy
