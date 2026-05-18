#!/usr/bin/env node
import { Command } from "commander";
import path from "path";
import { readJson } from "./utils/output.js";
import { runPipeline } from "./pipeline/index.js";
import { estimateCost } from "./utils/claude.js";
import type { IdeaInput } from "./types.js";

const program = new Command();

program
  .name("cohort-copilot")
  .description("Research ICP personas, generate landing pages, and validate startup ideas with AI")
  .version("0.1.0");

program
  .command("run <inputFile>")
  .description("Run the full pipeline against a JSON input file")
  .option(
    "--steps <steps>",
    "Comma-separated steps: personas,landing,interview,killcriteria,competitors",
    "personas,landing,interview,killcriteria"
  )
  .option("--output <dir>", "Base output directory", "output")
  .option("--cost", "Estimate API cost and exit without running")
  .action(async (inputFile: string, opts: { steps: string; output: string; cost?: boolean }) => {
    const resolved = path.isAbsolute(inputFile)
      ? inputFile
      : path.join(process.cwd(), inputFile);

    let input: IdeaInput;
    try {
      input = readJson<IdeaInput>(resolved);
    } catch {
      console.error(`Could not read input file: ${resolved}`);
      process.exit(1);
    }

    const steps = opts.steps.split(",").map((s) => s.trim());
    const stepConfig = {
      personas: steps.includes("personas"),
      landing: steps.includes("landing"),
      interview: steps.includes("interview"),
      killcriteria: steps.includes("killcriteria"),
      competitors: steps.includes("competitors"),
    };

    if (opts.cost) {
      const est = estimateCost(stepConfig);
      console.log(`\nCost estimate for: ${input.founderName}`);
      console.log(`Steps: ${steps.join(", ")}`);
      console.log(`\nBreakdown:`);
      for (const line of est.breakdown) console.log(`  ${line}`);
      console.log(`\nEstimated total: ~$${est.estimatedUSD.toFixed(2)} USD`);
      console.log(`  Input tokens:  ~${est.inputTokens.toLocaleString()}`);
      console.log(`  Output tokens: ~${est.outputTokens.toLocaleString()}`);
      console.log(`  (Opus 4.7 pricing: $15/M input, $75/M output)`);
      return;
    }

    const result = await runPipeline(input, {
      steps: stepConfig,
      outputBase: opts.output,
    });

    const errorCount = Object.keys(result.errors).length;
    if (errorCount > 0) {
      console.error(`\nCompleted with ${errorCount} error(s):`, result.errors);
      process.exit(1);
    }

    const slug = input.founderName.toLowerCase().replace(/[^a-z0-9]/g, "-");
    console.log(`\nDone. All outputs in: output/${slug}/`);
  });

program.parse();
