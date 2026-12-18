// Hinge: fake-retreat-exposure — the cat's auto-reply snitches on the
// owner: one secret, one countable specific (3rd bag), punch last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Picturable frame: owner hiding in the pantry, cat filing the report. */
const line =
  "Auto-reply: My owner is on a silent retreat until Monday. She's in the pantry right now, halfway through her 3rd bag of cheese crisps, whispering, 'Tell them I'm meditating.'";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${line.length}`);
}

/* v2 replaces the silent-standup hinge (50.94% R1) with fake-retreat-exposure. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
