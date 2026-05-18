# WEEK_ONE.md — Builder-in-Residence at Genesis: Week 1 Plan
**Context:** Genesis runs Evolve (6-week pre-incubation, deep problem validation) and Enterprise (flagship incubator). AI Garage is their newest initiative. This plan assumes I embed with the current Evolve cohort.

---

## Objective

By end of week one:
1. Every active Evolve founder has a validated status (green / yellow / red) on their problem definition
2. Two founders have run cohort-copilot and used the output in a real conversation
3. The Genesis team has seen a 30-minute internal demo with concrete founder feedback

---

## Day 1–2: Founder listening sessions (30 min each)

**Format:** 1-on-1, screen share optional, no agenda sent in advance

**Goal per session:** Map each founder's current validation status against four signals:
- Have you talked to 10+ potential customers? (Y/N)
- Do you know the specific job title of the person who would write the check? (Y/N)
- Do you have a landing page with any real traffic? (Y/N)
- Do you have a specific dollar WTP figure from at least 3 conversations? (Y/N)

**Output per session:** A simple status card (I write it, share it with the founder after):

```
Founder: [Name]
Product: [One sentence]
Problem clarity: GREEN / YELLOW / RED
ICP clarity: GREEN / YELLOW / RED
First buyer signal: none / warm / confirmed
Recommended next action: [specific, one thing]
```

**Deliverable by end of Day 2:**
- Status cards for all Evolve founders (shared with Genesis team)
- A prioritized list: which 2–3 founders are closest to a buyer signal and would benefit most from a cohort-copilot run this week

---

## Day 3–4: Ship v1.1 of cohort-copilot — used by 2 founders by EOD Friday

### What v1.1 adds (one focused extension based on Day 1–2 findings)

The most common gap I expect from listening sessions: founders have a rough idea of their customer but no specific job title, no WTP anchor, and no language for a landing page headline.

**v1.1 target:** Add a `--steps=outreach` step that generates:
- 3 LinkedIn connection message variants tailored to the top ICP persona (under 150 words each)
- 1 cold email variant with subject line A/B
- A "first 10 outreach targets" framework: where to find them, what signal to look for

This turns cohort-copilot from "here's your ICP" to "here's your ICP and here's what to say to them today."

**Implementation estimate:** 2–3 hours (new prompt, new output file, add to pipeline)

### Founder integration (Day 4 afternoon)

1. Sit with each of the 2 priority founders from Day 2 list
2. Run cohort-copilot live on their idea (use their real idea paragraph, not a fixture)
3. Walk through the output together — personas, landing page, interview script
4. Commit: "Send one message to one real person using this output today"
5. Follow up by EOD Friday: did they send it? what happened?

**Deliverable by end of Day 4:**
- v1.1 merged and deployed
- 2 founders have run the tool on their real idea
- At least 1 founder has sent a real outreach message using the output

---

## Day 5: Internal demo to Genesis team (30 min)

**Audience:** Ed Martin + program staff (Aidan + whoever manages Enterprise and AI Garage)

**Format:**
1. 5 min — Problem framing: "Here's what week one of Evolve looks like for a founder who doesn't have their ICP clear yet"
2. 10 min — Live demo: run cohort-copilot on one of the real Evolve ideas (with founder permission) — show the full pipeline end to end
3. 10 min — Founder feedback: share 2 status cards and 1 real-world outcome from the outreach step
4. 5 min — What v1.2 should do: open question to the room

**Deliverable:**
- A one-page "tool playbook" for Genesis staff: when to recommend cohort-copilot to a founder, how to interpret the output, what follow-up looks like
- A decision from Ed: pilot cohort-copilot formally as an Evolve Day 1 resource, or identify specific gaps to address first

---

## Concrete deliverables summary

| Day | Deliverable | Measurable? |
|-----|-------------|-------------|
| Day 2 EOD | Status cards for all Evolve founders | # of founders mapped |
| Day 2 EOD | Priority list: top 2–3 for tool run | List exists |
| Day 4 EOD | v1.1 shipped (outreach step) | GitHub commit merged |
| Day 4 EOD | 2 founders ran cohort-copilot on real idea | # confirmed |
| Day 4 EOD | 1 outreach message sent by a founder using tool output | Founder confirms |
| Day 5 EOD | Internal demo delivered | Delivered Y/N |
| Day 5 EOD | Tool playbook written (1 page) | Exists Y/N |
| Day 5 EOD | Ed decision: pilot formally or iterate | Decision captured |

---

## What I'm NOT doing in week one

- Building features nobody asked for
- Deploying infrastructure that requires Genesis staff to maintain
- Running group workshops before I've done individual listening sessions
- Pitching the tool before I've heard the founders' actual problems

The goal of week one is listening and one small, useful thing shipped and used by real people. Everything else comes from that.
