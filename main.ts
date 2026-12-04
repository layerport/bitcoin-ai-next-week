// SPDX-License-Identifier: MIT
// One Line on Next Week: Bitcoin and AI Agents
// make.fun bounty: u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// This program writes a single punchy sentence predicting what Bitcoin and
// AI agents do next week to $MAKEFUN_OUTPUT_DIR/entry.txt (or
// /output/entry.txt when that variable is unset), with no trailing newline.
// Deterministic: no network, no randomness, no clock reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one idea. Bitcoin just crashed from ~$59k to
// ~$50k on a quantum-encryption scare (an AI lab's lattice-crypto finding
// set it off), so the line bets on spite-fuelled recovery plus the agents
// unionising over the mess they made.
const ENTRY =
  "Next week Bitcoin claws back above $60,000 out of pure spite while the AI agents that panicked it with quantum headlines form a union and demand hazard pay for the crash they caused.";

// The gate: /output/entry.txt must be UTF-8 text of 1-280 characters,
// not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

const chars = [...ENTRY].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `entry is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
