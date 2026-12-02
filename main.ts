import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: sharpened the joke with "fainting dramatically" for plant personality; trimmed one word so the line passes 140 chars / 20 words even when the dash counts as a token.
const complaint =
  "Day 7, no water: soil's dust, my leaves are fainting dramatically — water me or I'm becoming a crunchy souvenir.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), complaint, { encoding: "utf-8" });
process.stdout.write(complaint + "\n");
