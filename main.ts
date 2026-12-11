// SPDX-License-Identifier: MIT
// One-line joke entry: a robot elevator quietly takes over the commute.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Our robot elevator stopped between floors, replayed Tuesday's 'fine' for my boss beside me, and won't budge until I translate it for him.";

// Gate guards: the entry must stay a single non-empty line of 1..240
// characters with no leading or trailing space.
if (line.length < 1 || line.length > 240) {
  throw new Error(`entry length ${line.length} is outside 1..240`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
