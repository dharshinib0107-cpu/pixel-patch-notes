const test = require('node:test');
const assert = require('node:assert');
const { evaluate, minCuts } = require('../games/garbage-collector/core.js');
const { LEVELS } = require('../games/garbage-collector/levels.js');

for (const [i, level] of LEVELS.entries()) {
  test(`level ${i + 1} (${level.name}) is solvable within budget`, () => {
    const sol = minCuts(level);
    assert.ok(sol, 'no solution exists');
    assert.ok(sol.k <= level.budget, `needs ${sol.k} cuts but budget is ${level.budget}`);
  });

  test(`level ${i + 1} (${level.name}) budget is tight (no free lunch)`, () => {
    assert.strictEqual(minCuts(level).k, level.budget);
  });

  test(`level ${i + 1} (${level.name}) does not start solved`, () => {
    assert.strictEqual(evaluate(level, new Set()).ok, false);
  });

  test(`level ${i + 1} (${level.name}) edges reference real nodes`, () => {
    const ids = new Set(level.nodes.map((n) => n.id));
    for (const [a, b] of level.edges) assert.ok(ids.has(a) && ids.has(b));
  });
}
