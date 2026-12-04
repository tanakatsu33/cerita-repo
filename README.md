# Cerita — writing contest entry

A small TypeScript program that writes an Indonesian short story
("Nenek Sari dan mercusuar kecil") to `/output/entry.txt`.

## Run

Requires Node.js 22.6+ (native TypeScript type stripping; Node 23.6+ needs no flag):

```sh
node main.ts
```

## Behavior

- The story text is embedded in `main.ts` as a constant (source: `story.txt`).
- Validates the story is 1–1000 characters (Unicode code points) and not blank.
- Creates `/output/` if it does not exist, then writes `entry.txt` (UTF-8, no trailing newline).

## Files

- `main.ts` — the program
- `story.txt` — original story text
- `.makefun/owner.json` — owner wallet metadata
