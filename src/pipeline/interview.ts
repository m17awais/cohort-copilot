import type { IdeaInput, PersonasOutput, InterviewScript } from "../types.js";
import { callClaude, extractJson } from "../utils/claude.js";
import { writeJson, writeText } from "../utils/output.js";
import path from "path";

const SYSTEM = `You are a customer development expert trained in the Mom Test methodology.
You design interview scripts that uncover truth — not validation.
Questions must reveal real behavior, past spending, and current pain — never pitch or seek approval.
Output ONLY valid JSON when instructed.`;

export async function runInterviewStep(
  input: IdeaInput,
  personas: PersonasOutput,
  outputDir: string
): Promise<InterviewScript> {
  const top = personas.topPersona;

  const prompt = `
Design a customer discovery interview script for the following startup targeting its top persona.

STARTUP IDEA:
${input.ideaParagraph}

TOP PERSONA:
- Role: ${top.role}
- Company Size: ${top.companySize}
- Pain Point: ${top.painPoint}
- Current Workaround: ${top.currentWorkaround}
- WTP Signal: ${top.willingnessToPay}

Rules:
- Apply Mom Test principles: ask about past behavior, not future intent
- Never mention your product or ask if they'd use/buy it
- Rank questions 1-10 by signal-to-noise ratio (1 = highest signal)
- Include mix of signal types: WTP, pain, behavior, alternatives, context
- Questions 1-3 must be the highest-signal WTP indicators

Output JSON with exactly this structure:
{
  "targetPersona": "1-sentence description of who this script targets",
  "intro": "3-4 sentence interviewer opening that builds rapport and sets context",
  "questions": [
    {
      "rank": 1,
      "question": "The exact question to ask",
      "rationale": "Why this question, what signal it reveals, what answer would be meaningful",
      "signalType": "WTP" | "pain" | "behavior" | "alternatives" | "context"
    }
  ],
  "closingPrompt": "Closing question to ask for referrals and next steps"
}

Generate exactly 10 questions.
`;

  const raw = await callClaude(SYSTEM, prompt, 4000);
  let script: InterviewScript;
  try {
    script = extractJson<InterviewScript>(raw);
  } catch {
    throw new Error(`Failed to parse interview script JSON. Raw:\n${raw.slice(0, 500)}`);
  }

  if (script.questions.length !== 10) {
    throw new Error(`Expected 10 questions, got ${script.questions.length}`);
  }

  writeJson(path.join(outputDir, "interview-script.json"), script);
  writeText(path.join(outputDir, "interview-script.md"), formatInterviewMarkdown(input, script));

  return script;
}

function formatInterviewMarkdown(input: IdeaInput, script: InterviewScript): string {
  const lines = [
    `# Customer Interview Script — ${input.founderName}`,
    ``,
    `**Target:** ${script.targetPersona}`,
    ``,
    `---`,
    ``,
    `## Opening`,
    ``,
    script.intro,
    ``,
    `---`,
    ``,
    `## Questions (ranked by signal-to-noise)`,
    ``,
  ];

  for (const q of script.questions) {
    const badge = {
      WTP: "💰",
      pain: "🔥",
      behavior: "🔍",
      alternatives: "⚔️",
      context: "🗺️",
    }[q.signalType] ?? "❓";

    lines.push(`### Q${q.rank} ${badge} \`${q.signalType}\``);
    lines.push(``);
    lines.push(`**"${q.question}"**`);
    lines.push(``);
    lines.push(`> ${q.rationale}`);
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  lines.push(`## Closing`);
  lines.push(``);
  lines.push(script.closingPrompt);

  return lines.join("\n");
}
