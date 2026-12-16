import test from 'node:test';
import assert from 'node:assert/strict';
import { makeMaze, makeSudoku, mindGames, tigerMove, winningLine } from '../src/arcade-mind.js';

test('mind games have unique IDs, localized instructions and real sprite artwork', () => {
  assert.deepEqual(mindGames.map(game => game.id), ['sequence', 'odd', 'maze', 'sudoku', 'trio']);
  for (const game of mindGames) {
    assert.ok(game.name && game.nameEn && game.help && game.helpEn);
    assert.match(game.art(), /sprite-crop/);
    assert.equal(typeof game.mount, 'function');
  }
});

test('both mazes connect every room without wrapping through walls and place the chest farthest away', () => {
  for (const n of [5, 7]) {
    for (let run = 0; run < 32; run++) {
      const { paths, goal, distance } = makeMaze(n);
      const steps = new Map([[0, 0]]);
      const queue = [0];
      for (const from of queue) {
        for (const to of paths[from]) {
          assert.ok(paths[to].includes(from));
          const dx = Math.abs(from % n - to % n);
          const dy = Math.abs(Math.floor(from / n) - Math.floor(to / n));
          assert.equal(dx + dy, 1);
          if (steps.has(to)) continue;
          steps.set(to, steps.get(from) + 1);
          queue.push(to);
        }
      }
      assert.equal(steps.size, n * n);
      assert.equal(paths.flat().length, 2 * (n * n - 1));
      assert.equal(steps.get(goal), distance);
      assert.equal(distance, Math.max(...steps.values()));
    }
  }
});

// Solve independently using bit masks for the four rows, columns and boxes.
function solutions(puzzle) {
  const masks = Array(12).fill(0);
  const board = [];
  const answers = [];
  function solve(i) {
    if (i === 16) { answers.push([...board]); return; }
    const row = Math.floor(i / 4), col = i % 4;
    const unit = [row, 4 + col, 8 + 2 * (row >> 1) + (col >> 1)];
    for (const d of puzzle[i] ? [puzzle[i]] : [1, 2, 3, 4]) {
      if (unit.some(u => masks[u] & (1 << d))) continue;
      for (const u of unit) masks[u] |= 1 << d;
      board.push(d);
      solve(i + 1);
      board.pop();
      for (const u of unit) masks[u] ^= 1 << d;
    }
  }
  solve(0);
  return answers;
}

test('every silk Sudoku puzzle has eight blanks and exactly one valid answer', () => {
  for (let run = 0; run < 64; run++) {
    const { puzzle, solution, blanks } = makeSudoku();
    assert.equal(blanks, 8);
    assert.equal(puzzle.filter(v => !v).length, blanks);
    assert.deepEqual(solutions(puzzle), [solution]);
  }
});

test('tiger always uses a free tile, takes an immediate win and can be beaten with a fork', () => {
  const board = [1, 1, 0, 2, 2, 0, 1, 0, 0];
  assert.equal(tigerMove(board), 5);
  assert.deepEqual(board, [1, 1, 0, 2, 2, 0, 1, 0, 0]);
  const fork = [1, 0, 1, 0, 2, 0, 1, 0, 2];
  const move = tigerMove(fork);
  assert.equal(fork[move], 0);
  fork[move] = 2;
  assert.equal(winningLine(fork, 2), undefined);
  fork[move === 1 ? 3 : 1] = 1;
  assert.ok(winningLine(fork, 1));
  assert.deepEqual(winningLine([1,0,0,0,1,0,0,0,1], 1), [0,4,8]);
  assert.deepEqual(winningLine([0,0,2,0,2,0,2,0,0], 2), [2,4,6]);
});

// Exercise the two memory games through their public mount interface, using
// a small event queue instead of real timers or a browser dependency.
function mountMemory(id) {
  const queue = [], results = [], flashes = [];
  const element = id => ({
    dataset: { mind: id },
    classList: {
      add(name) { if (name === 'mind-lit') flashes.push(id); },
      remove() {},
    },
    setAttribute() {},
    closest() { return this; },
  });
  const dots = { children: Array.from({ length: 6 }, () => element()) };
  const root = {
    set innerHTML(html) {
      this.tiles = [...html.matchAll(/data-mind="(\d+)"/g)].map(m => element(Number(m[1])));
    },
    querySelectorAll() { return this.tiles; },
    querySelector(selector) {
      if (selector === '.mind-dots') return dots;
      const tile = selector.match(/data-mind="(\d+)"/);
      return tile ? this.tiles[Number(tile[1])] : element();
    },
  };
  const api = {
    after(fn) { queue.push(fn); },
    on(el, type, fn) { el[type] = fn; },
    finish(won, score) { results.push({ won, score }); },
    sound() {},
    status() {},
  };
  mindGames.find(game => game.id === id).mount(root, api);
  function drain() {
    for (let i = 0; queue.length; i++) {
      assert.ok(i < 100);
      queue.shift()();
    }
    return flashes.splice(0);
  }
  return { root, results, drain, tap: index => root.click({ target: root.tiles[index] }) };
}

test('five rhythms extend the same melody, ignore early and late taps, and finish only once', () => {
  const { results, drain, tap } = mountMemory('sequence');
  let previous = [];
  for (let round = 0; round < 5; round++) {
    tap(3);
    const melody = drain().slice(-(round + 2));
    assert.equal(melody.length, round + 2);
    assert.deepEqual(melody.slice(0, previous.length), previous);
    for (const note of melody) tap(note);
    previous = melody;
  }
  tap(2);
  drain();
  assert.deepEqual(results, [{ won:true, score:560 }]);
});

test('a missed rhythm repeats exactly once before running out of hearts', () => {
  const { results, drain, tap } = mountMemory('sequence');
  const melody = drain();
  tap((melody[0] + 1) % 4);
  assert.deepEqual(drain(), melody);
  tap((melody[0] + 1) % 4);
  drain();
  assert.equal(results.length, 1);
  assert.equal(results[0].won, false);
});

test('odd one out has one different character per board and grows from 9 to 25 tiles', () => {
  const { root, results, drain, tap } = mountMemory('odd');
  for (const total of [9, 9, 16, 16, 25, 25]) {
    assert.equal(root.tiles.length, total);
    const art = root.tiles.map(el => el.innerHTML);
    const unique = art.filter(sprite => art.indexOf(sprite) === art.lastIndexOf(sprite));
    assert.equal(new Set(art).size, 2);
    assert.equal(unique.length, 1);
    tap(art.indexOf(unique[0]));
    tap(0);
    drain();
  }
  assert.deepEqual(results, [{ won:true, score:660 }]);
});
