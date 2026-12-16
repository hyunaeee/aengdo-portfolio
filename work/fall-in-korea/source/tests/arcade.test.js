import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCADE_IDS, ARCADE_COINS, ARCADE_XP, applyAction, createInitialState, canHydrateState,
  hydrateState, refreshTravel,
} from '../src/game.js';
import { arcadeGames, getGame, arcadePanel, mountRound } from '../src/arcade.js';
import { setLanguage, esc } from '../src/i18n.js';

const NOW = Date.parse('2026-12-16T23:59:59.999Z');
const TOMORROW = NOW + 1;
const initial = () => createInitialState(NOW);
const finish = (id, score, won = true) => ({ type: 'arcadeFinish', id, score, won });
function play(state, action, now = NOW) {
  const result = applyAction(state, action, now);
  assert.equal(result.ok, true, result.message || action.type);
  const save = JSON.stringify(result.state);
  assert.equal(canHydrateState(save, now), true);
  assert.deepEqual(hydrateState(save, now), result.state);
  return result;
}

test('all 18 arcade games pay once per day and retain personal bests on replays', () => {
  assert.equal(ARCADE_IDS.length, 18);
  assert.deepEqual([ARCADE_COINS, ARCADE_XP], [15, 5]);
  const start = initial();
  let state = start;
  for (const id of ARCADE_IDS) {
    const lost = play(state, finish(id, 17, false));
    assert.equal(lost.event.paid, false);
    assert.equal(lost.state.travel.arcade.best[id], 17);
    assert.equal(lost.state.travel.arcade.wins.includes(id), false);
    const won = play(lost.state, finish(id, 30));
    assert.equal(won.event.paid, true);
    assert.equal(won.event.coins, ARCADE_COINS);
    assert.equal(won.event.xp, ARCADE_XP);
    const better = play(hydrateState(JSON.stringify(won.state), NOW), finish(id, 60));
    const worse = play(better.state, finish(id, 50));
    for (const replay of [better, worse]) {
      assert.equal(replay.event.paid, false);
      assert.equal(replay.state.travel.arcade.best[id], 60);
      assert.equal(replay.state.coins, state.coins + ARCADE_COINS);
      assert.equal(replay.state.xp, state.xp + ARCADE_XP);
    }
    state = worse.state;
  }
  assert.deepEqual(state.travel.arcade.wins, ARCADE_IDS);
  assert.equal(state.energy, start.energy);
  assert.deepEqual(state.board, start.board);
  assert.deepEqual(start.travel.arcade, { best: {}, wins: [] });
});

test('arcade prize counters saturate and the recorded payment matches the actual increase', () => {
  const capped = { ...initial(), coins: 999999998, xp: 999999999 };
  const { state, event } = play(capped, finish('jump', 999999));
  assert.deepEqual([state.coins, state.xp], [1000000000, 1000000000]);
  assert.deepEqual([event.coins, event.xp], [2, 1]);
  assert.equal(state.travel.arcade.best.jump, 999999);
});

test('invalid arcade IDs, classic game submissions and malformed scores cannot pay out', () => {
  const state = initial();
  for (const action of [
    ...['memory','yut','unknown',null,{},4].map(id => finish(id, 1)),
    ...[-1,0.5,1000000,NaN,Infinity,null,'100'].map(score => finish('match', score)),
    ...[0,1,'true',null].map(won => finish('match', 42, won)),
  ]) {
    const result = applyAction(state, action, NOW);
    assert.equal(result.ok, false);
    assert.deepEqual(result.state, state);
  }
  for (const arcade of [
    null, { best: [], wins: [] }, { best: { match: -1 }, wins: [] },
    { best: { jump: 1000000 }, wins: [] }, { best: { unknown: 1 }, wins: [] },
    { best: {}, wins: ['match'] }, { best: { jump: 100 }, wins: ['jump','jump'] },
    { best: { memory: 100 }, wins: ['memory'] },
  ]) {
    assert.equal(canHydrateState({ ...state, travel: { ...state.travel, arcade } }, NOW), false);
  }
});

test('pre-arcade v4 saves preserve completed Yut prizes and partial walks', () => {
  for (const completed of [false, true]) {
    const state = { ...initial(), coins: 373, xp: 152 };
    delete state.travel.arcade;
    state.travel.yut = { position: completed ? 12 : 8, lastRoll: 4, rolls: completed ? 3 : 2, completed };
    const save = JSON.stringify(state);
    assert.equal(canHydrateState(save, NOW), true);
    const upgraded = hydrateState(save, NOW);
    assert.deepEqual(upgraded.travel.arcade, { best: {}, wins: [] });
    assert.deepEqual(upgraded.travel.yut, { ...state.travel.yut, rewarded: completed });
    assert.deepEqual(upgraded.board, state.board);
    assert.deepEqual([upgraded.coins, upgraded.xp], [373, 152]);
    assert.equal(applyAction(upgraded, { type: 'yutRestart' }, NOW).ok, completed);
    let next = completed ? play(upgraded, { type: 'yutRestart' }).state : upgraded;
    while (!next.travel.yut.completed) next = play(next, { type: 'rollYut' }).state;
    assert.equal(next.coins, upgraded.coins + (completed ? 0 : 80));
  }
});

function walk(state, now = NOW) {
  for (let n = 0; n < 12 && !state.travel.yut.completed; n++) {
    state = play(state, { type: 'rollYut' }, now).state;
  }
  assert.equal(state.travel.yut.completed, true);
  return state;
}

function pairs(state) {
  state = play(state, { type: 'memoryStart' }).state;
  const cards = state.travel.memory.cards;
  for (const value of new Set(cards)) {
    for (const [index, card] of cards.entries()) {
      if (card === value) state = play(state, { type: 'memoryFlip', index }).state;
    }
  }
  assert.ok(state.travel.memory.completed);
  return state;
}

test('classic replays can improve Yut scores without repeating coins or XP', t => {
  const start = initial();
  const rng = t.mock.method(Math, 'random', () => 0);
  const first = walk(start);
  assert.equal(first.travel.arcade.best.yut, 550);
  assert.equal(first.coins, start.coins + 80);
  assert.equal(first.xp, start.xp + 35);
  assert.equal(applyAction(first, { type: 'rollYut' }, NOW).ok, false);
  const replay = play(first, { type: 'yutRestart' }).state;
  assert.deepEqual(replay.travel.yut, { position: 0, rolls: 0, lastRoll: 0, completed: false, rewarded: true });
  rng.mock.mockImplementation(() => .99);
  const faster = walk(replay);
  assert.equal(faster.travel.arcade.best.yut, 1000);
  assert.deepEqual([faster.coins, faster.xp], [first.coins, first.xp]);
  const memory = pairs(faster);
  assert.equal(memory.travel.arcade.best.memory, 1000);
  assert.deepEqual(memory.travel.arcade.wins, []);
  const again = pairs(memory);
  assert.deepEqual([again.coins, again.xp], [memory.coins, memory.xp]);
});

test('UTC midnight renews arcade and classic prizes while retaining all records', () => {
  const played = pairs(walk(play(initial(), finish('match', 250)).state));
  assert.equal(refreshTravel(played, NOW), played);
  const next = hydrateState(JSON.stringify(played), TOMORROW);
  assert.deepEqual(next.travel.arcade.wins, []);
  assert.deepEqual(next.travel.arcade.best, played.travel.arcade.best);
  assert.equal(next.travel.memory.rewarded, false);
  assert.equal(next.travel.yut.rewarded, false);
  const renewed = play(played, finish('match', 170), TOMORROW);
  assert.ok(renewed.event.paid);
  assert.equal(renewed.state.travel.arcade.best.match, 250);
  assert.equal(walk(renewed.state, TOMORROW).coins, played.coins + ARCADE_COINS + 80);
  assert.equal(play(renewed.state, finish('match', 220), TOMORROW).event.paid, false);
});

const ids = body => [...body.matchAll(/data-game="([^"]+)"/g)].map(m => m[1]);
for (const lang of ['ko','en']) {
  test(lang + ' arcade lists 20 distinct games, partitions categories and renders each playable screen', t => {
    globalThis.document = { documentElement: {} };
    t.after(() => { setLanguage('ko'); delete globalThis.document; });
    setLanguage(lang);
    const state = pairs(walk(play(initial(), finish('jump', 709)).state));
    const panel = arcadeFilter => arcadePanel(state, { panel:'arcade', arcadeFilter });
    const home = panel('all');
    assert.match(home.title, lang==='ko' ? /놀이터/ : /Arcade/);
    assert.equal(arcadeGames.length, 20);
    assert.deepEqual(ids(home.body).sort(), [...ARCADE_IDS, 'memory', 'yut'].sort());
    assert.match(home.body, /3 \/ 20/);
    assert.match(home.body, />709</);
    const filtered = ['action','mind','puzzle','classic'].flatMap(group => {
      const { body } = panel(group);
      assert.ok(body.includes('data-group="'+group+'" aria-pressed="true"'));
      assert.ok(ids(body).length);
      return ids(body);
    });
    assert.deepEqual(filtered.sort(), ids(home.body).sort());
    for (const game of arcadeGames) {
      assert.equal(getGame(game.id), game);
      const title = lang==='ko' ? game.name : game.nameEn;
      assert.ok(home.body.includes(esc(title)));
      if (!ARCADE_IDS.includes(game.id)) continue;
      assert.equal(typeof game.mount, 'function');
      const screen = more => arcadePanel(state, { panel:'mini', arcadeId:game.id, ...more });
      const intro = screen({});
      assert.equal(intro.title, title);
      assert.ok(intro.body.includes(esc(lang==='ko' ? game.help : game.helpEn)));
      assert.match(intro.body, /data-action="arc-start"/);
      const round = screen({ arcadePlaying:true });
      assert.match(round.body, /data-action="arc-pause"/);
      assert.match(round.body, /data-action="arc-resume"/);
      const outcome = screen({ arcadeResult:{ won:true, score:111, paid:true, coins:15, xp:5 } });
      assert.match(outcome.body, /arc-bonus/);
      assert.doesNotMatch(intro.body+round.body+outcome.body, /undefined|NaN|Infinity/);
    }
  });
}

// A manually stepped clock makes pause/resume checks independent of machine
// speed and exercises the same input and cleanup API used by real games.
function fakeRound(t, mount) {
  const globals = {
    document: new EventTarget(), window: new EventTarget(), matchMedia: () => ({ matches:true }),
    requestAnimationFrame(fn) { queue.set(++counter, fn); return counter; },
    cancelAnimationFrame(id) { queue.delete(id); },
  };
  const queue = new Map(), results = [];
  let counter=0, now=100;
  t.mock.method(performance,'now',()=>now);
  for (const [key, value] of Object.entries(globals)) {
    const original=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{ value, configurable:true });
    t.after(()=>{ if(original) Object.defineProperty(globalThis,key,original); else delete globalThis[key]; });
  }
  const pause = { hidden:true, querySelector:()=>({focus(){}}) };
  const progress={}, extra={}, toggle={};
  const ui = { '.arc-break':pause, '[data-progress]':progress, '[data-extra]':extra, '[data-action="arc-pause"]':toggle };
  const root = Object.assign(new EventTarget(), {
    closest:()=>({ querySelector:key=>ui[key] }), querySelector:()=>null, focus(){},
  });
  const round = mountRound(root, { mount }, ()=>{}, (...result)=>results.push(result));
  t.after(round.stop);
  function advance(ms) {
    now+=ms;
    for (const [key,fn] of [...queue]) { queue.delete(key); fn(now); }
  }
  return { round, advance, queue, results, pause, progress, extra, toggle, root };
}

test('round pauses when hidden, freezes input and timers, resumes once and finishes exactly once', t => {
  let input=0, ticks=0, cleanups=0;
  const { round, advance, queue, results, pause, progress, extra, toggle, root } = fakeRound(t,(el,api)=>{
    assert.ok(api.reduced);
    api.status(1, 4, 'Test');
    api.on(el,'click',()=>input++);
    api.frame(()=>ticks++);
    api.after(()=>{ api.finish(true, 75.5); api.finish(true, 900); }, 100);
    return ()=>cleanups++;
  });
  assert.equal(progress.textContent,'1 / 4');
  assert.equal(extra.textContent,'Test');
  const click=()=>root.dispatchEvent(new Event('click'));
  click(); advance(50);
  document.hidden=true;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.ok(round.paused && root.inert && toggle.disabled && !pause.hidden);
  assert.equal(queue.size,0);
  click(); advance(2000);
  document.hidden=false;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.ok(round.paused);
  assert.deepEqual([input,ticks,results.length],[1,1,0]);
  round.pause(false); round.pause(false);
  assert.ok(!round.paused && !root.inert && !toggle.disabled && pause.hidden);
  assert.equal(queue.size,1);
  click(); advance(49);
  assert.equal(results.length,0);
  advance(2);
  assert.deepEqual(results,[[true,75]]);
  round.stop(); click(); advance(1000);
  assert.deepEqual([input,ticks,cleanups,queue.size],[2,2,1,0]);
});

test('abandoning a paused round cancels future rewards and releases handlers', t => {
  let cleaned=0;
  const { round, advance, results, queue, root } = fakeRound(t,(el,api)=>{
    api.after(()=>api.finish(true,123),25);
    api.on(el,'click',()=>api.finish(true,456));
    return ()=>cleaned++;
  });
  window.dispatchEvent(new Event('pagehide'));
  assert.ok(round.paused);
  round.stop();
  round.pause(false);
  advance(4000);
  root.dispatchEvent(new Event('click'));
  assert.deepEqual(results,[]);
  assert.deepEqual([cleaned,queue.size],[1,0]);
});
