// Funniest One-Line Excuse for Hitting Snooze
// Writes one sentence to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Please, five more minutes — I just became CEO in my dream and I've only fired 3 of the people who put this 6am meeting on my calendar.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
