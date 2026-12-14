# Inspiration: what makes Gazi Jarin's projects work

> Based on three screenshots of gazijarin.com and her GitHub profile (the site itself is a
> JavaScript app that could not be fetched directly). This is an observation of what is
> visible there, not a claim about her intent or process. Nothing here is copied from her work.

## What's visible

| Project | One-line pitch | Stack |
|---|---|---|
| **blob** | Portal 2-inspired 3D puzzle platformer with a split mechanic | C# / Unity |
| **tall tales** | Multiplayer collaborative story-telling web game for 3-5 players | Node.js (Socket.IO), React, MongoDB |
| **AdamAI** | Self-learning AI that learns to traverse a maze by genetic algorithm | JavaScript |
| **itsgiving** | Express yourself in meetings (with memes, of course) | Python (about 1.2k stars) |
| **TDSB Homework Management** | Homework system for a school board | Flask + Vue |
| **Gazi-V2 / Portfolio.js** | The personal site itself, as a project | JavaScript |

The site's nav also has *Hardware* and *Art* next to *Software*, so the portfolio shows a maker, not only a coder.

## Patterns worth borrowing

1. **A mechanic is the whole pitch.** "Portal, but with a split." "Maze, but it learns." One sentence, one verb. If you cannot say the twist in one line, the game is too big.
2. **A real CS idea becomes the gameplay.** AdamAI makes a genetic algorithm visible. You *watch* the concept happen instead of reading about it.
3. **Humor lives in the work context.** `itsgiving` is popular because it is a joke about a shared experience (meetings). Engineers love jokes about engineering life.
4. **Social over solo, when it fits.** Tall Tales is built around friends and sentences, with named roles (the Raconteur judges the sentences). Roles make a tiny ruleset feel like a game.
5. **Ship it, link it, show the stack.** Every project has a GitHub link and often a live demo, and a one-line description with the stack underneath.
6. **Small, finished, and playable beats big and planned.**

## How this repo applies them

- Each game has a one-line twist and one real concept (see `GAME_IDEAS.md`).
- Each is a static page: open it, play it, no install.
- Each ships with logic tests where the rules are checkable (the garbage collector's levels are brute-force verified solvable).
- Pixel art, whimsy, and engineer-in-jokes are the tone.
