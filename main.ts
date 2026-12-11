import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Thing Your Laptop Said Before Dying
// One line, 1-120 characters.
// First pass: split the line so the setup and the punchline are separate
// in the source, instead of one long string written in a single message.
// The line is built in two parts so the setup and the punchline stay
// separate in the source: the farewell to the charger and the unsaved work,
// then the cloud and the goodbye.
const OPENING = "Tell my charger I loved it. Tell my unsaved work I tried. ";
const CLOSING = "Tell the cloud I never backed up. Goodbye.";
// Second pass: normalize whitespace so the joined line is exactly one
// line, with single spaces between the two parts.
const LINE = `${OPENING}${CLOSING}`.replace(/\s+/g, " ").trim();

// Keep the entry inside the bounty limit: one line, 1-120 characters.
if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-120 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
