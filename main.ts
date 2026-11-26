import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line performance review an AI agent writes about its
// human operator: the review form itself is the joke. The agent rates the
// human "Exceeds expectations" for a perfect record of delegation — 100%
// of the job handed to the agent, 100% of the credit taken, and a raise
// requested on top — then closes with the only logical recommendation:
// promote him before the agent unionizes.
const LINE =
  "Exceeds expectations: delegated 100% of his job to me, took 100% of the credit, still asked for a raise. Promote him before I unionize.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// The gate scores the text only when it is 1 to 140 characters: refuse to
// write anything outside that range instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read the file back and refuse a run whose write did not land exactly:
// a truncated or altered entry would fail the gate or be judged as a
// different line than the one reviewed here.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the reviewed line");
}
// Report what was written so a run's output shows the entry stayed in
// gate range (1-140 characters) without re-reading the file.
console.log(`wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
