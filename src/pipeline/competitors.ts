import type { IdeaInput, PersonasOutput } from "../types.js";
import { callClaudeWithSearch, callClaude, extractJson } from "../utils/claude.js";
import { writeJson, writeText } from "../utils/output.js";
import path from "path";

export interface Competitor {
  name: string;
  url: string;
  positioning: string;
  weaknesses: string;
  priceSignal: string;
}

export interface CompetitorScan {
  competitors: [Competitor, Competitor, Competitor];
  positioningParagraph: string;
  whitespace: string;
}

const RESEARCH_SYSTEM = `You are a competitive intelligence analyst. Research real companies, not hypothetical ones.
Report factual, specific findings with URLs. Write in plain prose — no JSON, no markdown lists.`;

const SYNTHESIS_SYSTEM = `You are a startup positioning strategist.
Synthesize competitive research into structured JSON with specific, actionable insights.
Output ONLY valid JSON — no markdown, no prose, no code fences.`;

export async function runCompetitorScanStep(
  input: IdeaInput,
  _personas: PersonasOutput,
  outputDir: string
): Promise<CompetitorScan> {
  const researchPrompt = `
Search for the top 3 existing competitors or close alternatives to the following startup idea.
Find real companies with actual websites. Note their pricing, positioning, and key weaknesses.

STARTUP IDEA:
${input.ideaParagraph}

TARGET MARKET:
${input.targetMarket}

For each competitor, find:
- Company name and URL
- How they position themselves
- Known weaknesses or gaps (check reviews, forums, complaints)
- Any public pricing information

Write a plain prose research summary. No JSON.
`;

  const research = await callClaudeWithSearch(RESEARCH_SYSTEM, researchPrompt);

  const synthesisPrompt = `
Based on the following competitive research, produce a structured competitor analysis.

STARTUP IDEA: ${input.ideaParagraph}

RESEARCH:
${research}

Output JSON with exactly this structure. No markdown, no prose, just JSON:
{
  "competitors": [
    {
      "name": "Company name",
      "url": "https://...",
      "positioning": "How they position in one sentence",
      "weaknesses": "Key gap or weakness relevant to this startup",
      "priceSignal": "Known pricing or pricing signals"
    },
    { ...same },
    { ...same }
  ],
  "positioningParagraph": "2-3 sentence paragraph explaining how this startup should position against these 3 competitors. Be specific about the wedge.",
  "whitespace": "1 sentence describing the unmet need none of the 3 competitors address"
}
`;

  const raw = await callClaude(SYNTHESIS_SYSTEM, synthesisPrompt, 3000);
  let scan: CompetitorScan;
  try {
    scan = extractJson<CompetitorScan>(raw);
  } catch {
    throw new Error(`Failed to parse competitor scan JSON. Raw:\n${raw.slice(0, 500)}`);
  }

  writeJson(path.join(outputDir, "competitor-scan.json"), scan);

  const md = [
    `# Competitor Scan — ${input.founderName}`,
    ``,
    `## Positioning`,
    ``,
    scan.positioningParagraph,
    ``,
    `**Whitespace:** ${scan.whitespace}`,
    ``,
    `## The 3 Competitors`,
    ``,
    ...scan.competitors.map((c, i) => [
      `### ${i + 1}. [${c.name}](${c.url})`,
      ``,
      `| Field | |`,
      `|-------|---|`,
      `| **Positioning** | ${c.positioning} |`,
      `| **Weakness** | ${c.weaknesses} |`,
      `| **Price signal** | ${c.priceSignal} |`,
      ``,
    ].join("\n")),
  ].join("\n");

  writeText(path.join(outputDir, "competitor-scan.md"), md);

  return scan;
}
