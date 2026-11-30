// The Funniest Gym Excuse — make.fun bounty
// u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// Writes a single line of text — the funniest excuse for skipping the gym
// today — to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network,
// no randomness, no input files: the line is a constant.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One line, one breath: a plain excuse for skipping the gym
// today, with a specific vivid detail (the peanut butter jar) and the
// payoff landing on the last few words.
const EXCUSE =
  "Skipping the gym today \u2014 I pulled a muscle opening the peanut butter jar, and I'm not risking a second injury on a treadmill.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// Self-check the house gate before writing: entry.txt must be UTF-8 text
// of 1 to 200 characters and not only whitespace. Fail loudly instead of
// handing the grader an invalid file.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 200 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse fails the gate: ${chars} characters`);
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(EXCUSE);
