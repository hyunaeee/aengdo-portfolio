import test from 'node:test';
import assert from 'node:assert/strict';
import {newPatchwork, matched, matchHint, slideSeals, newSweets, sortHint,
  pictureRoute, newLanterns, switchLight, lightSolution} from '../src/arcade-puzzles.js';

function seeds() {
  let seed=902;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  return [()=>0,()=>.99999,...Array(28).fill(rand)];
}

test('patches start settled, with at least one matching adjacent swap',()=>{
  for(const rand of seeds()) {
    const board=newPatchwork(rand);
    assert.equal(matched(board).size,0);
    const [a,b]=matchHint(board);
    assert.ok(b-a===6 || b-a===1 && a%6!==5);
    [board[a],board[b]]=[board[b],board[a]];
    assert.ok(matched(board).size>=3);
  }
});

test('seals slide in all directions, combine once per move and detect a stuck board',()=>{
  const row=[2,2,4,4,...Array(12).fill(0)];
  assert.deepEqual(slideSeals(row,2).next.slice(0,4),[4,8,0,0]);
  assert.deepEqual(slideSeals(row,0).next.slice(0,4),[0,0,4,8]);
  assert.deepEqual(slideSeals(row,1).next.slice(-4),[2,2,4,4]);
  assert.equal(slideSeals(row,3).changed,false);
  const full=[2,4,2,4,4,2,4,2,2,4,2,4,4,2,4,2];
  assert.ok([0,1,2,3].every(i=>!slideSeals(full,i).changed));
  const column=Array(16).fill(32);
  assert.deepEqual(slideSeals(column,3).next,[...Array(8).fill(64),...Array(8).fill(0)]);
});

test('rice cake hints lead to four sorted stacks by legal moves',()=>{
  for(const rand of seeds()) {
    const {piles}=newSweets(rand);
    const complete=()=>piles.filter(p=>p.length===3&&new Set(p).size===1).length;
    assert.ok(complete()<4);
    for(let n=0;n<40&&complete()!==4;n++) {
      const [a,b]=sortHint(piles);
      assert.ok(a!==b && piles[a].length && piles[b].length<3);
      assert.ok(!piles[b].length || piles[b].at(-1)===piles[a].at(-1));
      piles[b].push(piles[a].pop());
    }
    assert.equal(complete(),4);
  }
});

test('every shuffled hanok image has a reversible route using adjacent moves',()=>{
  for(const rand of seeds()) {
    const route=pictureRoute(rand);
    assert.ok(route.length>=8);
    const board=route.pop().slice();
    while(route.length) {
      const prev=route.pop(),a=board.indexOf(8),b=prev.indexOf(8);
      assert.equal(Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3)),1);
      [board[a],board[b]]=[board[b],board[a]];
      assert.deepEqual(board,prev);
    }
    assert.deepEqual(board,[0,1,2,3,4,5,6,7,8]);
  }
});

test('lantern puzzles light completely with hints, including after an arbitrary press',()=>{
  for(const rand of seeds()) {
    const mask=newLanterns(rand);
    assert.ok(lightSolution(mask).length>=5);
    for(let i=0;i<16;i++) {
      const after=switchLight(mask,i);
      assert.equal(switchLight(after,i),mask);
      assert.equal(lightSolution(after).reduce(switchLight,after),65535);
    }
  }
});
