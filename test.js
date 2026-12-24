// Run: node --test
const {test} = require('node:test'), assert = require('node:assert/strict');
const {findRoute, WALL, ROAD, TRAFFIC} = require('./finder.js');

// Draw a grid with text: S start, E end, # wall, t traffic
function read(text) {
  const lines = text.trim().split('\n').map(l => l.trim()), all = lines.join('');
  const cost = [...all].map(c => c === '#' ? WALL : c === 't' ? TRAFFIC : ROAD);
  return [{cols: lines[0].length, rows: lines.length, cost}, all.indexOf('S'), all.indexOf('E')];
}
const all = ['astar', 'dijkstra', 'fewest'];

test('goes straight when nothing is in the way', () => {
  for (const m of all) assert.deepEqual(findRoute(...read('S..E'), m).path, [0, 1, 2, 3]);
});
test('goes around a wall', () => {
  for (const m of all) assert.equal(findRoute(...read('S#E\n...'), m).cost, 4);
});
test('says when there is no route', () => {
  for (const m of all) {
    const r = findRoute(...read('S#E\n.#.'), m);
    assert.deepEqual([r.path, r.cost], [[], Infinity]);
  }
});
test('avoids traffic when the way around is quicker', () => {
  const map = read('StttE\n.....');
  assert.equal(findRoute(...map, 'astar').cost, 6);
  assert.equal(findRoute(...map, 'fewest').cost, 16);
});
test('handles a start that is also the end', () => {
  for (const m of all) assert.deepEqual(findRoute({cols: 1, rows: 1, cost: [1]}, 0, 0, m), {path: [0], cost: 0, searched: [0]});
});
test('does not cross from one edge of the grid to the other', () => {
  assert.equal(findRoute(...read('..S\n###\nE..'), 'astar').path.length, 0);
});
test('A* matches Dijkstra on 500 random maps', () => {
  let seed = 7; const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let n = 0; n < 500; n++) {
    const cols = 12, rows = 9, cost = Array.from({length: cols * rows}, () => { const r = random(); return r < .25 ? WALL : r < .5 ? TRAFFIC : ROAD; });
    const start = 0, end = cols * rows - 1; cost[start] = cost[end] = ROAD;
    const a = findRoute({cols, rows, cost}, start, end, 'astar'), d = findRoute({cols, rows, cost}, start, end, 'dijkstra');
    assert.equal(a.cost, d.cost);
    for (let i = 1; i < a.path.length; i++) assert.ok([1, cols].includes(Math.abs(a.path[i] - a.path[i - 1])));
  }
});
