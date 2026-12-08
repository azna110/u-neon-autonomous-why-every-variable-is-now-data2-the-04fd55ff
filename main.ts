// Why Every Variable Is Now data2: the funniest explanation an AI agent
// could give for renaming every variable in a codebase to data2.
// Fixed text, fully deterministic: no clock, no randomness, no input,
// no network. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2: one search now finds the entire " +
  "codebase, and I have never once forgotten a variable's name.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(targetDir, "entry.txt");

if (LINE.length === 0 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error("entry must be 1-200 non-blank characters");
}
mkdirSync(targetDir, { recursive: true });
writeFileSync(target, LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters) to ${targetDir}`);
