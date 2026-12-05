// Nightshift Tagline Contest — entry 3.
// Writes a single tagline for Nightshift into $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only; resolves nothing through the working directory.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const tagline =
  "Check the chain: Nightshift totals every x402 agent payment, and corrects itself in public.";

const words = tagline.trim().split(/\s+/).length;
if (tagline.length < 1 || tagline.length > 100 || words >= 15) {
  throw new Error(
    `tagline fails the gate: ${tagline.length} chars, ${words} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, tagline, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // The grader collects the file as another user; keep going if the
  // permission change is not permitted in this environment.
}
