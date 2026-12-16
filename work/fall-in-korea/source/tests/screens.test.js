import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState, ITEM_CHAINS, CHARACTERS, BUILDINGS, ERAS} from '../src/game.js';
import {setLanguage, localized, itemName, animalName} from '../src/i18n.js';
import {coverView, homeView, boardView, eraRibbon, countdown, mapStops, eraStops} from '../src/views-v4.js';
import {panelView} from '../src/panels-v4.js';

// Rendering these pure views needs only the lang attribute. Interactions
// with real scrolling, pointer capture and audio are separate browser checks.
globalThis.document = {documentElement: {}};
const render = (state, panel, extra = {}) => panelView(state, {
  panel, trail: [], collectionChain: 'maedeup', building: 'gate', eraView: 0,
  sound: false, selected: null, ...extra
});
const count = (s, marker) => s.split(marker).length - 1;
function check(markup) {
  assert.ok(markup.length > 0);
  assert.doesNotMatch(markup, /undefined|NaN|Infinity|aria-label=""/);
  assert.equal(count(markup, '<button '), count(markup, '</button>'));
}
function checkActions(markup, actions) {
  for (const action of actions) {
    assert.ok(markup.includes('data-action="'+action+'"'), 'Missing action: '+action);
  }
}

for (const language of ['ko','en']) {
  test(language + ' renders all menu panels, map stops, visitors and board controls', () => {
    setLanguage(language);
    const state = createInitialState();
    const cover = coverView();
    check(cover);
    checkActions(cover, ['start', 'language']);
    assert.equal(count(cover, 'data-action="start"'), 1);
    assert.ok(cover.includes(language==='ko' ? '여행 시작' : 'Start journey'));
    assert.ok(cover.includes(language==='ko' ? 'Switch to English' : '한국어로 변경'));
    assert.doesNotMatch(cover, /data-cell=|data-building=/);
    for (const name of ['daily','inventory','shop','quests','passport','pass','memory','yut','help','settings','eras','energy','album','workshop','collection','characters','detail','building']) {
      const {title, body} = render(state, name);
      assert.ok(title);
      check(body);
    }
    const board = boardView(state,{selected:null});
    check(board);
    assert.equal(count(board, 'data-cell="'), 63);
    assert.deepEqual([...board.matchAll(/data-cell="(\d+)"/g)].map(match=>Number(match[1])), [...state.board.keys()]);
    assert.equal(count(board, 'data-action="fulfill"'), 3);
    assert.deepEqual([...board.matchAll(/data-order="([^"]+)"/g)].map(match=>match[1]), state.orders.map(order=>order.id));
    checkActions(board, ['workshop','hint','collection','quests','inventory','home','cover','language','settings','energy','shop','character','detail']);
    const generator = state.board.findIndex(item=>item?.generator);
    const material = state.board.findIndex(item=>item && !item.generator);
    checkActions(boardView(state,{selected:generator}), ['selected-detail','generate']);
    checkActions(boardView(state,{selected:material}), ['selected-detail','store']);
    assert.equal(mapStops.length, BUILDINGS.length);
    assert.equal(eraStops.length, ERAS.length);
    assert.equal(new Set(mapStops.map(point=>point.join(','))).size, BUILDINGS.length);
    for (const [index,[x,y]] of mapStops.entries()) {
      const top = eraStops[BUILDINGS[index].era];
      assert.ok(Number.isFinite(x) && Number.isFinite(y));
      // All three stops fit inside their era's centered 450 × 980 viewport.
      assert.ok(x>135 && x<585 && y>top && y<top+980, 'Unreachable stop: '+BUILDINGS[index].id);
      if (index) assert.ok(y<mapStops[index-1][1]);
    }
    for (const [i,era] of ERAS.entries()) {
      const home = homeView(state, {eraView:i});
      check(home);
      checkActions(home, ['board','cover','language','passport','eras','daily','memory','album','welcome','yut','pass']);
      assert.ok(eraRibbon(state,i).includes(localized(era)));
      assert.equal(count(home,'data-action="building"'), 12);
      assert.deepEqual([...home.matchAll(/data-building="([^"]+)"/g)].map(match=>match[1]), BUILDINGS.map(b=>b.id));
      assert.equal(count(home,'class="map-node built"'), state.travel.built.length);
      assert.equal(count(home,'class="map-node locked"'), BUILDINGS.length-state.travel.built.length);
      assert.equal(count(home,'<g class="waiting">'), BUILDINGS.length-1);
      const pass = render(state,'passport',{passportEra:i}).body;
      assert.equal(count(pass,'data-action="building"'), 3);
      for (const place of BUILDINGS.filter(b => b.era === i)) {
        assert.ok(pass.includes(localized(place)));
        assert.equal(render(state,'building',{building:place.id}).title,localized(place));
      }
    }
    const complete = homeView({...state,xp:1100,travel:{...state.travel,built:BUILDINGS.map(b=>b.id)}}, {eraView:3});
    assert.equal(count(complete,'class="map-node built"'), BUILDINGS.length);
    assert.equal(count(complete,'<g class="visited">'), BUILDINGS.length-1);
    assert.equal(count(complete,'class="map-friend"'), 1);
    for (const i of CHARACTERS.keys()) {
      const body = render(state,'characters',{character:i}).body;
      check(body);
      assert.ok(body.includes('<h3>'+animalName(i)));
    }
  });

  test(language + ' shows every merge stage and respects era and shop locks for all 84 items', () => {
    setLanguage(language);
    const state = createInitialState();
    const modern = {...state,xp:1100};
    for (const chain of ITEM_CHAINS) {
      for (const level of chain.items.keys()) {
        const detail = {chain:chain.id,level};
        const early = render(state,'detail',{detail});
        const unlocked = render(modern,'detail',{detail});
        assert.equal(unlocked.title,itemName(detail));
        if(language==='en') assert.doesNotMatch(unlocked.title,/[가-힣]/);
        check(unlocked.body);
        assert.equal(count(unlocked.body,'data-action="detail-step"'), 6);
        assert.equal(count(unlocked.body,'class="evolution-step current"'), 1);
        assert.equal(unlocked.body.includes('data-action="confirm-item"'), level < 5);
        assert.equal(early.body.includes('data-action="locate"'), !(chain.unlockLevel > 1));
        assert.ok(unlocked.body.includes('data-action="locate"'));
        assert.ok(unlocked.body.includes('data-action="source"'));
      }
    }
  });
}
test('exchange controls block unavailable rewards, full boards and energy overflow', () => {
  setLanguage('en');
  const state = createInitialState();
  const buy = (changes,purchase) => render({...state,...changes},'shop',{purchase}).body;
  const welcome = {type:'offer',id:'welcome'};
  assert.match(buy({},welcome), /data-action="purchase" disabled/);
  assert.doesNotMatch(buy({energy:70},welcome), /data-action="purchase" disabled/);
  assert.match(buy({}, {type:'pass'}), /Not enough gems/);
  const full = state.board.map(item => item || {chain:'maedeup',level:0});
  assert.match(buy({board:full},{type:'item',chain:'maedeup',level:1}), /Free one board space first/);
  assert.match(render({...state, board:full,inventory:[full[1]]},'inventory').body, /data-action="retrieve" disabled/);
});

test('English event countdown is consistent on both sides of the UTC weekly reset', () => {
  setLanguage('en');
  const sunday = Date.parse('2026-12-20T23:59:01Z');
  assert.equal(countdown('day',sunday),'0:59');
  assert.equal(countdown('week',sunday),'0:59');
  assert.equal(countdown('day',sunday+59000),'1d 0h');
  assert.equal(countdown('week',sunday+59000),'7d 0h');
});
