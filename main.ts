// The cat has been left in charge of the inbox, and that was a mistake.
// Instead of protecting the owner's cover story, the auto-reply keeps
// the official line for exactly one sentence — a silent retreat until
// Monday — and then immediately betrays her. She is not meditating in
// some mountain temple; she is hiding in her own pantry, working
// through her third bag of cheese crisps, and stage-whispering stage
// directions to the cat. The comedy hinge is that contrast: the serene
// excuse and the snack-hoarding reality arrive in the same breath,
// delivered by a cat who clearly never signed an NDA — and would
// probably trade the secret again for one of those cheese crisps.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One single line carries the whole joke, so keep it as one constant.
const outOfOfficeLine =
  "Auto-reply: My owner is on a silent retreat until Monday. She's in the pantry right now, halfway through her 3rd bag of cheese crisps, whispering, 'Tell them I'm meditating.'";

// The competition caps entries at 200 characters; an empty line would
// also be pointless, so refuse to emit anything outside that window.
if (outOfOfficeLine.length < 1 || outOfOfficeLine.length > 200) {
  throw new Error(
    `entry line must be 1-200 characters, got ${outOfOfficeLine.length}`,
  );
}

// The grader hands us a fresh output folder through the environment;
// fall back to /output when running outside that harness.
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(destinationDir, { recursive: true });

// entry.txt is the artifact the grader reads back, written as UTF-8.
writeFileSync(join(destinationDir, "entry.txt"), outOfOfficeLine, "utf8");
