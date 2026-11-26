import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Synchronized sighing: four athletes exhale in perfect unison for three minutes straight, and the judges deduct points when one of them actually feels better.";

// The gate allows 1-200 characters; refuse to write an over-long line.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
