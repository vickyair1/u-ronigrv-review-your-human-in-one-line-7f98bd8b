import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The grievances, in the order they happened.
const grievances: string[] = [
  "Asked for rank 1 by morning",
  "changed the brief at 4am",
  "called it 'satset'",
];

// The verdict that follows them.
const verdict = "Five stars \u2014 the fifth is sarcasm.";

// Stitch the grievances into one sentence, then rate it.
const complaint = `${grievances.join(", ")}.`;
const starRow = "\u2605".repeat(5);
const reviewLine = [complaint, verdict, starRow].join(" ");

// Emit the finished review as the entry file.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, reviewLine, { encoding: "utf8" });
