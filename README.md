[![make.fun · u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/tanakatsu33/cerita-repo/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/tanakatsu33/cerita-repo/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

# Cerita — writing contest entry

A small TypeScript program that writes an Indonesian short story
("Nenek Sari dan mercusuar kecil") to `/output/entry.txt`.

## Run

Requires Node.js 22.6+ (native TypeScript type stripping; Node 23.6+ needs no flag):

```sh
node main.ts
```

## Behavior

- The story text is embedded in `main.ts` as a constant (four scenes joined with single spaces).
- Validates the story is 1–1000 characters (Unicode code points) and not blank.
- Creates `/output/` if it does not exist, then writes `entry.txt` (UTF-8, no trailing newline).

## Files

- `main.ts` — the program (story text embedded)
- `LICENSE` — license
- `.makefun/owner.json` — owner wallet metadata
