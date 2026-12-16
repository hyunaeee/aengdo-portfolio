import { characterArt, eventArt, itemArt, uiSprite } from './art-v4.js';
import { getLevel } from './game.js';

// All flight coordinates come from rendered rectangles, including safe-area
// padding, phone-frame scaling and modal scroll. No game state lives here.
const $ = selector => document.querySelector(selector);
const tile = index => $('[data-cell="' + index + '"]');
const picture = node => node?.querySelector('.generator-art, .item-sprite, .character-sprite');
const running = new Set();
const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const allowed = () => !reduced?.matches && typeof document !== 'undefined' && !document.hidden &&
  typeof globalThis.Element?.prototype?.animate === 'function';
const easeOut = 'cubic-bezier(.17,.68,.26,1)';
const easeInOut = 'cubic-bezier(.42,0,.35,1)';
const gold = '#ffd466', ivory = '#fffbd0', lime = '#a9de56', jade = '#50c794';

function stop() {
  for (const animation of running) animation.cancel();
  running.clear();
  document.querySelectorAll('.festival-effects').forEach(node => node.remove());
}
if (typeof window !== 'undefined') {
  window.addEventListener('resize', stop);
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  reduced?.addEventListener?.('change', stop);
}

function center(node) {
  const rect = node?.getBoundingClientRect();
  if (!rect?.width || !rect.height) return null;
  return {x: rect.left + rect.width / 2, y: rect.top + rect.height / 2,
    width: rect.width, height: rect.height, size: Math.min(rect.width, rect.height)};
}
const offset = (point, x, y) => ({...point, x: point.x + x, y: point.y + y});

function animate(node, frames, duration, delay = 0, easing = 'linear', temporary = false) {
  if (!node) return;
  const animation = node.animate(frames, {duration, delay, easing, fill: temporary ? 'both' : 'backwards'});
  running.add(animation);
  animation.onfinish = animation.oncancel = () => {
    running.delete(animation);
    if (temporary) {
      const layer = node.parentElement;
      node.remove();
      if (layer?.classList.contains('festival-effects') && !layer.childElementCount) layer.remove();
    }
  };
}

// This noninteractive layer is owned by the current render. Switching views
// or repeating an action drops the previous layer with the old game markup.
function effect(point, size, art, frames, duration, delay = 0, style = '') {
  let layer = $('.festival-effects');
  if (!layer) {
    layer = document.createElement('div');
    layer.className = 'festival-effects';
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;
    layer.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:79;contain:strict';
    ($('.modal') ? $('#modal-root') : $('#app')).append(layer);
  }
  const el = document.createElement('span');
  el.style.cssText = 'position:absolute;pointer-events:none;display:grid;place-items:center;' +
    'left:' + (point.x-size/2) + 'px;top:' + (point.y-size/2) + 'px;width:' + size + 'px;height:' + size + 'px;' + style;
  el.innerHTML = art;
  layer.append(el);
  animate(el, frames, duration, delay, 'linear', true);
}

const star = '<path fill="currentColor" stroke="#fff7cf" stroke-width="3" d="M50 2Q55 45 98 50Q55 55 50 98Q45 55 2 50Q45 45 50 2Z"/>';
const sparkle = '<g transform="rotate(45 50 50) translate(18 18) scale(.64)">'+star+'</g>'+star;
const leaf = '<path fill="currentColor" stroke="#e4f798" stroke-width="3" d="M50 4C80 28 88 66 46 89C6 65 26 28 50 4Z"/>' +
  '<path fill="#136e55" opacity=".38" d="M50 4C63 38 58 65 46 89C6 65 26 28 50 4Z"/>' +
  '<path fill="none" stroke="#ebfa9b" stroke-width="4" stroke-linecap="round" d="M42 96Q61 58 52 24M53 63L36 48M56 49L68 38"/>';
const heart = '<path fill="#ff597a" stroke="#fff6d1" stroke-width="6" d="M50 90L13 53C-11 17 28-3 50 22C72-3 111 17 87 53Z"/><path fill="none" stroke="white" stroke-width="6" stroke-linecap="round" d="M18 34Q19 23 30 23"/>';
const rosette = '<g fill="none" stroke="#ffe494" stroke-width="1.8"><circle cx="50" cy="50" r="33"/>' +
  Array.from({length:8}, (_,i) => '<path transform="rotate('+i*45+' 50 50)" d="M50 16Q34 10 50 2Q66 10 50 16Z"/>').join('') +
  '<circle cx="50" cy="50" r="29" stroke="#fffbd2" stroke-width="3"/></g>';
const svg = shape => '<svg viewBox="0 0 100 100" width="100%" height="100%">' + shape + '</svg>';
const pose = (x, y, scale = 1, rotation = 0) => 'translate3d('+x+'px,'+y+'px,0) rotate('+rotation+'deg) scale('+scale+')';
const light = 'filter:drop-shadow(0 0 3px #ffc84a);';
const shadow = 'filter:drop-shadow(0 3px 2px #43224355);';

function burst(p, radius, delay = 0, count = 8) {
  if (!p) return;
  if (count >= 8) {
    effect(p,radius*2,svg(rosette),[
      {transform:pose(0,0,.22,-16),opacity:0},
      {transform:pose(0,0,.74,0),opacity:.95,offset:.28},
      {transform:pose(0,0,1,12),opacity:0}
    ],410,delay,'background:radial-gradient(circle,#ffeda677,transparent 65%);'+light);
  }
  for (let i=0; i<count; i++) {
    const angle = 2*Math.PI*i/count-.46;
    const isLeaf = i%5===1;
    const r = radius*(i%2 ? 1 : .82);
    const dx = Math.sin(angle)*r, dy = Math.cos(angle)*r;
    const size = Math.max(9, Math.min(24, r*.34));
    if (isLeaf) {
      const side=i%2 ? 1 : -1;
      effect(p,Math.min(17,size),svg(leaf),[
        {transform:pose(dx*.2,dy*.2,.2),opacity:0},
        {transform:pose(dx*.79,dy*.77,1,60*side),opacity:1,offset:.29},
        {transform:pose(dx,dy+.14*r,.86,20*side),opacity:.9,offset:.62},
        {transform:pose(dx+9,dy+.55*r,.58,65*side),opacity:0}
      ],590,delay+i%3*27,'color:'+(i%2 ? jade : lime));
      continue;
    }
    const tint = i%2 ? ivory : gold;
    effect(p,size,svg(i%4===0 ? sparkle : star),[
      {transform:pose(dx*.2,dy*.2,.18),opacity:0},
      {transform:pose(dx*.74,dy*.74,1.1,i*30),opacity:1,offset:.29},
      {transform:pose(dx,dy+.08*r,.92,i*47),opacity:.96,offset:.58},
      {transform:pose(dx*1.18,dy+.38*r,.1,i*60+45),opacity:0}
    ],460+i%4*62,delay+i%3*27,'color:'+tint+';'+light);
  }
}

// Sample a parabolic arc. The final sprite is always the real, interactive
// game element. A flight only covers the brief trip between renders.
function fly(from, to, art, {duration=275, delay=0, size=to.size, lift=size*.8, bend=0,
  start=1, end=.65, trail=0}={}) {
  const dx = to.x-from.x, dy = to.y-from.y;
  const at = t => {
    const arc = 4*t*(1-t);
    return {x:dx*t+bend*arc, y:dy*t-lift*arc, arc};
  };
  const path = Array.from({length:13},(_,i) => {
    const t=i/12, {x,y,arc}=at(t);
    const scale = start*(1-t) + end*t + .29*arc;
    return {transform:pose(x,y,scale,(dx<0?-1:1)*arc*13), opacity:i===12 || (i===0 && delay) ? 0 : 1};
  });
  for (let i=0; i<trail; i++) {
    const t=(i+1)/(trail+1), {x,y}=at(t);
    const side=i%2?1:-1;
    const isLeaf=i===0;
    effect(offset(from,x,y),Math.max(9,size*.24),svg(isLeaf ? leaf : star),[
      {transform:pose(0,0,.2),opacity:0},
      {transform:pose(4*side,2,1.1,40),opacity:1,offset:.24},
      {transform:pose(11*side,20,.18,isLeaf ? -14 : 160),opacity:0}
    ],280,delay+t*duration,'color:'+(isLeaf ? lime : gold+';'+light));
  }
  effect(from,size,art,path,duration,delay,shadow);
}

function pop(node, delay=0, peak=1.16) {
  animate(node,[
    {transform:'scale(.45)',opacity:0},
    {transform:'scale('+peak+') rotate(-4deg)',opacity:1,offset:.38},
    {transform:'scale(.935) rotate(2deg)',offset:.68},
    {transform:'scale(1.035)',offset:.86},
    {transform:'scale(1)'}
  ],330,delay);
}
function bounce(node,delay=0) {
  animate(node,[{transform:'scale(1)'},{transform:'scale(1.1,.88)'},{transform:'scale(.98,1.14)'},
    {transform:'scale(1.05,.98)'},{transform:'scale(1)'}],330,delay);
}

function move(snapshot, action, event, previous) {
  const cell=tile(action.to), to=center(cell), from=snapshot.source;
  if (!from || !to) return;
  const length=Math.hypot(to.x-from.x,to.y-from.y);
  const duration=Math.min(270,122+length*.29);
  const delay=action.dragged ? 0 : duration-24;
  if (!action.dragged) {
    fly(from,to,itemArt(previous.board[action.from]),{duration,end:.9,lift:to.size*.47,trail:2});
  }
  if (event.type==='merge') {
    // Hold the second half visibly in place until the first one lands.
    effect(to,to.size,itemArt(previous.board[action.to]),[
      {transform:pose(0,0,1)}, {transform:pose(0,0,.89,-6),offset:.65},
      {transform:pose(0,0,.36,9),opacity:0}
    ],delay+88,0,shadow);
    pop(picture(cell),delay+44,1.29);
    burst(to,to.size*(event.newDiscovery ? 1.22 : .93),delay+42,event.newDiscovery?12:8);
    // A completed recipe calls attention to the guest who can now receive it.
    const ready = [...document.querySelectorAll('.order-card.ready')].find(card =>
      !snapshot.ready.includes(card.dataset.orderId));
    if (ready) {
      bounce(picture(ready.querySelector('.customer-portrait')),delay+200);
      bounce(ready.querySelector('.order-submit .icon'),delay+265);
    }
  } else {
    if (event.type==='swap') {
      fly(to,from,itemArt(previous.board[action.to]),{duration,lift:-to.size*.45,end:.92});
      pop(picture(tile(action.from)),duration-26);
    }
    if (action.dragged) bounce(picture(cell));
    else pop(picture(cell),delay,1.08);
  }
}

function create(snapshot, event) {
  const cell = tile(event.index);
  if ($('.panel-workshop')) {
    const crate = $('[data-action="craft"][data-chain="'+event.item.chain+'"] .generator-art');
    const p = center(crate);
    if (!p) return;
    bounce(crate);
    fly(p,offset(p,0,-p.size*.78),itemArt(event.item),{size:p.size*.72,start:.3,end:1,lift:10,trail:2});
    burst(p,p.size*.6,40,5);
    return;
  }
  const to=center(cell), from=snapshot.source;
  if (!to) return;
  const duration=from ? Math.min(360,150+Math.hypot(to.x-from.x,to.y-from.y)*.38) : 0;
  if (from) {
    fly(from,to,itemArt(event.item),{duration,start:.42,end:.96,trail:3});
    if (event.sourceIndex!==undefined) bounce(picture(tile(event.sourceIndex)));
  }
  pop(picture(cell),Math.max(0,duration-42));
  burst(to,to.size*.68,duration,4);
}

function reward(origin, event, delay, scale) {
  if (!origin) return;
  for (const [name,key,id] of [['coin','coins','#coin-value'],['gem','gems','#gem-value'],['energy','energy','#energy-value']]) {
    if (!(event[key]>0)) continue;
    const counter=$(id), to=center(counter);
    if (!to) continue;
    const count=name==='coin'?4:2;
    for (let i=0;i<count;i++) {
      fly(origin,to,uiSprite(name),{duration:380,delay:delay+58*i,size:36*scale,
        lift:50*scale,bend:(i-(count-1)/2)*22*scale,start:.55,end:.58});
    }
    bounce(counter.parentElement,delay+360);
    delay+=90;
  }
}

function deliver(snapshot, event, previous, state, scale) {
  const order = previous.orders[snapshot.slot];
  const card = document.querySelectorAll('.order-card')[snapshot.slot];
  const portrait = card?.querySelector('.customer-portrait');
  const guest = center(portrait);
  if (!guest || !order) return;
  const size=guest.size;
  let stagger=0;
  previous.board.forEach((item,index) => {
    if (!item || state.board[index] || stagger>=180) return;
    const from=center(tile(index));
    if (!from) return;
    fly(from,guest,itemArt(item),{duration:325,delay:stagger,size:from.size,lift:22*scale,end:.25,trail:3});
    stagger+=48;
  });
  const arrival=270+stagger;
  // Thank the departing guest, then introduce the incoming one. Keep the
  // underlying order controls in the layout so rapid taps remain possible.
  effect(guest,size,characterArt(order.avatar),[
    {transform:pose(0,0)}, {transform:pose(0,0),offset:.41},
    {transform:pose(0,-size*.19,1.12,-7),offset:.62},
    {transform:pose(0,0),opacity:1,offset:.8},
    {transform:pose(0,-size*.24,.72,8),opacity:0}
  ],arrival+335,0,shadow);
  pop(picture(portrait),arrival+278);
  effect(offset(guest,size*.38,-size*.3),size*.48,svg(heart),[
    {transform:pose(0,0,.25),opacity:0},
    {transform:pose(0,-size*.23,1.15,10),opacity:1,offset:.27},
    {transform:pose(0,-size*.44,1),opacity:1,offset:.64},
    {transform:pose(0,-size*.73,.6,-10),opacity:0}
  ],465,arrival,shadow);
  burst(guest,size*.8,arrival,6);
  reward(guest,event,arrival+50,scale);
}

function memory(event, previous, face) {
  const cards=[...document.querySelectorAll('.memory-card')];
  if (event.type==='memoryStart') {
    cards.forEach((card,i)=>animate(card,[{transform:'translateY(-20px) rotate(-7deg)',opacity:0},
      {transform:'none',opacity:1}],260,32*i,easeOut));
    return;
  }
  const turning=event.type==='memoryHide'?previous.travel.memory.flipped:[event.index];
  for (const index of turning) {
    const card=cards[index];
    if (!card) continue;
    // Turn the previous face away, changing sides only while edge-on. Both
    // sides live inside the same button, so scrolling won't detach the flip.
    if (face) {
      const old=document.createElement('span');
      old.style.cssText='position:absolute;inset:-2px;display:flex;justify-content:center;align-items:center;'+
        'border-radius:inherit;padding:inherit;pointer-events:none;'+face;
      old.innerHTML=event.type==='memoryHide' ? characterArt(previous.travel.memory.cards[index]) : eventArt(0);
      old.setAttribute('aria-hidden','true');
      card.style.position='relative';
      card.append(old);
      animate(old,[{opacity:1},{opacity:1}],124,0,'linear',true);
    }
    animate(card,[{transform:'perspective(320px) rotateY(0deg)'},
      {transform:'perspective(320px) rotateY(89deg)',offset:.4},
      {transform:'perspective(320px) rotateY(-89deg)',offset:.401},
      {transform:'perspective(320px) rotateY(7deg)',offset:.86},
      {transform:'perspective(320px) rotateY(0deg)'}],310);
  }
  if (event.matched) {
    for (const index of [...previous.travel.memory.flipped,event.index]) {
      const card=cards[index], p=center(card);
      bounce(picture(card),235);
      if (p) burst(p,p.size*.66,255,5);
    }
  }
}

function yut(event, previous) {
  const spaces=[...document.querySelectorAll('.yut-space')];
  const start=previous.travel.yut.position, steps=event.position-start;
  const pawn=picture(spaces[event.position%12]);
  if (!pawn || !steps) return;
  const to=center(spaces[event.position%12]);
  const hop=[];
  for (let i=0;i<=steps;i++) {
    const p=center(spaces[(start+i)%12]);
    if (!p || !to) return;
    const x=p.x-to.x, y=p.y-to.y;
    if (i) {
      const prior=center(spaces[(start+i-1)%12]);
      hop.push({transform:pose((prior.x-to.x+x)/2,(prior.y-to.y+y)/2-p.size*.49,1.57,6)});
    }
    hop.push({transform:pose(x,y,i===steps?1.45:1.3)});
  }
  animate($('.yut-center .event-sprite'),[{transform:pose(0,0)},{transform:pose(0,-10,1.04,16)},{transform:pose(0,0)}],285);
  animate(pawn,hop,steps*145,85);
  burst(to,to.size*.78,steps*145+85,event.completed?10:4);
  return steps*145+150;
}

function revealBuilding() {
  const building=$('.building-preview .building-sprite'), p=center(building);
  if (!p) return;
  building.style.transformOrigin='50% 90%';
  animate(building,[
    {transform:'translateY(14px) scale(.86,.7)',opacity:.6},
    {transform:'translateY(-7px) scale(1.04,1.09)',opacity:1,offset:.5},
    {transform:'scale(1.04,.96)',offset:.72},
    {transform:'scale(1)'}
  ],620,0,easeInOut);
  burst(p,p.size*.56,235,12);
  animate($('.built-stamp'),[{transform:'scale(1.65) rotate(-14deg)',opacity:0},
    {transform:'scale(.9)',opacity:1,offset:.62},{transform:'none'}],310,410,easeOut);
  return p;
}

// Capture only what a render can erase: the origin of a tap, the incoming
// order's slot and the reward button that may disappear when claimed.
export function captureAction(action, state) {
  if (!allowed()) return null;
  let source;
  switch (action.type) {
    case 'move': return {source:center(tile(action.from)),
      ready:[...document.querySelectorAll('.order-card.ready')].map(card => card.dataset.orderId)};
    case 'store': case 'generate': source=tile(action.index); break;
    case 'retrieve': source=$('[data-action="retrieve"][data-index="'+action.inventoryIndex+'"]'); break;
    case 'sell': source=$('.detail-hero'); break;
    case 'undoSell': source=$('.reverse-sale'); break;
    case 'buyItem': source=$('.event-hero'); break;
    case 'fulfill': return {slot:state.orders.findIndex(order=>order.id===action.orderId)};
    case 'memoryFlip': case 'memoryHide': {
      const index=action.index ?? state.travel.memory.flipped[0];
      const card=$('.memory-card[data-index="'+index+'"]');
      if (!card) return {};
      const style=getComputedStyle(card);
      return {face:'background:'+style.background+';border:'+style.border+';',source:center($('.reward-row'))};
    }
    case 'claimPass': source=$('[data-action="claimPass"][data-tier="'+action.tier+'"][data-premium="'+action.premium+'"]'); break;
    case 'claimMission': source=$('[data-mission="'+action.id+'"]'); break;
    case 'claimQuest': source=$('[data-quest="'+action.questId+'"]'); break;
    case 'claimAlbum': source=$('[data-action="claimAlbum"][data-chain="'+action.chain+'"]'); break;
    default: source=$('.event-hero, .energy-display, .reward-row, .pass-banner');
  }
  return {source:center(source)};
}

export function playAction(snapshot, action, event, previous, state) {
  if (!snapshot || !event) return;
  // Retrieval, sales and exchanges close a modal synchronously after dispatch.
  // Measure only once that last render is complete, before the frame paints.
  queueMicrotask(() => {
    if (!allowed()) return;
    stop();
    const scale=($('.game-shell')?.getBoundingClientRect().width || 450)/450;
    if (getLevel(state)>getLevel(previous) && !$('.modal')) {
      const profile=$('.profile-frame');
      const when=event.type==='fulfill' ? 745 : 210;
      bounce(profile,when);
      burst(center(profile),47*scale,when,8);
    }
    let origin=snapshot.source, delay=0;
    switch (event.type) {
      case 'merge': case 'move': case 'swap': return move(snapshot,action,event,previous);
      case 'generate': case 'retrieve': case 'buyItem': case 'undoSell': return create(snapshot,event);
      case 'fulfill': return deliver(snapshot,event,previous,state,scale);
      case 'store': {
        const bag=$('[data-action="inventory"]'), to=center(bag);
        if (origin && to && !action.dragged) fly(origin,to,itemArt(event.item),{size:origin.size,end:.2,trail:3});
        const when=action.dragged?0:240;
        bounce(bag,when);
        burst(to,34*scale,when,5);
        return;
      }
      case 'build': origin=revealBuilding();delay=430;break;
      case 'rollYut': delay=yut(event,previous);if (!event.completed) return;break;
      case 'memoryStart': case 'memoryFlip': case 'memoryHide':
        memory(event,previous,snapshot.face);
        if (!event.rewarded) return;
        delay=310;
        break;
      default: burst(origin,47*scale,0,8);delay=65;
    }
    reward(origin,event,delay,scale);
  });
}
