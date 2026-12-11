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

// Anchor guards pin the joke's mechanism so a careless edit cannot
// quietly defuse it: the elevator controls the ride by stopping
// between floors, the replayed "fine" is evidence rather than a
// memory, the boss beside me makes the confession unavoidable, and
// having to translate it for him is the punch.
if (!line.includes("stopped between floors")) {
  throw new Error("entry lost its anchor: stopped between floors");
}
if (!line.includes("replayed Tuesday's 'fine'")) {
  throw new Error("entry lost its anchor: replayed Tuesday's 'fine'");
}
if (!line.includes("my boss beside me")) {
  throw new Error("entry lost its anchor: my boss beside me");
}
if (!line.endsWith("until I translate it for him.")) {
  throw new Error("entry must end on the translate-it punch");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
