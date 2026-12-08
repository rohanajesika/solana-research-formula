// The Daily Solana Research Formula — make.fun bounty entry.
// Entry program: writes the formula text to /output/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL DESK \u2014 06:00 UTC. 1) PULL Pyth SOL/USD (cache 60s), Jupiter quotes, " +
  "Helius whale/mint webhooks, Birdeye volume, DefiLlama TVL, LunarCrush sentiment. " +
  "2) SCORE 0-100 (GPT-4o-mini): volume x2 24h + whale inflow + sentiment spike, " +
  "act needs 2 of 3; GREEN <50 watch, AMBER 50-74 queue, RED 75+ act. " +
  "3) ALERT Telegram: P1 85+ instant, P2 75-84 in 18:00 UTC digest; " +
  "1 alert/token/4h, dedupe by hash. " +
  "4) FAIL: missing feed -> skip + page 'DATA BLIND'; Helius 429 -> backoff 60s x3 " +
  "then page; quiet Sunday = digest only. " +
  "5) LEARN: log scores to Postgres; Friday re-grade, drop <55% signals.";

// The gate: entry.txt must be UTF-8 text of 1 to 600 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600 || ENTRY.trim().length === 0) {
  console.error(`gate fail: entry is ${chars} chars`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt: ${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
