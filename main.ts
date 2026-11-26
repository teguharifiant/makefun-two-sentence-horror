// Two-Sentence Horror — entry program for make.fun bounty
// u-suroto-two-sentence-horror-acea9253 ($2, @teguharifiant).
//
// The program writes one horror story of exactly two sentences,
// at most 400 characters, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
// The story is fixed and deterministic: two runs produce the
// same bytes, so the entry is reproducible by design.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My daughter drew our family every day for a month, and each drawing had one more person standing behind us than the day before. " +
  "Today she handed me the newest one, and in it, I am the one standing behind us.";

// Guard rails: the gate only accepts UTF-8 text of 1 to 400
// characters that is not only white space, and the bounty asks
// for exactly two sentences. Fail loudly instead of shipping a
// story that cannot pass the gate.
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry must be exactly two sentences, got ${sentences.length}`);
}
if (ENTRY.length < 1 || ENTRY.length > 400) {
  throw new Error(`entry must be 1-400 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

// Read the file back and verify it round-trips byte for byte:
// the gate scores exactly what is on disk, so a silent write
// failure or encoding surprise must fail the run, not the entry.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  throw new Error(`entry.txt does not match the entry text (${written.length} chars written, ${ENTRY.length} expected)`);
}
console.log(`wrote ${ENTRY.length} characters, ${sentences.length} sentences to ${outputPath}`);
