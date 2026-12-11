// One Line for 2027: Bitcoin and AI (make.fun bounty
// u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0).
//
// The entry is one line: an honest, checkable prediction about
// Bitcoin and AI agents in 2027. This program writes that line to
// /output/entry.txt. Standard library only, deterministic, no network,
// no wall clock, no randomness. Gate: 1-200 characters.
// The prediction stakes a specific, checkable event (an agent paying
// for its own compute with self-earned Bitcoin), states its confidence
// plainly ("probably"), and says something real about how the two meet:
// agents becoming economic actors that pay their own way.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, the first AI agent will pay for its own compute with Bitcoin it earned itself — probably less than a dollar's worth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
