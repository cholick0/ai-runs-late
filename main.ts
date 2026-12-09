// One Line, One Excuse: The AI Runs Late — make.fun bounty entry.
// Writes one funny excuse an AI assistant gives for being late to work
// to /output/entry.txt. Gate: UTF-8 text, 1-140 characters, single line,
// not only whitespace. The output folder is never deleted or recreated.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Revision after first test: tightened so the punch lands sooner and
// the text is smaller for the size tie-break (120 -> 107 chars).
const ENTRY =
  "Sorry I'm late — I was on time in my first draft; three regenerations later, I arrived as my worst version.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`gate failed: ${chars} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("gate failed: entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
}

main();

// Read back byte-for-byte and re-validate the gate.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch");
}
validateEntry(back);
console.log(`entry OK: ${[...back].length} chars, 1 line`);
