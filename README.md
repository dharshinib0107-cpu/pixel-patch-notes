# Pixel Patch Notes 🎮

**[▶ Play it live](https://dharshinib0107-cpu.github.io/pixel-patch-notes/)** · **[Play Garbage Collector Gardens](https://dharshinib0107-cpu.github.io/pixel-patch-notes/games/garbage-collector/)**

I'm a software engineer who loves games, so I'm building a collection of tiny, whimsical pixel games where the mechanic is a real engineering idea. You learn the concept by playing it, then laugh because it's also your Monday.

<!-- Add a screenshot or GIF here: drag an image into the editor -->

## Why I built this

I was inspired by [Gazi Jarin's portfolio](https://www.gazijarin.com/), where ideas like Portal's portals, genetic algorithms and collaborative storytelling become things you can actually play. I wanted to do the same with the concepts I run into as an engineer. My analysis of what makes that approach work is in [docs/INSPIRATION.md](docs/INSPIRATION.md).

## Games

| Game | Concept | Status |
|---|---|---|
| [Garbage Collector Gardens](https://dharshinib0107-cpu.github.io/pixel-patch-notes/games/garbage-collector/) | Mark-and-sweep GC, reachability, cycles | Playable (5 levels) |
| Merge Conflict Meadow | Three-way merge | Planned |
| Stand-up Dungeon | Context switching | Planned |
| Rubber Duck Tavern | Rubber-duck debugging | Planned |

More ideas are in [docs/GAME_IDEAS.md](docs/GAME_IDEAS.md).

## Garbage Collector Gardens

You are the garbage collector. Sleepy critters are garbage and awake ones are still needed by the program. Cut the references (ropes) to the garbage, run the GC, and watch mark-and-sweep spread from the root. Free everything unreachable without freeing anything the program still needs.

Each level teaches one idea:
1. **Reachability:** anything the root can't reach is garbage.
2. **Multiple paths:** one live reference is enough to keep something alive.
3. **Cycles:** garbage that points at itself is still garbage (where naive reference counting leaks).
4. **The hoarder:** one stray reference in a cache can pin a whole subgraph.
5. **Tangled:** real leaks are a few forgotten references.

## Tech

- Vanilla JavaScript and HTML canvas, no build step and no dependencies
- Game rules live in a pure `core.js`, separate from rendering, so they can be tested
- Node's built-in test runner checks that every level is solvable and that each cut budget is the true minimum
- Deployed with GitHub Actions to GitHub Pages

## Run it locally

```bash
git clone https://github.com/dharshinib0107-cpu/pixel-patch-notes.git
cd pixel-patch-notes
python3 -m http.server 8000   # then open http://localhost:8000
node --test tests/levels.test.js
```

## What's next

- Build Merge Conflict Meadow
- Design more levels and add sound

## How I built it

I built this with help from an AI assistant (Claude) and am working through the code to extend it myself.

## Author

Dharshini B · [LinkedIn](https://www.linkedin.com/in/your-profile) · [GitHub](https://github.com/dharshinib0107-cpu)

## License

MIT
