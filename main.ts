// One-line roast entry: writes a single roast line (<=200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const line =
  "My phone's battery gauge lies with total confidence: it swears 40% all morning, then dies at lunch like it just remembered somewhere better to be.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
console.log(line);
