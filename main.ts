// Hinge: keyboard-blanket-gibberish — the cat is not covering the inbox,
// the cat IS the inbox: asleep on the keyboard, it personally answers
// every email until Monday, in warm blanket-soft gibberish.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One picturable frame: cat as a warm blanket on the keyboard until Monday. */
const line =
  "Auto-reply: My owner is on vacation. I am asleep on her keyboard, so every email until Monday will be answered in warm, blanket-soft gibberish.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${line.length}`);
}

/* v2 replaces the silent-standup hinge (50.94% R1) with keyboard-blanket-gibberish. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
