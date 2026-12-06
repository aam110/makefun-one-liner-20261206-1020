// Hot Take — u-pucuys-hot-take-adf310bb
// One line, 1–199 chars: a controversial but true take on AI coding agents.
// The entrypoint writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output, the grader's container path). Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: three beats — the agent writes fast, you approve faster,
// and the demotion lands in the last word.
const LINE =
  "Your agent wrote 400 lines in 3 minutes, and you approved all 400 in 4 seconds — you are not a reviewer, you are a rubber stamp.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
