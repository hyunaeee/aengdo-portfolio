import test from 'node:test';
import assert from 'node:assert/strict';
import {actionGames} from '../src/arcade-action.js';
import {extraGames} from '../src/arcade-extra.js';

// Lightweight event surface for deterministic game-loop tests.
class Box {
  children=[];
  handlers={};
  style={};
  classList={add(){},toggle(){}};
  attrs={};
  setAttribute(k,v){this.attrs[k]=v;}
  append(el){el.parent=this;this.children.push(el);}
  remove(){this.parent.children=this.parent.children.filter(c=>c!==this);}
  replaceChildren(el){this.children=[el];}
  getBoundingClientRect(){return {width:100,height:100,left:0,top:0};}
  focus(){}
  emit(type,args={}){this.handlers[type]?.({button:0,pointerId:1,preventDefault(){},...args});}
}
function play(id,input=()=>{}) {
  const root=new Box(),results=[];
  let frame,time=0,jobs=[];
  const api={
    on(el,type,fn){el.handlers[type]=fn;},
    frame(fn){frame=fn;},
    after(fn,ms){jobs.push({fn,due:time+ms/1000});},
    status(score,goal){assert.ok(Number.isInteger(score)&&score>=0&&goal>0);},
    finish(win,score){results.push([win,score]);},sound(){},reduced:true
  };
  const prior=globalThis.document;
  try {
    globalThis.document={createElement:()=>new Box()};
    [...actionGames,...extraGames].find(game=>game.id===id).mount(root,api);
    const stage=root.children[0];
    for(let n=0;n<60*60;n++){
      time+=1/60;
      input(stage,n);
      frame?.(1/60,time);
      for(const job of jobs)if(job.due<=time)job.fn();
      jobs=jobs.filter(job=>job.due>time);
      if(results.length && !jobs.length)break;
    }
    assert.equal(results.length,1,id);
    return results[0];
  }finally{
    if(prior===undefined)delete globalThis.document;
    else globalThis.document=prior;
  }
}

test('all five timed arcade rounds terminate without input and cannot award a win',()=>{
  for(const game of actionGames)assert.equal(play(game.id)[0],false,game.id);
});

test('the rhythm pointer can hit the center on all twelve beats',()=>{
  assert.deepEqual(play('beat',stage=>{
    const needle=stage.children.find(c=>c.className.includes('act-needle'));
    if(Math.abs(parseFloat(needle.style.left)-50)<2)stage.emit('pointerdown');
  }),[true,12]);
});

test('a paddle that tracks the ball can clear the brick goal',()=>{
  assert.deepEqual(play('bounce',stage=>{
    const ball=stage.children.find(c=>c.className==='ex-ball');
    stage.emit('pointermove',{buttons:1,clientX:parseFloat(ball.style.left)});
  }),[true,12]);
});

test('the dragon can turn, wrap around a border and grow to seven sweets',t=>{
  t.mock.method(Math,'random',()=>0);
  assert.deepEqual(play('dragon',stage=>{
    const garden=stage.children[0].innerHTML;
    if(garden.includes('ex-face" style="left:80%;top:50%"'))stage.emit('keydown',{key:'ArrowUp'});
    if(garden.includes('ex-face" style="left:80%;top:0%"'))stage.emit('keydown',{key:'ArrowRight'});
  }),[true,7]);
});

test('a rotated sweets puzzle accepts four disjoint paths drawn by touch',t=>{
  t.mock.method(Math,'random',()=>.75);
  // Third board, rotated three quarter turns clockwise.
  const paths=[[0,1,6,7,2,3,4],[5,10,11,12,13,8,9],[15,16,21,20],[22,17,18,23,24,19,14]];
  assert.deepEqual(play('connect',(stage,n)=>{
    if(n)return;
    for(const path of paths)path.forEach((v,i)=>{
      const pos={clientX:10+20*Math.floor(v/5),clientY:90-20*(v%5)};
      stage.emit(i===0?'pointerdown':'pointermove',pos);
      if(i===path.length-1)stage.emit('pointerup',pos);
    });
  }),[true,4]);
});
