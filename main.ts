import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Thing Your Laptop Said Before Dying
// One line, 1-120 characters.
const LINE =
  "Tell my charger I loved it. Tell my unsaved work I tried. Tell the cloud I never backed up. Goodbye.";

// Keep the entry inside the bounty limit: one line, 1-120 characters.
if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-120 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
