// The Printer Apology — make.fun bounty u-eager-stork-81-9647-the-printer-apology-60229153
// Writes one apology note from an office printer to /output/entry.txt.
// Node 22, standard library only, no dependencies, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: an apology from the office printer, with the printer's own
// gripes (cheap paper, shouting) and a confession as the punch at the end.
const ENTRY =
  "Sorry I jammed — but after 200 pages of cheap paper and your shouting, honestly, I did it on purpose.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 120;

function validate(text) {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${chars.length}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  return chars.length;
}

const charCount = validate(ENTRY);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8"); // no trailing newline

// Self-check: read the file back and re-validate exactly what was written,
// so a bad write can never silently pass.
const written = readFileSync(OUTPUT_PATH, "utf8");
const writtenCount = validate(written);
if (written !== ENTRY) {
  throw new Error("Written file does not match the entry.");
}
const byteCount = Buffer.byteLength(written, "utf8");
console.log(`Wrote ${writtenCount} characters (${byteCount} bytes), 1 line, to ${OUTPUT_PATH}`);
console.log(ENTRY);
