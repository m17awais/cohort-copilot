#!/usr/bin/env node
import { Command } from "commander";
import path from "path";
import fs from "fs";
import readline from "readline";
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

program
  .command("init")
  .description("Interactively create an idea.json file in the current directory")
  .option("--output <file>", "Output file path", "idea.json")
  .action(async (opts: { output: string }) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const ask = (question: string): Promise<string> =>
      new Promise((resolve) => {
        rl.question(question, (answer) => resolve(answer.trim()));
      });

    console.log("\ncohort-copilot init — create your idea.json\n");
    console.log("Answer 3 questions. Then run: npx tsx src/index.ts run idea.json\n");

    const founderName = await ask("Founder name: ");
    const targetMarket = await ask("Target market (who buys this): ");

    console.log(
      '\nIdea paragraph — describe the product, the problem, and who it\'s for (1–3 sentences).\nPress Enter twice when done.\n'
    );

    // Collect multi-line idea paragraph (two consecutive newlines = done)
    let ideaParagraph = "";
    let lastWasEmpty = false;
    await new Promise<void>((resolve) => {
      rl.on("line", (line) => {
        if (line === "" && lastWasEmpty) {
          resolve();
        } else if (line === "" && ideaParagraph.length > 0) {
          lastWasEmpty = true;
          ideaParagraph += " ";
        } else {
          lastWasEmpty = false;
          ideaParagraph += (ideaParagraph ? " " : "") + line;
        }
      });
    });

    rl.close();

    ideaParagraph = ideaParagraph.trim();

    if (!founderName || !targetMarket || !ideaParagraph) {
      console.error("\nAll three fields are required. Run `cohort-copilot init` again.");
      process.exit(1);
    }

    const input: IdeaInput = { ideaParagraph, founderName, targetMarket };
    const outputPath = path.isAbsolute(opts.output)
      ? opts.output
      : path.join(process.cwd(), opts.output);

    fs.writeFileSync(outputPath, JSON.stringify(input, null, 2) + "\n", "utf-8");

    console.log(`\nWritten to: ${outputPath}`);
    console.log(`\nNext step:`);
    console.log(`  npx tsx src/index.ts run ${opts.output}\n`);
  });

program.parse();
