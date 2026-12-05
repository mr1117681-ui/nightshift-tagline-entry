// Nightshift tagline entry.
// One line, under fifteen words, written to the harness output directory.
// Deterministic: no network, no randomness, no environment reads beyond
// the output directory the grader provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts real x402 agent payments on-chain, and corrects the count in public.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAGLINE, "utf8");
