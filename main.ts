// One Line, One Whole Story — u-quick-wren-74-4139-one-line-one-whole-story-dc69208a
// A program that writes one line holding a complete tiny story to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "She kept his voicemails for seven years, then deleted them all the morning she finally stopped checking whether he had called.";

// The sealed scorer only judges entries of 1–240 characters — refuse to
// write an out-of-gate line rather than submit an invalid entry.
if (line.length < 1 || line.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
