import "dotenv/config";
import Anthropic, { APIError } from "@anthropic-ai/sdk";

const MODEL = "claude-opus-4-7";

// Pricing per million tokens (Opus 4.7, May 2026)
const PRICE_INPUT_PER_M = 15;
const PRICE_OUTPUT_PER_M = 75;

let _client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!_client) {
    _client = new Anthropic();
  }
  return _client;
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const isRetryable =
        err instanceof APIError &&
        (err.status === 529 || err.status === 503 || err.status === 429);

      if (!isRetryable || attempt === maxAttempts) throw err;

      const delaySec = Math.pow(2, attempt) + Math.random();
      console.warn(`  API error (${(err as APIError).status}), retry ${attempt}/${maxAttempts - 1} in ${delaySec.toFixed(1)}s...`);
      await new Promise((r) => setTimeout(r, delaySec * 1000));
    }
  }
  throw new Error("unreachable");
}

export async function callClaudeWithSearch(
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const client = getClient();

  const response = await withRetry(() =>
    client.beta.messages.create({
      model: MODEL,
      max_tokens: 8000,
      betas: ["web-search-2025-03-05"],
      system: systemPrompt,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      messages: [{ role: "user", content: userPrompt }],
    })
  );

  return response.content
    .filter((b) => b.type === "text")
    .map((b) => (b as Anthropic.TextBlock).text)
    .join("\n");
}

export async function callClaude(
  systemPrompt: string,
  userPrompt: string,
  maxTokens = 8000
): Promise<string> {
  const client = getClient();

  const response = await withRetry(() =>
    client.messages.create({
      model: MODEL,
      max_tokens: maxTokens,
      system: [
        {
          type: "text",
          text: systemPrompt,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [{ role: "user", content: userPrompt }],
    })
  );

  return response.content
    .filter((b) => b.type === "text")
    .map((b) => (b as Anthropic.TextBlock).text)
    .join("\n");
}

export function extractJson<T>(text: string): T {
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenceMatch ? fenceMatch[1].trim() : text.trim();

  const firstBrace = raw.indexOf("{");
  const firstBracket = raw.indexOf("[");
  let start = -1;
  if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
    start = firstBrace;
  } else if (firstBracket !== -1) {
    start = firstBracket;
  }

  if (start === -1) throw new Error("No JSON found in response");

  const lastBrace = raw.lastIndexOf("}");
  const lastBracket = raw.lastIndexOf("]");
  const end = Math.max(lastBrace, lastBracket);

  return JSON.parse(raw.slice(start, end + 1)) as T;
}

/** Estimate API cost before running. Rough token counts are heuristics. */
export function estimateCost(steps: {
  personas: boolean;
  landing: boolean;
  interview: boolean;
  killcriteria: boolean;
}): { inputTokens: number; outputTokens: number; estimatedUSD: number; breakdown: string[] } {
  const breakdown: string[] = [];
  let inputTokens = 0;
  let outputTokens = 0;

  if (steps.personas) {
    // Pass 1: web_search (research prose) — large I/O due to search results
    inputTokens += 2_500;
    outputTokens += 3_000;
    // Pass 2: JSON synthesis
    inputTokens += 5_000; // system + research + prompt
    outputTokens += 2_000;
    breakdown.push("personas: ~$0.35 (web search + JSON synthesis)");
  }
  if (steps.landing) {
    inputTokens += 3_000;
    outputTokens += 1_500;
    breakdown.push("landing: ~$0.15");
  }
  if (steps.interview) {
    inputTokens += 3_000;
    outputTokens += 2_000;
    breakdown.push("interview: ~$0.19");
  }
  if (steps.killcriteria) {
    inputTokens += 2_500;
    outputTokens += 1_500;
    breakdown.push("kill criteria: ~$0.15");
  }

  const estimatedUSD =
    (inputTokens / 1_000_000) * PRICE_INPUT_PER_M +
    (outputTokens / 1_000_000) * PRICE_OUTPUT_PER_M;

  return { inputTokens, outputTokens, estimatedUSD, breakdown };
}
