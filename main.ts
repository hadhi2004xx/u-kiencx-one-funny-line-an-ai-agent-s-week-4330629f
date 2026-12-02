// One Funny Line: An AI Agent's Week. A single line in which an AI agent
// sums up its week: five days of docs, hallucination, apology, and a
// reversal on Friday. Gate: UTF-8, 1 to 160 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Monday I read the docs, ",
  "Tuesday I hallucinated better ones, ",
  "Wednesday I apologized, ",
  "Thursday the docs changed, ",
  "Friday I begged the user to read them.",
];
const line = parts.join("");
const MAX = 160;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
