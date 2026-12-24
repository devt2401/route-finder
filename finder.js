// Finds a route across a grid. Works in the browser and in Node.
(function (root) {
  const WALL = Infinity, ROAD = 1, TRAFFIC = 5;

  // A queue that always hands back the item with the lowest priority
  class Queue {
    constructor() { this.items = []; }
    get size() { return this.items.length; }
    push(value, priority) {
      const a = this.items; let i = a.push({value, priority}) - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (a[parent].priority <= a[i].priority) break;
        [a[parent], a[i]] = [a[i], a[parent]]; i = parent;
      }
    }
    pop() {
      const a = this.items, top = a[0], last = a.pop();
      if (a.length) {
        a[0] = last;
        for (let i = 0; ;) {
          let least = i;
          for (const child of [2 * i + 1, 2 * i + 2]) if (child < a.length && a[child].priority < a[least].priority) least = child;
          if (least === i) break;
          [a[least], a[i]] = [a[i], a[least]]; i = least;
        }
      }
      return top.value;
    }
  }

  // grid: {cols, rows, cost: [one number per square]}. start and end are square numbers.
  // method: 'astar', 'dijkstra' or 'fewest' (fewest squares, ignores traffic)
  // Returns the path, its total cost, and every square it searched, in order.
  function findRoute(grid, start, end, method) {
    const {cols, rows, cost} = grid;
    const step = i => method === 'fewest' ? 1 : cost[i];
    // The least it could possibly cost to reach the end from here
    const guess = i => method !== 'astar' ? 0 : Math.abs(i % cols - end % cols) + Math.abs(Math.floor(i / cols) - Math.floor(end / cols));
    const best = new Array(cols * rows).fill(Infinity), from = new Array(cols * rows).fill(-1), done = new Set();
    const queue = new Queue();
    best[start] = 0; queue.push(start, guess(start));

    while (queue.size) {
      const here = queue.pop();
      if (done.has(here)) continue;
      done.add(here);
      if (here === end) break;
      const x = here % cols, near = [];
      if (x > 0) near.push(here - 1);
      if (x < cols - 1) near.push(here + 1);
      if (here >= cols) near.push(here - cols);
      if (here < cols * (rows - 1)) near.push(here + cols);
      for (const next of near) {
        const total = best[here] + step(next);
        if (cost[next] !== WALL && total < best[next]) {
          best[next] = total; from[next] = here;
          queue.push(next, total + guess(next));
        }
      }
    }
    if (!done.has(end)) return {path: [], cost: Infinity, searched: [...done]};
    const path = [end];
    while (path[0] !== start) path.unshift(from[path[0]]);
    return {path, cost: path.slice(1).reduce((sum, i) => sum + cost[i], 0), searched: [...done]};
  }

  const api = {findRoute, WALL, ROAD, TRAFFIC};
  if (typeof module === 'object') module.exports = api; else root.Finder = api;
})(globalThis);
