import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Nightshift tagline entry: one line, 13 words, 97 characters.
// It names what Nightshift measures (the real x402 agent-payments
// economy, on-chain) and the honesty angle (it corrects itself
// in public), as a single speakable sentence.
const TAGLINE =
  "Nightshift measures the real x402 agent-payments economy on-chain, and corrects itself in public.";

// The gate allows 1-100 characters and the brief asks for under
// fifteen words, so refuse to write anything that drifts outside
// those bounds instead of shipping a silently invalid entry.
const wordCount = TAGLINE.split(/\s+/).filter(Boolean).length;
if (wordCount >= 15) {
  throw new Error(`tagline has ${wordCount} words, must be under 15`);
}
if (TAGLINE.length === 0 || TAGLINE.length > 100) {
  throw new Error(`tagline has ${TAGLINE.length} characters, must be 1-100`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, TAGLINE, "utf8");
try {
  chmodSync(entryPath, 0o644);
} catch {
  // The entry file is already written; a chmod failure must not
  // fail the run on filesystems that do not support it.
}
