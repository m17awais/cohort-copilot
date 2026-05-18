import type { IdeaInput, PersonasOutput, KillCriteria } from "../types.js";
import { callClaude, extractJson } from "../utils/claude.js";
import { writeJson, writeText } from "../utils/output.js";
import path from "path";

const SYSTEM = `You are a startup advisor with expertise in validation frameworks and lean startup methodology.
You set objective, measurable kill criteria that prevent founders from staying too long on bad ideas.
Thresholds must be specific, time-bound, and calibrated to realistic early-stage benchmarks.
Output ONLY valid JSON when instructed.`;

export async function runKillCriteriaStep(
  input: IdeaInput,
  personas: PersonasOutput,
  outputDir: string
): Promise<KillCriteria> {
  const top = personas.topPersona;

  const prompt = `
Generate a kill-criteria document for the following startup. This document defines the objective signals that tell the founder to pivot or press on.

STARTUP IDEA:
${input.ideaParagraph}

TOP PERSONA:
- Role: ${top.role}
- Company Size: ${top.companySize}
- Pain Point: ${top.painPoint}
- WTP Signal: ${top.willingnessToPay}

Generate exactly 3 quantitative kill signals. Use these specific metrics:
1. Landing page waitlist conversion rate (visitor → sign-up)
2. Customer interview WTP responses (% of interviewees who state a specific dollar amount they'd pay)
3. Time-to-first-paid-pilot (days from first conversation to signed pilot agreement)

For each signal, define:
- A "pivot" threshold: performance at or below this means the idea in its current form is not working
- A "press on" threshold: performance at or above this means you have signal to continue investing

Calibrate thresholds to realistic early-stage benchmarks (e.g., good landing page conversion = 5-15%, not 40%).

Output JSON with exactly this structure:
{
  "reviewDate": "Recommend a specific review date cadence, e.g. '30 days after landing page launch'",
  "signals": [
    {
      "metric": "Metric name",
      "measurement": "Exactly what to measure and how to count it",
      "pivotThreshold": "At or below X means pivot — be specific with numbers",
      "pressOnThreshold": "At or above X means press on — be specific with numbers",
      "measurementMethod": "How to actually collect this data",
      "timeframe": "How long to run before evaluating"
    },
    { ...same shape },
    { ...same shape }
  ],
  "decisionFramework": "2-3 sentence guidance on how to weigh the 3 signals together when making the pivot/press-on call"
}
`;

  const raw = await callClaude(SYSTEM, prompt, 3000);
  let criteria: KillCriteria;
  try {
    criteria = extractJson<KillCriteria>(raw);
  } catch {
    throw new Error(`Failed to parse kill criteria JSON. Raw:\n${raw.slice(0, 500)}`);
  }

  if (!criteria.signals || criteria.signals.length !== 3) {
    throw new Error(`Expected 3 signals, got ${criteria.signals?.length ?? 0}`);
  }

  writeJson(path.join(outputDir, "kill-criteria.json"), criteria);
  writeText(path.join(outputDir, "kill-criteria.md"), formatKillCriteriaMarkdown(input, criteria));

  return criteria;
}

function formatKillCriteriaMarkdown(input: IdeaInput, criteria: KillCriteria): string {
  const lines = [
    `# Kill Criteria — ${input.founderName}`,
    ``,
    `> These are objective, pre-committed thresholds. If signals fall in the "pivot" zone, do not rationalize — execute a structured pivot or shut down.`,
    ``,
    `**Review cadence:** ${criteria.reviewDate}`,
    ``,
    `---`,
    ``,
  ];

  for (let i = 0; i < criteria.signals.length; i++) {
    const s = criteria.signals[i];
    lines.push(`## Signal ${i + 1}: ${s.metric}`);
    lines.push(``);
    lines.push(`**What to measure:** ${s.measurement}`);
    lines.push(``);
    lines.push(`**How to measure it:** ${s.measurementMethod}`);
    lines.push(``);
    lines.push(`**Timeframe:** ${s.timeframe}`);
    lines.push(``);

    lines.push(`| Outcome | Threshold | Interpretation |`);
    lines.push(`|---------|-----------|----------------|`);
    lines.push(`| 🔴 Pivot | ${s.pivotThreshold} | Current approach is not working |`);
    lines.push(`| 🟢 Press On | ${s.pressOnThreshold} | Signal is strong enough to continue |`);
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  lines.push(`## Decision Framework`);
  lines.push(``);
  lines.push(criteria.decisionFramework);

  return lines.join("\n");
}
