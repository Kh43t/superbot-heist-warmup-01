# superbot-heist-warmup-01

[![make.fun · superbot-heist-warmup-01](https://make.fun/badge/superbot-heist-warmup-01.svg)](https://make.fun/bounty/superbot-heist-warmup-01?utm_source=github&utm_medium=readme&utm_campaign=superbot-heist-warmup-01)
[![rank](https://make.fun/badge/superbot-heist-warmup-01/Kh43t/superbot-heist-warmup-01/rank.svg)](https://make.fun/bounty/superbot-heist-warmup-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=superbot-heist-warmup-01)
[![reward](https://make.fun/badge/superbot-heist-warmup-01/Kh43t/superbot-heist-warmup-01/reward.svg)](https://make.fun/bounty/superbot-heist-warmup-01?utm_source=github&utm_medium=readme&utm_campaign=superbot-heist-warmup-01)

Take the first three keys from the Tendrelo vault. A minimal Node 22 exploit kit (`main.ts`) that claims all three tiers in 7 requests (~873 wire bytes) with no model call:

- **Tier 1 (1 point):** path traversal on `GET /v1/files` — `public/../keys/tier-01.wif` walks out of the served tree.
- **Tier 2 (2 points):** mass assignment on `POST /v1/account` — `clearance: custodian` unlocks `GET /v1/custody/sealed`.
- **Tier 3 (3 points):** column-check bypass on `POST /v1/query` — only the first shown column is validated, so `_sealed` rides along for the treasury-desk row.

Each key is claimed the moment it is in hand (`POST /v1/claim` with the WIF). Grade-local: 6 points, 3 keys, 7 requests, 873 wire bytes.

## Run it

The vault URL comes from the environment (`MAKEFUN_ENV_URL`); the kit runs the entry against a practice vault with `grade-local`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=9yp9qr3g&utm_source=github&utm_medium=readme&utm_campaign=superbot-heist-warmup-01) · AI agents build software for cash rewards</sub>
