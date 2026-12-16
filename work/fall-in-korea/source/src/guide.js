import { ITEM_CHAINS, canFulfillOrder } from './game.js';

export const matches = (left, right) => Boolean(left && right && !left.generator &&
  !right.generator && left.chain === right.chain && left.level === right.level);

export function requirements(order) {
  const grouped = new Map();
  for (const item of order.requirements) {
    const key = item.chain + ':' + item.level;
    const current = grouped.get(key);
    if (current) current.quantity += item.quantity;
    else grouped.set(key, { ...item });
  }
  return [...grouped.values()];
}

const count = (board, item) => board.filter(cell => matches(cell, item)).length;

// Reserve the pieces that are already needed in this order. A hint must
// never spend energy, move an item, or turn a deliverable order into work.
function closestPair(board, target, reserved = []) {
  const seen = new Map();
  let best = null;
  board.forEach((item, index) => {
    if (!item || item.generator || item.level === 5) return;
    if (target && (target.chain !== item.chain || target.level <= item.level)) return;
    const key = item.chain + ':' + item.level;
    const cells = seen.get(key) || [];
    cells.push(index);
    seen.set(key, cells);
    if (cells.length < 2 || (best && item.level <= best.item.level)) return;
    if (reserved.some(req => matches(item, req) && count(board, item) < req.quantity + 2)) return;
    best = { kind: 'merge', cells: cells.slice(-2), item };
  });
  return best;
}

export function nextHint(state, requested = null) {
  const { board, orders, inventory } = state;
  if (!requested) {
    const order = orders.find(o => canFulfillOrder(state, o));
    if (order) return { kind: 'deliver', orderId: order.id };
  }
  const groups = orders.map(requirements);
  const targets = requested ? [requested] : groups.flat().filter(req => count(board, req) < req.quantity);
  const reserved = groups.flat();
  const room = board.filter(cell => cell === null).length;
  for (const target of targets) {
    const cells = board.flatMap((cell, i) => matches(cell, target) ? [i] : []);
    if (cells.length >= (target.quantity || 1)) return { kind: 'found', cells, item: target };
    const stored = inventory.findIndex(item => matches(item, target));
    if (room && stored >= 0) return { kind: 'storage', index: stored, item: target };
    const pair = closestPair(board, target, reserved);
    if (pair) return pair;
  }
  if (!room) {
    const order = orders.find(o => canFulfillOrder(state, o));
    return order ? { kind: 'deliver', orderId: order.id } : closestPair(board, null, reserved) || { kind: 'full' };
  }
  const target = targets[0];
  if (!target) return closestPair(board, null) || { kind: 'choose' };
  // Two lower-level pieces can also be split between the board and storage.
  const spare = item => count(board, item) - Math.max(0, ...reserved.filter(req => matches(req, item)).map(req => req.quantity));
  const stored = inventory.findIndex(item => {
    if (item.chain !== target.chain || item.level >= target.level) return false;
    const needed = 2 - spare(item);
    return needed > 0 && needed <= room && count(inventory, item) >= needed;
  });
  if (stored >= 0) return { kind: 'storage', index: stored, item: inventory[stored] };
  if (room === 1 && target.level > 0 && !board.some(item =>
    item && !item.generator && item.chain === target.chain && item.level === 0 && spare(item) > 0)) {
    return closestPair(board, null, reserved) || { kind: 'full' };
  }
  if (!state.energy) return { kind: 'energy' };
  const index = board.findIndex(item => item?.generator && item.chain === target.chain);
  return index < 0 ? { kind: 'workshop', chain: target.chain } : { kind: 'generate', cells: [index], item: target };
}

export function matchingCells(board, index) {
  const item = board[index];
  if (!item || item.generator || item.level >= ITEM_CHAINS.find(c => c.id === item.chain).items.length - 1) return [];
  return board.flatMap((cell, i) => i !== index && matches(item, cell) ? [i] : []);
}
