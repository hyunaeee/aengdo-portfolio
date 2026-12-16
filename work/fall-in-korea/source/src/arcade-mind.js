import { tx, animalName } from './i18n.js';
import { characterArt, itemArt, uiSprite, icon } from './art-v4.js';

const range = n => Array.from({ length: n }, (_, i) => i);
const pick = values => values[Math.floor(Math.random() * values.length)];
function shuffled(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const lives = n => '♥'.repeat(n);
const tiles = n => range(n).map(i => `<button type="button" data-mind="${i}"></button>`).join('');
function bindTiles(root, api, play) {
  api.on(root, 'click', e => {
    const tile = e.target.closest('[data-mind]');
    if (tile && !tile.disabled) play(Number(tile.dataset.mind));
  });
}

function sequence(root, api) {
  const friends = [0, 1, 7, 4];
  const tune = [pick(range(4))];
  let round = 0, hearts = 2, index = 0, listening = true, replay = true;
  root.innerHTML = `<div class="mind-wrap mind-sequence">
    <div class="mind-cue"><span aria-live="polite"></span>
      <button type="button" aria-label="${tx('한 번 더 듣기', 'Replay once')}">${icon('undo')}</button></div>
    <div class="mind-tiles">${tiles(4)}</div><div class="mind-dots"></div></div>`;
  const controls = [...root.querySelectorAll('[data-mind]')];
  const repeat = root.querySelector('.mind-cue button');
  const cue = root.querySelector('.mind-cue span');
  const dots = root.querySelector('.mind-dots');
  controls.forEach((el, i) => {
    el.innerHTML = characterArt(friends[i]) + `<b>${i + 1}</b>`;
    el.setAttribute('aria-label', (i + 1) + ' ' + animalName(friends[i]));
  });
  function status() { api.status(round, 5, lives(hearts)); }
  function show(step) {
    if (step === tune.length) {
      listening = false;
      repeat.disabled = !replay;
      controls.forEach(el => el.disabled = false);
      cue.textContent = tx('내 차례!', 'Your turn!');
      return;
    }
    const tile = controls[tune[step]];
    tile.classList.add('mind-lit');
    cue.textContent = (step + 1) + ' · ' + animalName(friends[tune[step]]);
    api.sound('generate');
    api.after(() => {
      tile.classList.remove('mind-lit');
      api.after(() => show(step + 1), 175);
    }, 520 - round * 25);
  }
  function start(extend) {
    index = 0;
    listening = true;
    if (extend) tune.push(pick(range(4).filter(i => i !== tune.at(-1))));
    controls.forEach(el => el.disabled = true);
    cue.textContent = tx('잘 봐요', 'Watch');
    repeat.disabled = true;
    dots.innerHTML = '<i></i>'.repeat(tune.length);
    status();
    api.after(() => show(0), 700);
  }
  api.on(repeat, 'click', () => {
    if (listening || !replay) return;
    replay = false;
    start(false);
  });
  function play(i) {
    if (listening) return;
    const correct = tune[index] === i;
    const effect = correct ? 'mind-lit' : 'mind-miss';
    controls[i].classList.add(effect);
    api.after(() => controls[i].classList.remove(effect), 185);
    if (correct) {
      dots.children[index++].classList.add('mind-filled');
      api.sound('merge');
      if (index < tune.length) return;
      round++;
      cue.textContent = tx('정답!', 'Perfect!');
    } else {
      hearts--;
      cue.textContent = tx('아쉬워요!', 'Oops!');
    }
    listening = true;
    repeat.disabled = true;
    status();
    api.after(() => {
      if (round === 5 || !hearts) api.finish(round === 5, round * 100 + hearts * 25 + Number(replay) * 10);
      else start(correct);
    }, 550);
  }
  bindTiles(root, api, play);
  api.on(root, 'keydown', e => { if (!e.repeat && /^[1-4]$/.test(e.key)) play(Number(e.key) - 1); });
  start(true);
}

function odd(root, api) {
  let round = 0, hearts = 3, answer, wait = false, size;
  const friends = shuffled(range(15));
  const status = () => api.status(round, 6, lives(hearts));
  function start() {
    size = 3 + Math.floor(round / 2);
    answer = pick(range(size * size));
    root.innerHTML = `<div class="mind-wrap mind-odd"><div class="mind-tiles" style="--mind-n:${size}">${tiles(size * size)}</div></div>`;
    root.querySelectorAll('[data-mind]').forEach((el, i) => {
      const friend = friends[round * 2 + Number(i === answer)];
      el.innerHTML = characterArt(friend);
      el.setAttribute('aria-label', `${Math.floor(i / size) + 1}, ${i % size + 1} · ${animalName(friend)}`);
    });
    wait = false;
    status();
  }
  bindTiles(root, api, i => {
    if (wait) return;
    wait = true;
    const tile = root.querySelector(`[data-mind="${i}"]`);
    tile.disabled = true;
    if (i === answer) {
      tile.classList.add('mind-lit');
      api.sound('merge');
      round++;
    } else {
      tile.classList.add('mind-miss');
      hearts--;
    }
    status();
    if (!hearts) root.querySelector(`[data-mind="${answer}"]`).classList.add('mind-lit');
    api.after(() => {
      if (round === 6 || !hearts) api.finish(round === 6, round * 100 + hearts * 20);
      else if (i === answer) start();
      else wait = false;
    }, hearts ? 410 : 1000);
  });
  start();
}

// Neighbours are adjacent cells linked by an open passage. A randomized
// spanning tree has one route to every room, including the farthest leaf.
export function makeMaze(n) {
  const paths = range(n * n).map(() => []);
  const stack = [0];
  let goal = 0, distance = 0;
  while (stack.length) {
    const cell = stack.at(-1);
    const candidates = [cell - n, cell + n, cell - 1, cell + 1].filter(i =>
      i > 0 && i < paths.length && !paths[i].length &&
      (i % n === cell % n || Math.floor(i / n) === Math.floor(cell / n)));
    if (!candidates.length) { stack.pop(); continue; }
    const next = pick(candidates);
    paths[cell].push(next);
    paths[next].push(cell);
    stack.push(next);
    if (stack.length - 1 > distance) { goal = next; distance = stack.length - 1; }
  }
  return { paths, goal, distance };
}

function maze(root, api) {
  const keys = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'];
  const labels = [tx('왼쪽', 'Left'), tx('위', 'Up'), tx('아래', 'Down'), tx('오른쪽', 'Right')];
  const turns = [180, -90, 90, 0];
  let round = 0, steps = 0, optimal = 0, n, course, path, room, grid, buttons, pointer = null, locked;
  const status = () => api.status(round, 2, steps + tx(' 걸음', ' steps'));
  function update() {
    const here = path.at(-1);
    for (let i = 0; i < room.length; i++) {
      room[i].classList.toggle('mind-next', course.paths[here].includes(i));
      room[i].classList.toggle('mind-trail', path.includes(i));
      room[i].innerHTML = i === here ? characterArt(7) : i === course.goal ? uiSprite('chest') : '';
    }
    buttons.forEach((btn, i) => btn.disabled = locked || !course.paths[here].includes(here + [-1, -n, n, 1][i]));
    status();
  }
  function start() {
    n = round ? 7 : 5;
    course = makeMaze(n);
    optimal += course.distance;
    path = [0];
    locked = false;
    root.innerHTML = `<div class="mind-wrap mind-maze">
      <div tabindex="0" aria-label="${tx('미로 · 화살표로 이동', 'Maze · use arrow keys')}" class="mind-tiles" style="--mind-n:${n}">
        ${course.paths.map((adj, i) => `<div class="mind-room" style="border-right-width:${i % n === n - 1 || adj.includes(i + 1) ? 0 : 3}px;border-bottom-width:${i >= n * (n - 1) || adj.includes(i + n) ? 0 : 3}px"></div>`).join('')}
      </div>
      <div class="mind-keys">${labels.map((name, i) => `<button type="button" aria-label="${name}" data-mind="${i}" style="--mind-turn:${turns[i]}deg">${icon('arrow')}</button>`).join('')}</div></div>`;
    room = root.querySelectorAll('.mind-room');
    grid = root.querySelector('.mind-tiles');
    buttons = root.querySelectorAll('[data-mind]');
    update();
  }
  function move(to) {
    if (locked || !course.paths[path.at(-1)].includes(to)) return;
    steps++;
    if (to === path.at(-2)) path.pop();
    else path.push(to);
    if (to === course.goal) { locked = true; round++; pointer = null; }
    update();
    api.sound(locked ? 'reward' : 'generate');
    if (locked) {
      room[to].classList.add('mind-lit');
      api.after(() => round === 2 ? api.finish(true, Math.max(100, 1000 - (steps - optimal) * 5)) : start(), 650);
    }
  }
  function step(i) { move(path.at(-1) + [-1, -n, n, 1][i]); }
  function trace(e) {
    const rect = grid.getBoundingClientRect();
    const scale = rect.width / grid.offsetWidth;
    const x = Math.floor(((e.clientX - rect.left) / scale - grid.clientLeft) * n / grid.clientWidth);
    const y = Math.floor(((e.clientY - rect.top) / scale - grid.clientTop) * n / grid.clientHeight);
    if (x < 0 || x >= n || y < 0 || y >= n) return;
    // A quick swipe may cross several rooms in a single pointer event.
    // Walk the intervening straight passage, stopping at the first wall.
    const here = path.at(-1);
    const delta = x + n * y - here;
    const stride = x === here % n ? n : y === Math.floor(here / n) ? 1 : 0;
    if (!stride || (e.type === 'pointerdown' && Math.abs(delta) !== stride)) return;
    for (let step = stride; step <= Math.abs(delta); step += stride) {
      const next = here + Math.sign(delta) * step;
      move(next);
      if (locked || path.at(-1) !== next) break;
    }
  }
  bindTiles(root, api, step);
  api.on(root, 'keydown', e => { if (keys.includes(e.key)) { e.preventDefault(); step(keys.indexOf(e.key)); } });
  api.on(root, 'pointerdown', e => {
    if (locked || pointer !== null || !grid.contains(e.target) || e.button !== 0) return;
    pointer = e.pointerId;
    grid.setPointerCapture(pointer);
    trace(e);
  });
  api.on(root, 'pointermove', e => { if (pointer === e.pointerId) trace(e); });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    api.on(root, name, e => { if (pointer === e.pointerId) pointer = null; });
  }
  start();
}

const sameUnit = (a, b) => a % 4 === b % 4 || Math.floor(a / 4) === Math.floor(b / 4) ||
  (Math.floor(a / 8) === Math.floor(b / 8) && Math.floor(a % 4 / 2) === Math.floor(b % 4 / 2));
const digits = [1, 2, 3, 4];
function unique(board) {
  const i = board.indexOf(0);
  if (i < 0) return 1;
  let total = 0;
  for (const d of digits) {
    if (board.some((v, j) => v === d && sameUnit(i, j))) continue;
    board[i] = d;
    total += unique(board);
    board[i] = 0;
    if (total > 1) break;
  }
  return total;
}

export function makeSudoku() {
  const numbers = shuffled(digits);
  const groups = () => shuffled([0, 2]).flatMap(i => shuffled([i, i + 1]));
  const cols = groups();
  const solution = groups().flatMap(r => cols.map(c => numbers[(2 * r + Math.floor(r / 2) + c) % 4]));
  const puzzle = [...solution];
  let blanks = 0;
  for (const i of shuffled(range(16))) {
    puzzle[i] = 0;
    if (unique(puzzle) !== 1) puzzle[i] = solution[i];
    else if (++blanks === 8) break;
  }
  return { puzzle, solution, blanks };
}

function sudoku(root, api) {
  const { puzzle, solution, blanks } = makeSudoku();
  const fixed = [...puzzle];
  let selected = puzzle.indexOf(0), hearts = 3, score = 0, wait = false;
  root.innerHTML = `<div class="mind-wrap mind-sudoku">
    <div class="mind-tiles">${tiles(16)}</div>
    <div class="mind-keys">${digits.map(d => `<button type="button" data-mind="${d + 15}">${d}</button>`).join('')}</div></div>`;
  const cells = [...root.querySelectorAll('[data-mind]')];
  function render() {
    api.status(score, blanks, lives(hearts));
    cells.slice(0, 16).forEach((cell, i) => {
      cell.textContent = puzzle[i] || '';
      cell.disabled = Boolean(puzzle[i]);
      cell.setAttribute('aria-label', `${Math.floor(i / 4) + 1}, ${i % 4 + 1} · ${puzzle[i] || tx('빈칸', 'Blank')}`);
      cell.setAttribute('aria-pressed', String(i === selected));
      cell.classList.toggle('mind-fixed', Boolean(fixed[i]));
      cell.classList.toggle('mind-peer', selected >= 0 && sameUnit(selected, i));
    });
    digits.forEach(d => cells[d + 15].disabled = puzzle.filter(v => v === d).length === 4);
  }
  function play(i) {
    if (wait || selected < 0) return;
    if (i < 16) { if (!puzzle[i]) { selected = i; render(); } return; }
    if (solution[selected] !== i - 15) {
      wait = true;
      hearts--;
      cells[selected].classList.add('mind-miss');
      api.after(() => {
        cells[selected].classList.remove('mind-miss');
        if (!hearts) api.finish(false, score * 100);
        else wait = false;
      }, 440);
    } else {
      puzzle[selected] = solution[selected];
      score++;
      api.sound('merge');
      selected = puzzle.indexOf(0);
      if (selected < 0) api.after(() => api.finish(true, score * 100 + hearts * 30), 550);
    }
    render();
  }
  bindTiles(root, api, play);
  api.on(root, 'keydown', e => { if (!e.repeat && /^[1-4]$/.test(e.key)) play(Number(e.key) + 15); });
  render();
}

const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
export function winningLine(board, mark) {
  return lines.find(line => line.every(i => board[i] === mark));
}
export function tigerMove(board) {
  const empty = range(9).filter(i => !board[i]);
  const complete = mark => empty.find(i => {
    const copy = [...board];
    copy[i] = mark;
    return winningLine(copy, mark);
  });
  const win = complete(2);
  if (win !== undefined) return win;
  const block = complete(1);
  if (block !== undefined && Math.random() < .8) return block;
  if (!board[4] && Math.random() < .55) return 4;
  return pick(empty);
}

function trio(root, api) {
  let board, cells, waiting, draws = 0;
  function start() {
    board = Array(9).fill(0);
    waiting = false;
    root.innerHTML = `<div class="mind-wrap mind-trio">
      <div class="mind-cue"><span>${characterArt(0)}${tx('나', 'You')}</span><span aria-live="polite"></span><span>${characterArt(1)}${tx('호랑이', 'Tiger')}</span></div>
      <div class="mind-tiles">${tiles(9)}</div></div>`;
    cells = root.querySelectorAll('[data-mind]');
    cells.forEach((el, i) => el.setAttribute('aria-label', String(i + 1)));
    turn(tx('내 차례', 'Your turn'));
    api.status(0, 1, tx('삼목', '3 in a row'));
  }
  function turn(text) { root.querySelector('.mind-cue span:nth-child(2)').textContent = text; }
  function markAt(i, mark) {
    board[i] = mark;
    const cell = cells[i];
    cell.disabled = true;
    cell.innerHTML = characterArt(mark - 1);
    cell.setAttribute('aria-label', (i + 1) + ' ' + animalName(mark - 1));
    cell.classList.add(mark === 1 ? 'mind-you' : 'mind-tiger');
    api.sound(mark === 1 ? 'merge' : 'generate');
    const line = winningLine(board, mark);
    if (line) {
      line.forEach(j => cells[j].classList.add('mind-lit'));
      const won = mark === 1;
      api.status(won ? 1 : 0, 1);
      turn(won ? tx('승리!', 'You win!') : tx('호랑이 승!', 'Tiger wins!'));
      api.after(() => api.finish(won, won ? 600 + board.filter(v => !v).length * 50 : draws * 50), 820);
    } else if (!board.includes(0)) {
      draws++;
      turn(tx('무승부', 'Draw'));
      api.after(() => draws < 3 ? start() : api.finish(false, draws * 50), 1100);
    } else if (mark === 1) {
      turn(tx('호랑이 차례', 'Tiger’s turn'));
      api.after(() => markAt(tigerMove(board), 2), 520);
    } else {
      waiting = false;
      turn(tx('내 차례', 'Your turn'));
    }
  }
  bindTiles(root, api, i => {
    if (!waiting && !board[i]) { waiting = true; markAt(i, 1); }
  });
  start();
}

export const mindGames = [
  { id:'sequence', name:'풍물 장단', nameEn:'Festival Rhythm', art:() => characterArt(4), mount:sequence,
    help:'빛난 순서대로 친구들을 눌러 다섯 장단을 완성해요.', helpEn:'Tap the friends in the order they light up for five rounds.' },
  { id:'odd', name:'숨은 친구', nameEn:'Odd One Out', art:() => characterArt(5), mount:odd,
    help:'여섯 번, 혼자만 다른 친구를 찾아요.', helpEn:'Find the one different friend in each of six rounds.' },
  { id:'maze', name:'달토끼 미로', nameEn:'Moon Rabbit Maze', art:() => characterArt(7), mount:maze,
    help:'길을 따라 끌거나 화살표를 눌러 보물 상자 두 개를 찾아요.', helpEn:'Trace the path or use the arrows to reach both treasure chests.' },
  { id:'sudoku', name:'색동 스도쿠', nameEn:'Silk Sudoku', art:() => itemArt({ chain:'bojagi', level:3 }), mount:sudoku,
    help:'빈칸과 숫자를 눌러 가로, 세로, 네모 구역마다 1~4를 한 번씩 채워요.', helpEn:'Tap a blank and a digit to use 1–4 once in each row, column and box.' },
  { id:'trio', name:'까치와 호랑이', nameEn:'Magpie vs. Tiger', art:() => characterArt(1), mount:trio,
    help:'호랑이보다 먼저 까치 셋을 가로, 세로, 대각선 한 줄로 놓아요.', helpEn:'Place three magpies in a row, column or diagonal before Tiger does.' },
];
