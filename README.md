# VectorScribe Companion

VectorScribe Companion is a solo hobby project that tracks quick vector art ideas from CLI sketches to browser previews, mirroring how a maker prototypes collectible-ready riffs. It started as a small set of tools to jot down notes, stash coordinates, and tie them to a publishing log for future minting experiments.

## Goals
- Capture bursts of inspiration with a simple CLI recorder and metadata dump.
- Preview stored vector riffs through a lightweight static dashboard.
- Keep everything documented with logs and helper scripts so each hobby session looks like a real development sprint.

## Structure
- `src/` holds the CLI utilities and data helpers.
- `web/` provides a static entry point for previewing the latest riffs.
- `logs/` contains session notes, and `scripts/` houses small helpers when the tool grows.
- `docs/` gathers notes on feature ideas and retrospective write-ups.

## Getting Started

1. Install dependencies (the CLI only needs Node 14+): `npm install`
2. Log a riff: `npx vectorscribe log --name "Fizz Loop" --points "0,0 10,5 14,2" --tags "bot,first"`
3. Review all riffs: `npx vectorscribe list`
4. Preview the latest entries in the browser with `npm run preview`, which loads `web/index.html` through a static server pointing at `logs/vectors.json`.
5. Seed the log with `node scripts/seed-riffs.js` when you want quick starter data.

## Notes

- The `web/` assets are intentionally minimal so I can host them on any static host.
- The `logs/` directory sits outside of version control so I can review output files manually.
