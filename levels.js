/* Levels. kinds: root | keep (program still needs it) | trash (nobody needs it).
   Edges are directed references: [holder, target]. Budget = cuts allowed. */
const LEVELS = [
  {
    name: 'Hello, Heap',
    hint: 'Cut the rope to the sleepy critter. Then run the GC.',
    budget: 1,
    lesson:
      'A tracing GC starts at the root and marks everything it can reach. Anything unmarked is garbage.',
    nodes: [
      { id: 'r', kind: 'root', x: 160, y: 40 },
      { id: 'k1', kind: 'keep', x: 95, y: 130 },
      { id: 't1', kind: 'trash', x: 225, y: 130 },
    ],
    edges: [['r', 'k1'], ['r', 't1']],
  },
  {
    name: 'Two Paths',
    hint: 'One live reference is enough to keep something alive.',
    budget: 2,
    lesson: 'An object survives while ANY path from the root reaches it. Cut every path.',
    nodes: [
      { id: 'r', kind: 'root', x: 160, y: 34 },
      { id: 'k1', kind: 'keep', x: 80, y: 100 },
      { id: 't1', kind: 'trash', x: 235, y: 100 },
      { id: 't2', kind: 'trash', x: 235, y: 165 },
    ],
    edges: [['r', 'k1'], ['r', 't1'], ['k1', 't1'], ['t1', 't2']],
  },
  {
    name: 'The Cycle',
    hint: 'Three sleepy critters hold each other. Do they still count?',
    budget: 1,
    lesson:
      'Cycles do not keep garbage alive. Naive reference counting would leak these three; tracing GC frees them.',
    nodes: [
      { id: 'r', kind: 'root', x: 45, y: 100 },
      { id: 'k1', kind: 'keep', x: 150, y: 40 },
      { id: 't1', kind: 'trash', x: 150, y: 115 },
      { id: 't2', kind: 'trash', x: 250, y: 80 },
      { id: 't3', kind: 'trash', x: 250, y: 155 },
    ],
    edges: [['r', 'k1'], ['r', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 't1']],
  },
  {
    name: 'The Hoarder',
    hint: 'A busy critter is quietly holding on to junk.',
    budget: 2,
    lesson:
      'One stray reference in a long-lived object (a cache, an event-listener list) can pin a whole subgraph in memory.',
    nodes: [
      { id: 'r', kind: 'root', x: 160, y: 24 },
      { id: 'h', kind: 'keep', x: 160, y: 80 },
      { id: 'k1', kind: 'keep', x: 55, y: 125 },
      { id: 'k2', kind: 'keep', x: 100, y: 175 },
      { id: 't2', kind: 'trash', x: 175, y: 172 },
      { id: 't1', kind: 'trash', x: 260, y: 125 },
    ],
    edges: [['r', 'h'], ['h', 'k1'], ['h', 'k2'], ['h', 't1'], ['k1', 't2'], ['t2', 't1']],
  },
  {
    name: 'Tangled',
    hint: 'Real leaks are a few forgotten references. Find them all.',
    budget: 4,
    lesson:
      'Memory leaks are rarely one big mistake. They are a handful of forgotten references in the wrong places.',
    nodes: [
      { id: 'r', kind: 'root', x: 160, y: 22 },
      { id: 'a', kind: 'keep', x: 85, y: 70 },
      { id: 'b', kind: 'trash', x: 245, y: 70 },
      { id: 'c', kind: 'keep', x: 45, y: 125 },
      { id: 'd', kind: 'trash', x: 140, y: 118 },
      { id: 'e', kind: 'trash', x: 230, y: 150 },
      { id: 'f', kind: 'keep', x: 105, y: 178 },
      { id: 'g', kind: 'trash', x: 20, y: 180 },
    ],
    edges: [
      ['r', 'a'], ['r', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'],
      ['d', 'e'], ['c', 'f'], ['f', 'd'], ['c', 'g'], ['g', 'c'],
    ],
  },
];

if (typeof module !== 'undefined') module.exports = { LEVELS };
