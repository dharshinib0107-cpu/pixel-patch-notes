/* Pure game logic: no DOM, so it can be unit-tested in Node. */

// Directed reachability from the root, skipping cut edges.
// Returns Map(nodeId -> distance from root).
function reachable(level, cuts) {
  const root = level.nodes.find((n) => n.kind === 'root').id;
  const adj = new Map(level.nodes.map((n) => [n.id, []]));
  level.edges.forEach(([from, to], i) => {
    if (!cuts.has(i)) adj.get(from).push(to);
  });
  const dist = new Map([[root, 0]]);
  const queue = [root];
  while (queue.length) {
    const cur = queue.shift();
    for (const nxt of adj.get(cur)) {
      if (!dist.has(nxt)) {
        dist.set(nxt, dist.get(cur) + 1);
        queue.push(nxt);
      }
    }
  }
  return dist;
}

// leaks = garbage that is still reachable (GC can't free it)
// lost  = needed critters that are unreachable (GC will free them: oops)
function evaluate(level, cuts) {
  const dist = reachable(level, cuts);
  const leaks = [];
  const lost = [];
  for (const n of level.nodes) {
    if (n.kind === 'trash' && dist.has(n.id)) leaks.push(n.id);
    if (n.kind === 'keep' && !dist.has(n.id)) lost.push(n.id);
  }
  return { dist, leaks, lost, ok: leaks.length === 0 && lost.length === 0 };
}

// Smallest number of cuts that solves the level (brute force; levels are tiny).
function minCuts(level) {
  const m = level.edges.length;
  for (let k = 0; k <= m; k++) {
    const found = search(level, k, 0, new Set());
    if (found) return { k, cuts: [...found] };
  }
  return null;
}

function search(level, left, start, cuts) {
  if (left === 0) return evaluate(level, cuts).ok ? new Set(cuts) : null;
  for (let i = start; i < level.edges.length; i++) {
    cuts.add(i);
    const r = search(level, left - 1, i + 1, cuts);
    cuts.delete(i);
    if (r) return r;
  }
  return null;
}

if (typeof module !== 'undefined') module.exports = { reachable, evaluate, minCuts };
