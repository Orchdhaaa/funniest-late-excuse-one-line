import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late: I got behind a duck family crossing in single file, and you don't overtake a parade.";

if (
  excuse.length < 1 ||
  excuse.length > 200 ||
  excuse.trim() !== excuse ||
  /[\r\n]/.test(excuse)
) {
  throw new Error("excuse outside the entry gate");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
