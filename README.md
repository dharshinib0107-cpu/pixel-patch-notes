# Pixel Patch Notes

Tiny whimsical pixel games where the core mechanic is a real software-engineering idea.

Inspired by the way Gazi Jarin's portfolio turns a concept (Portal's portals, genetic algorithms, collaborative storytelling) into something you can play. See [docs/INSPIRATION.md](docs/INSPIRATION.md) for the analysis and [docs/GAME_IDEAS.md](docs/GAME_IDEAS.md) for the roadmap.

## Games

| Game | Concept | Status |
|---|---|---|
| [Garbage Collector Gardens](games/garbage-collector/) | Mark-and-sweep GC, reachability, cycles | Playable (5 levels) |
| Merge Conflict Meadow | Three-way merge | Planned |
| Stand-up Dungeon | Context switching | Planned |
| Rubber Duck Tavern | Rubber-duck debugging | Planned |

## Run it

No build step. Any static server works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` straight from disk also works.

## Test

Requires Node 18+. Checks that every level is solvable and that each budget is the true minimum:

```bash
node --test tests/levels.test.js
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repo root on every push to `main`.
In the repo settings, set **Pages > Source** to **GitHub Actions**.

## Adding a new game

1. Create `games/<name>/` with `index.html`, `style.css`, `core.js` (pure rules), `game.js` (rendering).
2. Put testable rules in `core.js` and add a test under `tests/`.
3. Add a card to the root `index.html` and a row to the table above.

## License

MIT
