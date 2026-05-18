import type { IdeaInput, PersonasOutput } from "../types.js";
import { callClaudeWithSearch, callClaude, extractJson } from "../utils/claude.js";
import { writeJson, writeText } from "../utils/output.js";
import path from "path";

const RESEARCH_SYSTEM = `You are a startup market research analyst specializing in B2B SaaS, marketplaces, and hardware businesses.
Research markets thoroughly and report findings as clear, factual prose.
Include: market size estimates, key incumbents, common buyer roles, typical pricing, and known pain points.
Do not output JSON — just write a structured research report.`;

const PERSONAS_SYSTEM = `You are a startup market research analyst specializing in B2B SaaS, marketplaces, and hardware businesses.
You synthesize market research into structured ICP personas.
Output ONLY a single valid JSON object — no markdown, no prose, no code fences, no citations.
Every string value must be on a single line with no embedded newlines.`;

export async function runPersonasStep(
  input: IdeaInput,
  outputDir: string
): Promise<PersonasOutput> {
  // Pass 1: web_search for market research — ask for plain prose to avoid citation artifacts in JSON
  const researchPrompt = `
Research the following startup idea and target market. Use web search to investigate.

STARTUP IDEA:
${input.ideaParagraph}

TARGET MARKET:
${input.targetMarket}

Write a structured research report covering:
1. Market size and growth rate
2. Key incumbent players and their pricing
3. The 3-5 most common buyer roles / personas in this space
4. Top pain points buyers have with current solutions
5. Typical budget / willingness-to-pay signals (what buyers spend on comparable tools)
6. Common workarounds buyers use today before buying a solution

Write in plain prose paragraphs. No JSON. No bullet lists with special characters.
`;

  const research = await callClaudeWithSearch(RESEARCH_SYSTEM, researchPrompt);

  // Pass 2: structured JSON from the research text — no web_search, no citation artifacts
  const personasPrompt = `
Based on the following market research, produce exactly 5 ICP (Ideal Customer Profile) personas for this startup.

STARTUP IDEA:
${input.ideaParagraph}

TARGET MARKET:
${input.targetMarket}

MARKET RESEARCH:
${research}

Output a single JSON object with exactly this structure. No markdown. No code fences. No prose. Just JSON:
{
  "researchSummary": "2-3 sentence summary of key market findings",
  "personas": [
    {
      "rank": 1,
      "role": "Job title / role",
      "companySize": "e.g. 10-50 employees Series A",
      "painPoint": "The specific pain this persona feels acutely in their own language",
      "currentWorkaround": "What they do today to solve this — tools processes workarounds",
      "willingnessToPay": "Specific WTP signal: price range budget line item comparable tool spend",
      "scoringRationale": "Why this persona ranked at this position"
    }
  ],
  "topPersona": { "rank": 1, "role": "...", "companySize": "...", "painPoint": "...", "currentWorkaround": "...", "willingnessToPay": "...", "scoringRationale": "..." }
}

Rules:
- Exactly 5 personas in the array
- topPersona must be a copy of rank 1
- Rank from highest to lowest likelihood to be an early paying customer
- All string values on a single line — no embedded newlines
- No trailing commas
`;

  const raw = await callClaude(PERSONAS_SYSTEM, personasPrompt, 6000);

  let personas: PersonasOutput;
  try {
    personas = extractJson<PersonasOutput>(raw);
  } catch (e) {
    throw new Error(
      `Failed to parse personas JSON: ${e instanceof Error ? e.message : e}\n\nRaw (first 800 chars):\n${raw.slice(0, 800)}`
    );
  }

  if (!Array.isArray(personas.personas) || personas.personas.length !== 5) {
    throw new Error(`Expected 5 personas, got ${personas.personas?.length ?? 0}`);
  }

  writeJson(path.join(outputDir, "personas.json"), personas);
  writeJson(path.join(outputDir, "research-raw.json"), { research });
  writeText(path.join(outputDir, "personas.md"), formatPersonasMarkdown(input, personas));

  return personas;
}

function formatPersonasMarkdown(input: IdeaInput, output: PersonasOutput): string {
  const lines: string[] = [
    `# ICP Personas — ${input.founderName}`,
    ``,
    `**Idea:** ${input.ideaParagraph.slice(0, 120)}...`,
    `**Target Market:** ${input.targetMarket}`,
    ``,
    `## Market Research Summary`,
    ``,
    output.researchSummary,
    ``,
    `## Top Persona (Primary Target)`,
    ``,
    formatPersona(output.topPersona),
    ``,
    `## All 5 Personas`,
    ``,
  ];

  for (const p of output.personas) {
    lines.push(`### Rank ${p.rank}: ${p.role}`);
    lines.push(formatPersona(p));
    lines.push(``);
  }

  return lines.join("\n");
}

function formatPersona(p: PersonasOutput["topPersona"]): string {
  return [
    `| Field | Value |`,
    `|-------|-------|`,
    `| **Role** | ${p.role} |`,
    `| **Company Size** | ${p.companySize} |`,
    `| **Pain Point** | ${p.painPoint} |`,
    `| **Current Workaround** | ${p.currentWorkaround} |`,
    `| **WTP Signal** | ${p.willingnessToPay} |`,
    `| **Rationale** | ${p.scoringRationale} |`,
  ].join("\n");
}
