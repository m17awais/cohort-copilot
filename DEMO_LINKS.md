# Demo Links

## Deployed Landing Pages

| Founder | Product | URL | Status |
|---------|---------|-----|--------|
| Priya Nair (pharmacy) | ShelfSense | **NEEDS DEPLOY** — see DECISIONS.md B2 | Manual step required |
| Keegan Power (aquaculture) | AquaPulse | **NEEDS DEPLOY** | Manual step required |
| Sarah Chen (dev tools) | ContextReview | — | Not deployed (bonus) |
| Marcus Rivera (CFO) | PilotCFO | — | Not deployed (bonus) |

## GitHub Repository

| Item | URL |
|------|-----|
| Repo | **NEEDS CREATE** — see DECISIONS.md B3 |

---

## Manual steps to complete

### Deploy Priya Nair landing page (Vercel)
```powershell
# From your terminal
npm i -g vercel
cd "C:\Claude Projects\Cohort Copilot\output\priya-nair\landing"
vercel --prod --yes --name cohort-copilot-demo-pharmacy
# Paste the URL back into this file
```

### Deploy Keegan Power landing page (Vercel)
```powershell
cd "C:\Claude Projects\Cohort Copilot\output\keegan-power\landing"
vercel --prod --yes --name cohort-copilot-demo-aquaculture
# Paste the URL back into this file
```

### Create GitHub repo
`gh` v2.92.0 is already installed (winget install ran successfully this session).
```powershell
# From your terminal (opens browser for OAuth):
gh auth login
# Then from the project root:
cd "C:\Claude Projects\Cohort Copilot"
gh repo create cohort-copilot --public --description "CLI tool: idea JSON -> ICP personas + landing page + interview script + kill criteria in 90 seconds" --push --source .
# Paste the URL back into this file
# Then update README.md: replace YOUR_GITHUB_USERNAME with your real username
```
