import {tx,localized,esc} from './i18n.js';
import {ARCADE_COINS,ARCADE_XP} from './game.js';
import {eventArt,icon,uiSprite,characterArt,buildingArt,itemArt} from './art-v4.js';
import {puzzleGames} from './arcade-puzzles.js';
import {actionGames} from './arcade-action.js';
import {mindGames} from './arcade-mind.js';
import {extraGames} from './arcade-extra.js';

const classics=[
 {id:'memory',name:'짝꿍 카드',nameEn:'Memory Match',art:()=>eventArt(5)},
 {id:'yut',name:'윷 산책',nameEn:'Yut Walk',art:()=>eventArt(4)}
];
const byId=new Map([...puzzleGames,...actionGames,...mindGames,...extraGames,...classics].map(g=>[g.id,g]));
const order=['jump','match','odd','catch','picture','trio','bounce','sort','memory','dragon','lights','maze',
             'tap','slide','sequence','stack','connect','sudoku','beat','yut'];
export const arcadeGames=order.map(id=>byId.get(id));
export const getGame=id=>byId.get(id);
const categories=[
 ['all','전체','All'],['action','순발력','Action'],['puzzle','퍼즐','Puzzle'],['mind','두뇌','Mind'],['classic','전통·카드','Classics']
];
const group=id=>id==='connect'||puzzleGames.some(g=>g.id===id)?'puzzle':
  mindGames.some(g=>g.id===id)?'mind':classics.some(g=>g.id===id)?'classic':'action';
const cleared=(travel,id)=>id==='memory'?travel.memory.rewarded:id==='yut'?travel.yut.rewarded||travel.yut.completed:travel.arcade?.wins.includes(id);
const score=(travel,id)=>travel.arcade?.best[id]??0;
const prize=()=>`<span class="arc-prize">${uiSprite('coin')}+${ARCADE_COINS} <span>+${ARCADE_XP} XP</span></span>`;
const artwork={
 picture:()=>buildingArt(0),trio:()=>`<span class="arc-pair">${characterArt(0)}${characterArt(1)}</span>`,sudoku:()=>itemArt({chain:'hanbok',level:2}),
 sequence:()=>itemArt({chain:'music',level:4}),catch:()=>characterArt(7),maze:()=>buildingArt(2)
};
const art=g=>(artwork[g.id]||g.art)();

export function arcadePanel({travel},ui){
 if(ui.panel==='arcade'){
  const active=ui.arcadeFilter||'all', done=order.filter(id=>cleared(travel,id)).length;
  const games=arcadeGames.filter(g=>active==='all'||group(g.id)===active);
  return {title:tx('달빛 놀이터','Moonlight Arcade'),body:`
   <div class="arc-banner">
    <span>${characterArt(1)}</span>
    <div><b>${tx('오늘의 도전','Today’s games')} <strong>${done} / ${order.length}</strong></b>
    <div class="arc-meter"><i style="width:${100*done/order.length}%"></i></div>
    <small>${tx('종목마다 첫 성공 보상 · 무제한 도전','Daily first-win prizes · Free replays')}</small></div>
   </div>
   <div class="arc-tabs" role="group" aria-label="${tx('게임 종류','Categories')}">${categories.map(([id,ko,en])=>
     `<button data-action="arc-filter" data-group="${id}" aria-pressed="${active===id}">${tx(ko,en)}</button>`).join('')}</div>
   <div class="arc-list">${games.map(g=>{
     const won=cleared(travel,g.id),best=score(travel,g.id);
     return `<button class="arc-tile arc-${group(g.id)}" data-action="arc-pick" data-game="${g.id}" aria-label="${esc(localized(g))}">
       <span class="arc-art">${art(g)}</span>${won?`<i aria-label="${tx('완료','Won')}">${icon('check')}</i>`:''}
       <b>${esc(localized(g))}</b>
       <small>${best?icon('star')+best:won?tx('완료','Won'):tx('도전','Play')+icon('play')}</small></button>`;
   }).join('')}</div>`};
 }
 const game=getGame(ui.arcadeId),best=score(travel,game.id),result=ui.arcadeResult;
 const help=esc(tx(game.help,game.helpEn));
 const bestLine=`<div class="arc-best">${icon('star')}${tx('최고 기록','Best')} <strong>${best}</strong></div>`;
 const start=label=>`<button class="wide-button green-button arc-start" data-action="arc-start">${icon('play')} ${label}</button>`;
 const title=localized(game);
 if(result){
  return {title,body:`<div class="arc-end ${result.won?'arc-won':''}" role="status">
    <div class="arc-illustration">${result.won?uiSprite('medal'):art(game)}</div>
    <h3>${result.won?tx('성공!','Cleared!'):tx('한 번 더 도전해요!','Try again!')}</h3>
    <div class="arc-total">${result.score}</div>${bestLine}
    ${result.paid?`<div class="arc-bonus">${uiSprite('coin')}+${result.coins} · +${result.xp} XP</div>`:''}
    <p>${result.newBest?tx('새 기록을 세웠어요!','New personal best!'):result.won?tx('오늘의 보상 수령 완료','Today’s prize collected'):help}</p>
    ${start(tx('다시 하기','Play again'))}
    <button class="arc-list-link" data-action="panel-back">${icon('back')}${tx('게임 목록','All games')}</button>
   </div>`};
 }
 if(!ui.arcadePlaying)return {title,body:`<div class="arc-intro">
   <div class="arc-illustration">${art(game)}</div>
   <p>${help}</p>${bestLine}
   <div class="arc-bonus">${cleared(travel,game.id)?icon('check')+tx('오늘의 보상 수령 완료','Today’s prize collected'):tx('오늘 첫 성공','Daily win')+prize()}</div>
   ${start(tx('시작','Start'))}
  </div>`};
 return {title,body:`<div class="arc-round">
  <div class="arc-status"><span>${icon('star')}<b data-progress></b></span><strong data-extra></strong>
  <button data-action="arc-pause" aria-label="${tx('일시 정지','Pause')}"><i></i><i></i></button></div>
  <div class="arc-surface"><div class="arc-root" tabindex="-1"></div>
   <div class="arc-break" hidden><strong>${tx('잠시 쉬는 중','Paused')}</strong>
    <button data-action="arc-resume">${icon('play')}${tx('계속하기','Resume')}</button>
    <button data-action="arc-start">${icon('undo')}${tx('처음부터','Restart')}</button>
    <button data-action="panel-back">${icon('back')}${tx('게임 목록','All games')}</button></div>
  </div>
  <p class="arc-help">${help}</p>
 </div>`};
}

// A single clock drives the active game. Delayed actions and input handlers
// belong to this round only. A backgrounded tab always requires an explicit resume.
export function mountRound(root,game,sound,finish){
 const area=root.closest('.arc-round');
 const pausePanel=area.querySelector('.arc-break'),toggle=area.querySelector('[data-action="arc-pause"]');
 const progress=area.querySelector('[data-progress]'),extra=area.querySelector('[data-extra]');
 let raf=0,paused=false,ended=false,last=0,time=0,cleanup;
 const frames=[],timers=new Set(),listeners=[];
 function request(){
  if(!paused&&!ended&&!raf&&(frames.length||timers.size)){
   if(!last)last=performance.now();
   raf=requestAnimationFrame(step);
  }
 }
 function step(now){
  if(ended||paused)return;
  const dt=Math.min(.06,Math.max(0,(now-last)/1000));
  last=now;time+=dt;
  for(const task of timers){
   if(ended||paused)break;
   if(task.at<=time){timers.delete(task);task.fn();}
  }
  for(const update of frames){if(!ended&&!paused)update(dt,time);}
  raf=0;
  if(!frames.length&&!timers.size)last=0;
  request();
 }
 function pause(value){
  if(ended||paused===value)return;
  paused=value;
  cancelAnimationFrame(raf);raf=0;last=0;
  pausePanel.hidden=!paused;root.inert=paused;
  toggle.disabled=paused;
  if(paused)pausePanel.querySelector('button').focus({preventScroll:true});
  else{focusGame();request();}
 }
 function focusGame(){(root.querySelector('[tabindex="0"]')||root).focus({preventScroll:true});}
 function stop(){
  if(ended)return;
  ended=true;cancelAnimationFrame(raf);timers.clear();frames.length=0;
  for(const remove of listeners)remove();
  if(typeof cleanup==='function')cleanup();
 }
 function listen(el,type,handler,options){
  el.addEventListener(type,handler,options);
  listeners.push(()=>el.removeEventListener(type,handler,options));
 }
 const api={
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  status(n,goal,note=''){
   const text=goal==null?String(n):n+' / '+goal;
   if(progress.textContent!==text)progress.textContent=text;
   if(extra.textContent!==String(note))extra.textContent=String(note);
  },
  frame(fn){frames.push(fn);request();},
  after(fn,ms){const task={fn,at:time+ms/1000};timers.add(task);request();return ()=>timers.delete(task);},
  on(el,type,handler,options){listen(el,type,e=>{if(!ended&&!paused)handler(e);},options);},
  sound,
  finish(won,points){
   if(ended||paused)return;
   stop();finish(Boolean(won),Math.max(0,Math.min(999999,Math.floor(points)||0)));
  }
 };
 listen(document,'visibilitychange',()=>{if(document.hidden)pause(true);});
 listen(window,'pagehide',()=>pause(true));
 cleanup=game.mount(root,api);
 focusGame();
 return {pause,stop,get paused(){return paused;}};
}
