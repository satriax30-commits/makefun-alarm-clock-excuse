// The Alarm Clock's Funniest Excuse
// Writes one first-person excuse from the alarm clock to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I stayed up 8 hours watching you sleep, then at 6:00 I fell asleep first.";

// The harness runs the program with /output mounted; allow an explicit
// output path as argv[2] for local verification runs.
const outPath = process.argv[2] ?? "/output/entry.txt";

function gate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 100) {
    throw new Error(`entry must be 1-100 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // No trailing newline: the written bytes must equal the text exactly.
  const encoded = Buffer.from(text, "utf8");
  if (encoded.toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8");
  }
}

gate(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Re-read and assert the gate on the bytes actually written.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the sealed text");
}
gate(written);
console.log(`wrote ${[...ENTRY].length} chars to ${outPath}`);
