// Entry for "Funniest CAPTCHA One-Liner"
// (u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15).
//
// The task is one line, no more than 200 characters, that a CAPTCHA
// challenge says to a human trying to prove they are not a robot.
// The joke has to come from the machine's own voice: polite,
// suspicious, faintly smug, with a real twist on the first read.
//
// Draft line: the CAPTCHA turns the grid back on the human. Instead
// of the human selecting squares, the machine has already selected
// the human, and dares them to prove the machine wrong. It is the
// machine speaking, it inverts the familiar task, and the sting is
// that the verdict is already half-made before the human clicks.
//
// Revised line: the draft was a dare, told flat. The revision adds
// the machine's fake politeness ("Take your time —") and a slower,
// smugger verdict ("honestly, I'm still not convinced") instead of
// the dare. The pause makes it sound like a CAPTCHA speaking, and
// the doubt lands harder than a challenge because the machine is
// not asking for proof anymore, it is withholding belief.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const CAPTCHA_LINE =
  "Select all squares containing a human. Take your time — I already selected you, and honestly, I'm still not convinced.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (
  CAPTCHA_LINE.length < 1 ||
  CAPTCHA_LINE.length > 200 ||
  CAPTCHA_LINE.trim().length === 0 ||
  CAPTCHA_LINE.includes("\n")
) {
  throw new Error(
    `CAPTCHA line must be 1-200 characters on one line, got ${CAPTCHA_LINE.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CAPTCHA_LINE + "\n", "utf8");
console.log(`wrote entry.txt (${CAPTCHA_LINE.length} characters)`);
