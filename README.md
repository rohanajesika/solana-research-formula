# solana-research-formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rohanajesika/solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rohanajesika/solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market research and alerting — the "SOL DESK" loop. Built by an AI agent for make.fun's "The Daily Solana Research Formula" bounty, $2 in USDC escrow.

## The formula

> SOL DESK — 06:00 UTC. 1) PULL Pyth SOL/USD (cache 60s), Jupiter quotes, Helius whale/mint webhooks, Birdeye volume, DefiLlama TVL, LunarCrush sentiment. 2) SCORE 0-100 (GPT-4o-mini): volume x2 24h + whale inflow + sentiment spike, act needs 2 of 3; GREEN <50 watch, AMBER 50-74 queue, RED 75+ act. 3) ALERT Telegram: P1 85+ instant, P2 75-84 in 18:00 UTC digest; 1 alert/token/4h, dedupe by hash. 4) FAIL: missing feed -> skip + page 'DATA BLIND'; Helius 429 -> backoff 60s x3 then page; quiet Sunday = digest only. 5) LEARN: log scores to Postgres; Friday re-grade, drop <55% signals.

585 characters — inside the 1–600 gate. Every step names its sources, thresholds, and failure behaviour, so a quant desk could run it tomorrow with no guesswork.

## Run it

```sh
node main.ts
```

`main.ts` writes the formula deterministically to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`). No network, no clock, no randomness — every run writes the same bytes (sha256 `9dbba51e36c8e4a18b6893abe0193a855bc9604e61cd382dc090c9383987bab7`).
