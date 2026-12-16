import assert from 'node:assert/strict';
import { createInitialState, canHydrateState, hydrateState, applyAction, BUILDINGS, ITEM_CHAINS, getLevel,
  getEra, getUnlockedChains, QUESTS, getQuestProgress, getDailyMissions, PASS_TIERS, getPassProgress, getAlbumProgress
} from '../src/game.js';
import { nextHint, matches } from '../src/guide.js';

function simulate(seed, playSeconds, completeAlbums = false) {
  const id = seed;
  Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  const start = Date.parse('2026-12-16T12:00:00.000Z');
  let now = start;
  let state = createInitialState(now);
  const eventCounts = {}, eras = new Set(), requestChains = new Set(), requestStages = new Set(), delivered = new Set();
  let actions = 0, hintCount = 0, full = 0, buildingsDone, lv12;
  function step(action) {
    if(actions >= 10000) throw Error('Simulation stalled at '+ JSON.stringify({seed: id, actions, eventCounts, action, hint: nextHint(state)}));
    const before = state;
    const order = state.orders.find(o=>o.id===action.orderId);
    now += playSeconds * 1000;
    const result = applyAction(state, action, now);
    assert.equal(result.ok, true, JSON.stringify({seed: id, action, message:result.message}));
    if (order) for(const item of order.requirements) delivered.add(item.chain);
    const raw = JSON.stringify(result.state);
    assert.ok(canHydrateState(raw, now));
    state = hydrateState(raw, now);
    assert.deepEqual(state, result.state);
    actions++;
    const event = result.event;
    eventCounts[event.type] = (eventCounts[event.type] || 0) + 1;
    const level = getLevel(state);
    const available = new Set(getUnlockedChains(state).map(c=>c.id));
    assert.equal(available.size, level >= 10 ? 14 : level >= 7 ? 12 : level >= 4 ? 11 : 10);
    assert.ok(state.coins >= 0 && state.energy >= 0 && state.gems >= 0);
    if(event.type==='fulfill') {
      assert.equal(state.coins-before.coins,order.coins);
      assert.equal(state.xp-before.xp,order.xp);
    }
    eras.add(getEra(state).id);
    let large = 0;
    for(const order of state.orders) for(const req of order.requirements) {
      assert.ok(available.has(req.chain));
      requestChains.add(req.chain);
      requestStages.add(req.level+1);
      if (req.level>=4) large++;
    }
    assert.ok(large<=1);
    if(level>=12 && !lv12) lv12={actions,orders:state.completedOrders,coins:state.coins,built:state.travel.built.length};
    if(state.travel.built.length===12 && !buildingsDone) buildingsDone={level,actions,orders:state.completedOrders,coins:state.coins,discovered:state.discovered.length};
  }
  function reward() {
    for(const task of getDailyMissions(state,now)) if(task.ready) step({type:'claimMission',id:task.id});
    for(const quest of QUESTS) if(getQuestProgress(state,quest).ready) step({type:'claimQuest',questId:quest.id});
    for(const [tier] of PASS_TIERS.entries()) if(getPassProgress(state,tier,false,now).ready) step({type:'claimPass',tier});
    for(const chain of ITEM_CHAINS) if(getAlbumProgress(state,chain).ready) step({type:'claimAlbum',chain:chain.id});
    for(const b of BUILDINGS) {
      if (!state.travel.built.includes(b.id) && getLevel(state)>=b.level && state.coins>=b.cost) step({type:'build',buildingId:b.id});
    }
  }
  function clearSpace() {
    full++;
    const free = state.board.map((item,i)=>({item,i})).filter(({item})=>item&&!item.generator&&!state.orders.some(o=>o.requirements.some(req=>matches(req,item))));
    const low = free.sort((a,b)=>a.item.level-b.item.level)[0];
    assert.ok(low);
    step({type:'sell',index:low.i});
  }
  step({type:'store',index:5});
  step({type:'retrieve',inventoryIndex:0});
  step({type:'sell',index:16});
  while (!buildingsDone || requestChains.size < 14 || delivered.size < 14 || (completeAlbums && state.discovered.length < 84)) {
    if(!state.travel.dailyClaimed && state.energy<=90) step({type:'claimDaily'});
    reward();
    if (buildingsDone && completeAlbums && delivered.size===14 && state.discovered.length<84) {
      const chain = ITEM_CHAINS.find(c=>c.items.some((_,level)=>!state.discovered.includes(c.id+':'+level)));
      const idxs = state.board.flatMap((item,i)=>item&&!item.generator&&item.chain===chain.id?[i]:[]);
      const from = idxs.find(i=>state.board[i].level<5 && idxs.some(j=>i!==j&&matches(state.board[i],state.board[j])));
      if (from!==undefined) {step({type:'move',from,to:idxs.find(j=>j!==from&&matches(state.board[from],state.board[j]))});continue}
      if (!state.board.includes(null)) {clearSpace();continue;}
      if (state.energy) {step({type:'generate',chain:chain.id});continue;}
      if (state.coins>=50) {step({type:'refill'});continue;}
      now += 35*60000;
      state = hydrateState(JSON.stringify(state), now);
      continue;
    }
    const h = nextHint(state);
    hintCount++;
    switch(h.kind){
      case 'generate':step({type:'generate',index:h.cells[0]});break;
      case 'workshop':step({type:'generate',chain:h.chain});break;
      case 'merge':step({type:'move',from:h.cells[0],to:h.cells[1]});break;
      case 'deliver':step({type:'fulfill',orderId:h.orderId});break;
      case 'storage':step({type:'retrieve',inventoryIndex:h.index});break;
      case 'full':clearSpace();break;
      case 'energy':
        if (state.coins>=50) step({type:'refill'});
        else if (state.gems>=5) step({type:'gemRefill'});
        else {now+=15*60000;state=hydrateState(JSON.stringify(state),now);}
        break;
      default: throw Error('Unexpected hint '+ JSON.stringify(h));
    }
  }
  reward();
  assert.equal(state.travel.built.length,12);
  assert.equal(eras.size,4);
  assert.equal(delivered.size,14);
  console.log(JSON.stringify({id,actions,hintCount,full,eventCounts,lv12,buildingsDone,eras:[...eras],orders:[...requestStages].sort(),delivered:delivered.size,discovered:state.discovered.length,albums:state.travel.albumClaims.length,mins:(now-start)/60000}));
}
simulate(20261216,2);
simulate(19,4);
simulate(19880818,10);
simulate(1234,5,true);
