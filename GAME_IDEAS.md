# Game ideas

Format: **Title**, the one-line twist, the real concept it teaches, and why an engineer will smile.

## Shipped
1. **Garbage Collector Gardens.** Cut references so sleepy critters become unreachable, then run mark-and-sweep. *Concept:* tracing GC, reachability, cycles vs reference counting. *Smile:* the hoarder level is every cache you forgot to bound.

## Next up
2. **Merge Conflict Meadow.** Two flocks of sheep (branches) share one pasture (a file). Drag sheep between `<<<<<<<` and `>>>>>>>` fences to resolve without losing anyone. *Concept:* three-way merge, conflicts, rebase vs merge. *Smile:* a "keep both" button that always makes things worse.
3. **Stand-up Dungeon.** A roguelike where every room is a meeting and your weapon is "I'll take that offline." HP is focus. *Concept:* context switching cost. *Smile:* the boss is a 90-minute "quick sync."
4. **Rubber Duck Tavern.** Describe your bug to the duck by choosing sentences. Explaining it correctly unlocks the fix. *Concept:* rubber-duck debugging, explaining code to find the bug. *Smile:* the duck never says anything and is always right.

## Backlog
5. **Cache Me If You Can.** A tiny shopkeeper with a limited shelf. Pick what to evict: LRU, LFU, or vibes. *Concept:* cache eviction policies.
6. **Deploy Friday.** Push a cart of releases across a bridge that collapses a little more each Friday. *Concept:* risk, rollbacks, feature flags.
7. **Race Condition Cafe.** Two baristas, one oat milk. Order the steps so nobody gets a latte with nothing in it. *Concept:* locks, races, deadlocks.
8. **Evolving Critters.** Pixel creatures learn to cross a maze by genetic algorithm while you tune the mutation rate. *Concept:* genetic algorithms.
9. **Collaborative sentence game (multiplayer).** Friends write the next line of a story and one judges the best. *Concept:* real-time sync with websockets.

## Design rules for every game
- One-sentence twist, one real concept, one joke an engineer would repeat.
- Under 5 minutes to first win. Five to ten levels, not fifty.
- Static page, no build step, keyboard and mouse.
- Rules live in a pure `core.js` so they can be tested in Node.
