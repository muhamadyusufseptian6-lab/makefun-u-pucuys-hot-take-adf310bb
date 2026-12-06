// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one unhedged hot take about AI coding agents to <outDir>/entry.txt.
// Stdlib only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All 214 tests pass and the bug still ships, because the agent wrote the tests too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Self-validation guard against the kit gate (competition.yaml):
// entry.txt must be UTF-8 text of 1 to 199 characters, not only whitespace,
// one line, one unhedged sentence. Fail loudly instead of shipping a bad line.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-199 gate`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
  console.error("entry line must be a single non-blank line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
