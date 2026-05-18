import fs from "fs";
import path from "path";
import type { IdeaInput, PipelineOutput, PersonasOutput } from "../types.js";
import { generateRunId, getOutputDir, writeJson } from "../utils/output.js";
import { runPersonasStep } from "./personas.js";
import { runLandingStep } from "./landing.js";
import { runInterviewStep } from "./interview.js";
import { runKillCriteriaStep } from "./killcriteria.js";
import { runCompetitorScanStep } from "./competitors.js";

function loadCachedPersonas(outputDir: string): PersonasOutput | null {
  const p = path.join(outputDir, "personas.json");
  if (!fs.existsSync(p)) return null;
  try {
    return JSON.parse(fs.readFileSync(p, "utf-8")) as PersonasOutput;
  } catch {
    return null;
  }
}

export interface PipelineOptions {
  steps: {
    personas: boolean;
    landing: boolean;
    interview: boolean;
    killcriteria: boolean;
    competitors?: boolean;
  };
  outputBase?: string;
}

export async function runPipeline(
  input: IdeaInput,
  options: PipelineOptions
): Promise<PipelineOutput> {
  const runId = generateRunId();
  const outputDir = getOutputDir(input.founderName, options.outputBase ?? "output");

  const result: PipelineOutput = {
    input,
    runId,
    errors: {},
  };

  console.log(`\nPipeline started for: ${input.founderName}`);
  console.log(`Output dir: ${outputDir}`);

  if (options.steps.personas) {
    console.log("\n[1/5] Researching market & generating ICP personas...");
    try {
      result.personas = await runPersonasStep(input, outputDir);
      console.log(`  Done. Top persona: ${result.personas.topPersona.role}`);
    } catch (err) {
      result.errors.personas = err instanceof Error ? err.message : String(err);
      console.error(`  FAILED: ${result.errors.personas}`);
    }
  } else {
    const cached = loadCachedPersonas(outputDir);
    if (cached) {
      result.personas = cached;
      console.log(`\n[1/5] Personas — loaded from cache (${cached.topPersona.role})`);
    }
  }

  if (options.steps.landing && result.personas) {
    console.log("\n[2/5] Generating landing page copy & scaffold...");
    try {
      result.landingCopy = await runLandingStep(input, result.personas, outputDir);
      console.log(`  Done. Hero: "${result.landingCopy.heroHeadline}"`);
    } catch (err) {
      result.errors.landing = err instanceof Error ? err.message : String(err);
      console.error(`  FAILED: ${result.errors.landing}`);
    }
  }

  if (options.steps.interview && result.personas) {
    console.log("\n[3/5] Generating customer interview script...");
    try {
      result.interviewScript = await runInterviewStep(input, result.personas, outputDir);
      console.log(`  Done. ${result.interviewScript.questions.length} questions generated`);
    } catch (err) {
      result.errors.interview = err instanceof Error ? err.message : String(err);
      console.error(`  FAILED: ${result.errors.interview}`);
    }
  }

  if (options.steps.killcriteria && result.personas) {
    console.log("\n[4/5] Generating kill-criteria doc...");
    try {
      result.killCriteria = await runKillCriteriaStep(input, result.personas, outputDir);
      console.log(`  Done. ${result.killCriteria.signals.length} signals defined`);
    } catch (err) {
      result.errors.killcriteria = err instanceof Error ? err.message : String(err);
      console.error(`  FAILED: ${result.errors.killcriteria}`);
    }
  }

  if (options.steps.competitors && result.personas) {
    console.log("\n[5/5] Scanning for competitors...");
    try {
      const scan = await runCompetitorScanStep(input, result.personas, outputDir);
      console.log(`  Done. ${scan.competitors.length} competitors found`);
    } catch (err) {
      result.errors.competitors = err instanceof Error ? err.message : String(err);
      console.error(`  FAILED: ${result.errors.competitors}`);
    }
  }

  result.completedAt = new Date().toISOString();
  writeJson(`${outputDir}/pipeline-output.json`, result);

  return result;
}
