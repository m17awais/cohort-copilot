import path from "path";
import { fileURLToPath } from "url";
import { runPipeline, type PipelineOptions } from "../src/pipeline/index.js";
import { readJson, writeJson, ensureDir, generateRunId } from "../src/utils/output.js";
import type { IdeaInput, PipelineOutput } from "../src/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const FIXTURES = [
  path.join(__dirname, "fixtures", "saas-idea.json"),
  path.join(__dirname, "fixtures", "marketplace-idea.json"),
  path.join(__dirname, "fixtures", "hardware-idea.json"),
];

interface EvalResult {
  fixture: string;
  runId: string;
  success: boolean;
  durationMs: number;
  errors: Record<string, string>;
  outputPath: string;
}

async function runFixture(
  fixturePath: string,
  runId: string,
  options: PipelineOptions
): Promise<EvalResult> {
  const fixtureName = path.basename(fixturePath, ".json");
  const start = Date.now();

  console.log(`\n${"=".repeat(60)}`);
  console.log(`  FIXTURE: ${fixtureName}`);
  console.log(`${"=".repeat(60)}`);

  let output: PipelineOutput | null = null;

  try {
    const input = readJson<IdeaInput>(fixturePath);
    output = await runPipeline(input, options);
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    console.error(`  FAILED: ${errMsg}`);
    return {
      fixture: fixtureName,
      runId,
      success: false,
      durationMs: Date.now() - start,
      errors: { pipeline: errMsg },
      outputPath: "",
    };
  }

  const durationMs = Date.now() - start;
  const hasErrors = Object.keys(output.errors).length > 0;

  console.log(`\n  Duration: ${(durationMs / 1000).toFixed(1)}s`);
  if (hasErrors) {
    console.log(`  Errors: ${JSON.stringify(output.errors, null, 2)}`);
  } else {
    console.log(`  Status: all steps completed`);
  }

  const resultDir = path.join(process.cwd(), "test", "results", runId);
  const resultPath = path.join(resultDir, `${fixtureName}.json`);
  writeJson(resultPath, output);
  console.log(`  Results written to: ${resultPath}`);

  return {
    fixture: fixtureName,
    runId,
    success: !hasErrors,
    durationMs,
    errors: output.errors,
    outputPath: resultPath,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const stepsArg = args.find((a) => a.startsWith("--steps="));
  const requestedSteps = stepsArg
    ? stepsArg.replace("--steps=", "").split(",")
    : ["personas", "landing", "interview", "killcriteria"];

  const options: PipelineOptions = {
    steps: {
      personas: requestedSteps.includes("personas"),
      landing: requestedSteps.includes("landing"),
      interview: requestedSteps.includes("interview"),
      killcriteria: requestedSteps.includes("killcriteria"),
    },
  };

  const runId = generateRunId();

  console.log(`\nCOHORT COPILOT — EVAL HARNESS`);
  console.log(`Run ID : ${runId}`);
  console.log(`Steps  : ${Object.entries(options.steps).filter(([,v])=>v).map(([k])=>k).join(", ")}`);
  console.log(`Fixtures: ${FIXTURES.length}`);

  ensureDir(path.join(process.cwd(), "test", "results", runId));

  const results: EvalResult[] = [];

  for (const fixture of FIXTURES) {
    const result = await runFixture(fixture, runId, options);
    results.push(result);
  }

  const summaryPath = path.join(process.cwd(), "test", "results", runId, "_summary.json");
  writeJson(summaryPath, {
    runId,
    completedAt: new Date().toISOString(),
    steps: options.steps,
    results,
    totalDurationMs: results.reduce((s, r) => s + r.durationMs, 0),
    successCount: results.filter((r) => r.success).length,
    failureCount: results.filter((r) => !r.success).length,
  });

  console.log(`\n${"=".repeat(60)}`);
  console.log(`EVAL COMPLETE — Run ID: ${runId}`);
  console.log(`Passed: ${results.filter((r) => r.success).length}/${results.length}`);
  console.log(`Summary: ${summaryPath}`);

  if (results.some((r) => !r.success)) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Eval harness error:", err);
  process.exit(1);
});
