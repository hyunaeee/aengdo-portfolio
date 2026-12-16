import test from 'node:test';
import assert from 'node:assert/strict';
import { applyAction, createInitialState, ITEM_CHAINS } from '../src/game.js';
import { matches, matchingCells, nextHint, requirements } from '../src/guide.js';

const NOW = 1_800_000_000_000;
const knot = level => ({ chain: 'maedeup', level });
const need = (level, quantity = 1) => ({ ...knot(level), quantity });
const crate = { ...knot(0), generator: true };

function scenario(items, goals, inventory = []) {
  const state = createInitialState(NOW);
  state.board.fill(null);
  state.board.splice(0, items.length, ...items);
  state.orders = [{ ...state.orders[0], requirements: goals }];
  state.inventory = inventory;
  return state;
}

test('matching tiles exclude crates, empty slots and the selection itself across all chains', () => {
  for (const { id, items } of ITEM_CHAINS) {
    const piece = { chain: id, level: 0 };
    const board = [piece, null, { ...piece, generator: true }, { ...piece }, { ...piece, level: 1 }, { ...piece }];
    assert.deepEqual(matchingCells(board, 0), [3, 5]);
    assert.deepEqual(matchingCells(board, 1), []);
    assert.deepEqual(matchingCells(board, 2), []);
    const last = { ...piece, level: items.length - 1 };
    assert.equal(matches(last, { ...last }), true);
    assert.deepEqual(matchingCells([last, { ...last }], 0), []);
  }
  assert.equal(matches(knot(1), { chain: 'tea', level: 1 }), false);
  assert.equal(matches(knot(0), crate), false);
  assert.equal(matches(null, null), false);
});

test('repeated targets are summed by chain and level without changing the order', () => {
  const tea = { chain: 'tea', level: 1, quantity: 1 };
  const order = { requirements: [need(1), tea, need(2), need(1, 2)] };
  const original = structuredClone(order);
  const grouped = requirements(order);
  assert.deepEqual(grouped, [need(1, 3), tea, need(2)]);
  grouped[0].quantity = 5;
  assert.deepEqual(order, original);
});

test('general hints prioritize delivery, while a specific order gets a playable merge without spending energy', () => {
  const state = createInitialState(NOW);
  const before = structuredClone(state);
  assert.deepEqual(nextHint(state), { kind: 'deliver', orderId: state.orders[0].id });
  const target = state.orders[1].requirements[0];
  const hint = nextHint(state, target);
  assert.deepEqual(hint, { kind: 'merge', cells: [6, 13], item: state.board[6] });
  assert.deepEqual(state, before);
  const [from, to] = hint.cells;
  const result = applyAction(state, { type: 'move', from, to }, NOW);
  assert.equal(result.ok, true);
  assert.equal(matches(result.state.board[to], target), true);
  assert.equal(result.state.energy, before.energy);
});

test('duplicate requirements need two pieces and show only their actual board locations', () => {
  const state = scenario([crate, knot(0)], [need(0), need(0)]);
  const [target] = requirements(state.orders[0]);
  assert.deepEqual(nextHint(state), { kind: 'generate', cells: [0], item: need(0, 2) });
  state.board[3] = knot(0);
  assert.deepEqual(nextHint(state, target), { kind: 'found', cells: [1, 3], item: target });
  assert.equal(nextHint(state).kind, 'deliver');
});

test('the closest lower pair wins over extra levels, unrelated pairs and lower stages', () => {
  const tea = { chain: 'tea', level: 3 };
  const state = scenario([knot(0), knot(0), knot(5), knot(5), tea, tea, knot(2), knot(2)], [need(4)]);
  assert.deepEqual(nextHint(state), { kind: 'merge', cells: [6, 7], item: knot(2) });
});

test('hints preserve requested pieces and permit a merge when enough extras exist', () => {
  const state = scenario([crate, knot(1), knot(1), knot(1)], [need(1), need(1), need(2)]);
  assert.equal(nextHint(state).kind, 'generate');
  state.board[4] = knot(1);
  assert.equal(nextHint(state).kind, 'merge');
  state.orders = [{ ...state.orders[0], requirements: [need(1, 3)] }];
  assert.equal(nextHint(state, need(2)).kind, 'generate');
});

test('an exact item in storage takes priority over merging or spending energy', () => {
  const state = scenario([crate, knot(1), knot(1)], [need(2)], [knot(3), knot(2)]);
  assert.deepEqual(nextHint(state), { kind: 'storage', index: 1, item: need(2) });
  state.energy = 0;
  assert.equal(nextHint(state).kind, 'storage');
});

test('storage can supply one or both halves of a lower pair before an energy refill', () => {
  const state = scenario([crate, knot(0)], [need(2)], [knot(4), knot(0)]);
  state.energy = 0;
  assert.deepEqual(nextHint(state), { kind: 'storage', index: 1, item: knot(0) });
  state.board[1] = null;
  assert.deepEqual(nextHint(state), { kind: 'energy' });
  state.inventory.push(knot(0));
  assert.deepEqual(nextHint(state), { kind: 'storage', index: 1, item: knot(0) });
});

test('a full board favors a safe merge or delivery over a blocked retrieval', () => {
  const state = scenario([], [need(1)], [knot(1)]);
  state.board.fill(knot(5));
  assert.deepEqual(nextHint(state), { kind: 'full' });
  state.board[0] = { chain: 'tea', level: 2 };
  state.board[1] = { ...state.board[0] };
  assert.deepEqual(nextHint(state), { kind: 'merge', cells: [0, 1], item: state.board[0] });
  state.board[2] = knot(1);
  assert.equal(nextHint(state, need(0)).kind, 'deliver');
});

test('the final slot stays free when both halves are stored until another pair frees room', () => {
  const state = scenario([], [need(2)], [knot(1), knot(1)]);
  state.board.fill(knot(5));
  state.board[0] = null;
  assert.deepEqual(nextHint(state), { kind: 'full' });
  state.board[1] = { chain: 'tea', level: 1 };
  state.board[2] = { ...state.board[1] };
  assert.deepEqual(nextHint(state), { kind: 'merge', cells: [1, 2], item: state.board[1] });
  state.board[2] = knot(1);
  assert.deepEqual(nextHint(state), { kind: 'storage', index: 0, item: knot(1) });
});

test('retrieving a pair must leave the pieces reserved for the current order', () => {
  const state = scenario([crate, knot(1)], [need(1), need(2)], [knot(1)]);
  assert.equal(nextHint(state).kind, 'generate');
  state.inventory.push(knot(1));
  assert.deepEqual(nextHint(state), { kind: 'storage', index: 0, item: knot(1) });
});

test('modern items without a matching crate route to the workshop when energy is available', () => {
  const state = scenario([crate], [{ chain: 'tech', level: 2, quantity: 1 }]);
  state.xp = 1000;
  assert.deepEqual(nextHint(state), { kind: 'workshop', chain: 'tech' });
  state.energy = 0;
  assert.deepEqual(nextHint(state), { kind: 'energy' });
});
