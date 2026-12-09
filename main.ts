import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "She kept his voicemails for seven years, then deleted them all the morning she finally stopped checking whether he had called.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
