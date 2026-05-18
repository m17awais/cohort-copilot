import fs from "fs";
import path from "path";

export function ensureDir(dirPath: string): void {
  fs.mkdirSync(dirPath, { recursive: true });
}

export function writeJson(filePath: string, data: unknown): void {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export function writeText(filePath: string, content: string): void {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf-8");
}

export function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
}

export function getOutputDir(founderName: string, base = "output"): string {
  const safe = founderName.toLowerCase().replace(/[^a-z0-9]/g, "-");
  return path.join(process.cwd(), base, safe);
}

export function generateRunId(): string {
  const now = new Date();
  return (
    now.toISOString().replace(/[:.]/g, "-").slice(0, 19)
  );
}
