// One-line tagline for Nightshift, written out for the grader to judge.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  const line =
    "Every x402 agent payment counted on-chain by Nightshift, mistakes corrected where everyone can see.";
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, line, "utf8");
  // The grader reads this as another user, so make the file world-readable.
  chmodSync(file, 0o644);
}

main();
