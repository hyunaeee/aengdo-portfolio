import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState, ITEM_CHAINS, CHARACTERS, BUILDINGS, ERAS} from '../src/game.js';
import {setLanguage, localized, itemName, animalName} from '../src/i18n.js';
import {homeView, boardView, eraRibbon, countdown} from '../src/views-v4.js';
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

for (const language of ['ko','en']) {
  test(language + ' renders all menu panels, map stops, visitors and board controls', () => {
    setLanguage(language);
    const state = createInitialState();
    for (const name of ['daily','inventory','shop','quests','passport','pass','memory','yut','help','settings','eras','energy','album','workshop','collection','characters','detail','building']) {
      const {title, body} = render(state, name);
      assert.ok(title);
      check(body);
    }
    const board = boardView(state,{selected:null});
    check(board);
    assert.equal(count(board, 'data-cell="'), 63);
    assert.equal(count(board, 'data-action="fulfill"'), 3);
    for (const action of ['workshop','hint','collection','quests','inventory']) assert.ok(board.includes('data-action="'+action+'"'));
    for (const [i,era] of ERAS.entries()) {
      const home = homeView(state, {eraView:i});
      check(home);
      assert.ok(eraRibbon(state,i).includes(localized(era)));
      assert.equal(count(home,'data-action="building"'), 12);
      const pass = render(state,'passport',{passportEra:i}).body;
      assert.equal(count(pass,'data-action="building"'), 3);
      for (const place of BUILDINGS.filter(b => b.era === i)) {
        assert.ok(pass.includes(localized(place)));
        assert.equal(render(state,'building',{building:place.id}).title,localized(place));
      }
    }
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
