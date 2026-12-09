// Best Excuse Wins — make.fun
// Writes one original excuse line to /output/entry.txt.
// Deterministic: the same line on every run.
// Note: /output is created only if missing and entry.txt is overwritten
// in place; the directory is never deleted (the grader bind-mounts it).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I finished it Friday, but my laptop updated overnight and opened a blank file like we'd never met.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
