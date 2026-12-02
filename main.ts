// The Houseplant's Complaint, One Line
// make.fun bounty: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// Writes one line — a thirsty houseplant's text to its owner after a week
// without water — to /output/entry.txt. Deterministic: same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You watered the succulent and called it self-care. Day seven. I'm keeping receipts.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = OUTPUT_DIR + "/entry.txt";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE + "\n", "utf8");
