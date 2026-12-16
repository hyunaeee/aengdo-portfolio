import { tx } from './i18n.js';
import { characterArt, itemArt, icon } from './art-v4.js';

const range = n => Array.from({ length: n }, (_, i) => i);
const choose = (a, rand = Math.random) => a[Math.floor(rand() * a.length)];
const dir = [[-1,0], [0,-1], [0,1], [1,0]];
function adjacent(i,n) {
  const row = Math.floor(i/n), col = i%n;
  return dir.map(([dy,dx])=>[row+dy,col+dx])
    .filter(([r,c])=>r>=0 && c>=0 && r<n && c<n).map(([r,c])=>r*n+c);
}
function swap(board,a,b) {
  const copy=board.slice();
  [copy[a],copy[b]]=[copy[b],copy[a]];
  return copy;
}

// Patchwork. Count crossing runs once and test only neighboring swaps.
const M = 6;
const stitches = range(M*M).map(i=>adjacent(i,M));
export function matched(board) {
  const found=new Set();
  for(let i=0;i<board.length;i++) {
    for(const d of [1,M]) {
      if(d===1 && i%M>M-3) continue;
      if(board[i]===board[i+d] && board[i]===board[i+2*d]){
        found.add(i); found.add(i+d); found.add(i+2*d);
      }
    }
  }
  return found;
}
export function matchHint(board) {
  for(let a=0;a<board.length;a++) for(const b of stitches[a]) {
    if(a<b && board[a]!==board[b] && matched(swap(board,a,b)).size) return [a,b];
  }
  return [];
}
export function newPatchwork(rand=Math.random) {
  const board=[];
  for(let i=0;i<M*M;i++) {
    const pieces=range(5).filter(v=>!(i%M>1 && board[i-1]===v && board[i-2]===v) &&
      !(board[i-M]===v && board[i-2*M]===v));
    board.push(choose(pieces,rand));
  }
  // Fallback with a known move at 1 ↔ 7, including degenerate RNGs.
  return matchHint(board).length ? board : [0,1,0,2,3,4, 1,0,2,3,4,0, 2,3,4,0,1,2, 3,4,0,1,2,3, 4,0,1,2,3,4, 0,1,2,3,4,0];
}
function drop(board,gone) {
  const next=[], distances=[];
  for(let c=0;c<M;c++) {
    let to=M*(M-1)+c;
    for(let from=to;from>=0;from-=M) {
      if(gone.has(from)) continue;
      next[to]=board[from]; distances[to]=(to-from)/M; to-=M;
    }
    const height=(to-c)/M+1;
    for(;to>=0;to-=M) { next[to]=choose(range(5)); distances[to]=height; }
  }
  return {next,distances};
}

// Number seals. Read a line from its leading edge. Each tile participates
// in at most one pair. Retain origins to animate both halves of a merge.
export function slideSeals(board,direction) {
  const next=Array(16).fill(0), paths=[], joins=[];
  for(let line=0;line<4;line++) {
    const indices=range(4).map(j=>[3,15,12,0][direction] +
      [4,-1,-4,1][direction]*line + [-1,-4,1,4][direction]*j);
    const filled=indices.filter(i=>board[i]);
    let k=0;
    while(filled.length) {
      const from=filled.shift(), to=indices[k++];
      next[to]=board[from];
      paths.push([from,to]);
      if(board[filled[0]]===board[from]) {
        paths.push([filled.shift(),to]);
        joins.push(to);
        next[to]*=2;
      }
    }
  }
  return {next,paths,joins,changed:paths.some(([a,b])=>a!==b)};
}

// Sort rice cakes into four stacks of three, using two spare plates.
// A reverse search from a solved layout only accepts reversible moves.
const complete = pile => pile.length===3 && pile.every(v=>v===pile[0]);
function legal(piles,a,b) {
  return a!==b && piles[a].length>0 && piles[b].length<3 &&
    (!piles[b].length || piles[b].at(-1)===piles[a].at(-1));
}
function transfer(piles,a,b) {
  const next=piles.map(p=>p.slice());
  next[b].push(next[a].pop());
  return next;
}
const sortKey = piles=>piles.map(p=>p.join('')).sort().join('|');
export function newSweets(rand=Math.random) {
  const colors=range(4);
  let piles=colors.map(c=>[c,c,c]).concat([[],[]]);
  const seen=new Set([sortKey(piles)]), solutions=[];
  for(let count=0;count<28;count++) {
    const candidates=[];
    for(const [a,p] of piles.entries()) for(const [b,q] of piles.entries()) {
      if(a===b || !p.length || q.length===3 || (p.length>1 && p.at(-1)!==p.at(-2))) continue;
      const trial=transfer(piles,a,b);
      if(!seen.has(sortKey(trial))) candidates.push({a,b,trial});
    }
    if(!candidates.length) break;
    const {a,b,trial}=choose(candidates,rand);
    piles=trial;
    seen.add(sortKey(piles));
    solutions.unshift([b,a]);
  }
  return {piles,solutions};
}
export function sortHint(piles) {
  const queue=[{piles}], seen=new Set([sortKey(piles)]);
  for(let i=0;i<queue.length;i++) {
    const {piles:layout, first}=queue[i];
    if(layout.filter(complete).length===4) return first;
    for(let a=0;a<6;a++) for(let b=0;b<6;b++) {
      if(!legal(layout,a,b) || complete(layout[a])) continue;
      const next=transfer(layout,a,b), key=sortKey(next);
      if(seen.has(key)) continue;
      seen.add(key);
      queue.push({piles:next,first:first||[a,b]});
    }
  }
  return null;
}

// Picture. Store a reversible scramble, then shorten the route whenever
// the player revisits a layout. This keeps a hint available without a timer.
const solvedPicture = range(9);
function pictureStep(route,tile) {
  const current=route.at(-1);
  if(!adjacent(current.indexOf(8),3).includes(tile)) return false;
  const next=swap(current,current.indexOf(8),tile);
  const last=route.findIndex(b=>b.every((v,i)=>v===next[i]));
  if(last<0) route.push(next);
  else route.length=last+1;
  return true;
}
export function pictureRoute(rand=Math.random) {
  const route=[solvedPicture];
  for(let i=0;i<18;i++) {
    const blank=route.at(-1).indexOf(8);
    pictureStep(route,choose(adjacent(blank,3).filter(t=>t!==route.at(-2)?.indexOf(8)),rand));
  }
  if(route.length<8) {
    route.length=1;
    for(const step of [7,4,5,2,1,4,3,6,7,4,5,8])pictureStep(route,step);
  }
  return route;
}

// Each lower row must chase the dark lanterns above it. Only the first
// row has free choices. Try all 16 and retain the shortest solution.
export function switchLight(mask,i) {
  for(const cell of [i,...adjacent(i,4)]) mask^=1<<cell;
  return mask;
}
export function lightSolution(mask) {
  let best=null;
  for(let top=0;top<16;top++) {
    let trial=mask;
    const moves=[];
    for(let i=0;i<16;i++) {
      if(i<4 ? (top & 1<<i) : !(trial & 1<<(i-4))) {
        trial=switchLight(trial,i);
        moves.push(i);
      }
    }
    if(trial===65535 && (!best || moves.length<best.length)) best=moves;
  }
  return best;
}
export function newLanterns(rand=Math.random) {
  for(let attempt=0;attempt<10;attempt++) {
    const candidates=range(16);
    let mask=65535;
    for(let j=0;j<6;j++) mask=switchLight(mask,candidates.splice(Math.floor(rand()*candidates.length),1)[0]);
    if(lightSolution(mask).length>=5) return mask;
  }
  return [0,2,6,9,11].reduce(switchLight,65535);
}

// Shared input and compact tool row. Game lifecycle belongs to the host.
const note = n=>tx(n+'번 이동',n+(n===1?' move':' moves'));
const tool = (id,art,label)=>`<button type="button" class="pzl-tool" data-pzl-tool="${id}">${icon(art)}${label}</button>`;
const clueTool = ()=>tool('hint','bulb',tx('힌트','Hint'));
const undoTool = ()=>tool('undo','undo',tx('한 수 전','Undo'));
function setup(root,api,game,tools,press) {
  root.innerHTML=`<div class="pzl-shell"><div class="pzl-grid pzl-${game}"></div><div class="pzl-tools">${tools}</div></div>`;
  const grid=root.querySelector('.pzl-grid');
  api.on(root,'click',e=>{
    const button=e.target.closest('button');
    if(!button || !root.contains(button))return;
    if(button.hasAttribute('data-pzl')) press(+button.dataset.pzl);
    else if(button.dataset.pzlTool) press(button.dataset.pzlTool);
  });
  return grid;
}
function swipes(grid,api,move) {
  let start=null;
  api.on(grid,'pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary)return;
    start={x:e.clientX,y:e.clientY,id:e.pointerId,index:e.target.closest('[data-pzl]')?.dataset.pzl};
    e.target.setPointerCapture?.(e.pointerId);
  });
  api.on(grid,'pointercancel',()=>{start=null});
  api.on(grid,'pointerup',e=>{
    if(!start || start.id!==e.pointerId)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    const origin=start; start=null;
    if(Math.max(Math.abs(dx),Math.abs(dy))<14)return;
    move(Math.abs(dx)>Math.abs(dy) ? dx>0?0:2 : dy>0?1:3, Number(origin.index));
  });
}
function motion(api,el,frames,duration=180) {
  if(!api.reduced && el?.animate) el.animate(frames,{duration,easing:'cubic-bezier(.23,.83,.31,1)'});
}
function pulse(api,el) {
  motion(api,el,[{transform:'scale(.82)'},{transform:'scale(1.08)'},{transform:'none'}],240);
}
function hint(grid,indices) {
  [...grid.children].forEach((el,i)=>el.classList.toggle('pzl-guide',indices.includes(i)));
}
const valueBonus=(scale,spent)=>Math.max(1,scale-spent);

function patchwork(root,api) {
  const fabrics=['✿','◆','✦','☾','●'];
  const names=[tx('꽃','Flower'),tx('마름모','Diamond'),tx('별','Star'),tx('달','Moon'),tx('구슬','Pearl')];
  let board=newPatchwork(), picked=-1, left=18, score=0, busy=false;
  const goal=65;
  const grid=setup(root,api,'match',clueTool(),press);
  function render() {
    grid.innerHTML=board.map((v,i)=>`<button type="button" class="pzl-patch pzl-dye-${v}" data-pzl="${i}" aria-label="${i+1}, ${names[v]}" aria-pressed="${picked===i}"><span>${fabrics[v]}</span></button>`).join('');
    api.status(score,goal,tx(left+'회 남음',left+' left'));
  }
  function resolve(chain) {
    const gone=matched(board);
    if(!gone.size || chain>18) {
      if(score>=goal || !left) { api.finish(score>=goal,score); return; }
      if(gone.size || !matchHint(board).length) { board=newPatchwork(); render(); pulse(api,grid); }
      busy=false;
      return;
    }
    score+=gone.size + 2*(chain-1);
    api.sound('merge');
    for(const i of gone) motion(api,grid.children[i],[{transform:'scale(1)'},{transform:'scale(1.13)'},{transform:'scale(.2)',opacity:0}],160);
    api.after(()=>{
      const {next,distances}=drop(board,gone);
      board=next; render();
      distances.forEach((h,i)=>{ if(h) motion(api,grid.children[i],[{transform:'translateY(-'+h*108+'%)'},{transform:'none'}],195); });
      api.after(()=>resolve(chain+1),api.reduced?45:215);
    },api.reduced?30:145);
  }
  function attempt(a,b) {
    if(busy || !stitches[a]?.includes(b))return;
    picked=-1;
    const next=swap(board,a,b);
    busy=true;
    const valid=matched(next).size>0;
    for(const [from,to] of [[a,b],[b,a]]) {
      const el=grid.children[from],target=grid.children[to];
      const pos={transform:'translate('+(target.offsetLeft-el.offsetLeft)+'px,'+(target.offsetTop-el.offsetTop)+'px)'};
      motion(api,el,valid?[{transform:'none'},pos]:[{transform:'none'},pos,{transform:'none'}],valid?135:250);
    }
    api.after(()=>{
      if(!valid){render();busy=false;return;}
      board=next; left--; render(); resolve(1);
    },api.reduced?40:valid?132:245);
  }
  function press(i) {
    if(busy)return;
    if(i==='hint'){picked=-1;render();hint(grid,matchHint(board));return;}
    if(stitches[picked]?.includes(i))attempt(picked,i);
    else { picked=picked===i?-1:i;render(); }
  }
  swipes(grid,api,(d,a)=>attempt(a,a+[1,M,-1,-M][d]));
  render();
}

function seals(root,api) {
  const arrows=[tx('오른쪽','Right'),tx('아래','Down'),tx('왼쪽','Left'),tx('위','Up')];
  const controls=[2,3,1,0].map(i=>`<button type="button" class="pzl-arrow" data-pzl="${i}" aria-label="${arrows[i]}" style="--spin:${i*90}deg">${icon('arrow')}</button>`).join('');
  const grid=setup(root,api,'slide',controls,move);
  let board=Array(16).fill(0),busy=false,count=0;
  function spawn() {
    const i=choose(range(16).filter(k=>!board[k]));
    board[i]=Math.random()<.12?4:2;
    return i;
  }
  function render() {
    grid.innerHTML=board.map(v=>`<span class="pzl-seal pzl-num-${v}">${v||''}</span>`).join('');
    api.status(Math.max(...board),64,note(count));
  }
  function move(d) {
    if(busy)return;
    const {next,paths,changed,joins}=slideSeals(board,d);
    if(!changed)return;
    busy=true;
    count++;
    for(const [a,b] of paths) if(a!==b) {
      const x=grid.children[a],y=grid.children[b];
      x.style.zIndex=1;
      motion(api,x,[{transform:'none'},{transform:'translate('+(y.offsetLeft-x.offsetLeft)+'px,'+(y.offsetTop-x.offsetTop)+'px)'}],105);
    }
    api.after(()=>{
      board=next;
      const fresh=spawn();render();
      api.sound(joins.length?'merge':'generate');
      for(const i of [...joins,fresh])pulse(api,grid.children[i]);
      const best=Math.max(...board);
      if(best===64 || !range(4).some(t=>slideSeals(board,t).changed)) {
        api.after(()=>api.finish(best===64,best===64?valueBonus(1200,count*5):best),230);
      } else busy=false;
    },api.reduced?10:98);
  }
  swipes(grid,api,move);
  api.on(window,'keydown',e=>{
    const d=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.key);
    if(d!==-1 && !e.altKey && !e.metaKey && !e.ctrlKey){e.preventDefault();move(d);}
  });
  spawn();spawn();render();
}

function sweets(root,api) {
  const shapes=['✿','●','✧','◆'];
  const labels=[tx('매화','Plum'),tx('쑥','Mugwort'),tx('단호박','Pumpkin'),tx('흑임자','Sesame')];
  const stack=[newSweets().piles];
  let selected=-1, penalty=0, steps=0, done=false;
  const grid=setup(root,api,'sort',undoTool()+clueTool(),press);
  const undo=root.querySelector('[data-pzl-tool=undo]');
  function render() {
    const piles=stack.at(-1);
    const count=piles.filter(complete).length;
    grid.innerHTML=piles.map((pile,i)=>{
      const row=pile.map(v=>`<span class="pzl-cake pzl-dye-${v}">${shapes[v]}</span>`).join('');
      const label=pile.length?pile.map(v=>labels[v]).join(', '):tx('빈 접시','Empty plate');
      const className=complete(pile)?'pzl-closed':selected>=0 && legal(piles,selected,i)?'pzl-can':'';
      return `<button type="button" class="pzl-plate ${className}" data-pzl="${i}" aria-pressed="${i===selected}" aria-label="${i+1}, ${label}">${row}${complete(pile)?icon('check'):''}</button>`;
    }).join('');
    undo.disabled=stack.length===1;
    api.status(count,4,note(steps));
    if(count===4) {
      done=true;
      api.after(()=>api.finish(true,valueBonus(1300,steps*11+penalty)),350);
    }
  }
  function press(i) {
    if(done)return;
    const piles=stack.at(-1);
    if(i==='undo') {
      if(stack.length>1)stack.pop();
      selected=-1;render();return;
    }
    if(i==='hint') {
      const pair=sortHint(piles);
      if(pair) {
        selected=pair[0];render();hint(grid,[pair[1]]);
      } else {
        selected=-1;render();
        undo.classList.add('pzl-guide');
        api.status(piles.filter(complete).length,4,tx('한 수 전으로','Undo a move'));
      }
      penalty+=20;
      return;
    }
    undo.classList.remove('pzl-guide');
    if(selected>=0 && legal(piles,selected,i)) {
      const from=selected;
      stack.push(transfer(piles,from,i));steps++;
      selected=-1;render();
      const start=grid.children[from],end=grid.children[i];
      const x=start.offsetLeft-end.offsetLeft;
      const y=start.offsetTop-end.offsetTop+(piles[i].length+1-piles[from].length)*end.offsetHeight*.23;
      const tile=end.querySelectorAll('.pzl-cake')[piles[i].length];
      end.style.zIndex=2;
      motion(api,tile,[{transform:`translate(${x}px,${y}px)`},
        {transform:`translate(${x*.5}px,${y*.5-28}px)`},{transform:'none'}],295);
      api.sound(complete(stack.at(-1)[i])?'merge':'generate');
      if(complete(stack.at(-1)[i]))pulse(api,end);
    } else {
      selected=i===selected || !piles[i].length || complete(piles[i]) ? -1 : i;
      render();
    }
  }
  render();
}

function picture(root,api) {
  const route=pictureRoute();
  let steps=0, penalty=0, reveal=false, done=false;
  const grid=setup(root,api,'picture',tool('see','globe',tx('원본','Preview'))+clueTool(),press);
  const preview=root.querySelector('[data-pzl-tool=see]');
  function render() {
    const board=route.at(-1);
    const count=board.filter((v,i)=>i<8 && i===v).length;
    grid.classList.toggle('pzl-solved',count===8 || reveal);
    grid.innerHTML=(reveal?solvedPicture:board).map((v,i)=>{
      const label=v===8?tx('빈칸','Blank'):String(v+1);
      return `<button type="button" class="pzl-piece ${v===8?'pzl-gap':''}" style="background-position:${(v%3)*50}% ${(2+Math.floor(v/3))*100/6}%" data-pzl="${i}" aria-label="${label}"><span>${v+1}</span></button>`;
    }).join('');
    preview.setAttribute('aria-pressed',String(reveal));
    preview.innerHTML=icon(reveal?'back':'globe')+(reveal?tx('돌아가기','Back'):tx('원본','Preview'));
    api.status(count,8,note(steps));
    if(count===8) {
      done=true;
      api.after(()=>api.finish(true,valueBonus(1300,steps*8+penalty)),700);
    }
  }
  function press(i) {
    if(done)return;
    if(i==='hint') {
      reveal=false;penalty+=14;render();
      hint(grid,[route.at(-2).indexOf(8)]);
      return;
    }
    if(i==='see'||reveal){reveal=!reveal;render();return;}
    const blank=route.at(-1).indexOf(8);
    if(!pictureStep(route,i))return;
    steps++;render();
    const first=grid.children[i],last=grid.children[blank];
    motion(api,last,[{transform:'translate('+(first.offsetLeft-last.offsetLeft)+'px,'+(first.offsetTop-last.offsetTop)+'px)'},{transform:'none'}]);
    api.sound('generate');
  }
  render();
}

function lanterns(root,api) {
  const history=[newLanterns()];
  let steps=0, penalty=0, done=false;
  const grid=setup(root,api,'lights',undoTool()+clueTool(),press);
  const undo=root.querySelector('[data-pzl-tool=undo]');
  function render() {
    const mask=history.at(-1);
    let count=0;
    grid.innerHTML=range(16).map(i=>{
      const on=Boolean(mask & 1<<i);
      if(on)count++;
      return `<button type="button" class="pzl-lamp" aria-pressed="${on}" aria-label="${tx('한지등','Lantern')} ${i+1}" data-pzl="${i}"><span>✿</span></button>`;
    }).join('');
    undo.disabled=history.length===1;
    api.status(count,16,note(steps));
    if(count===16) {
      done=true;
      api.after(()=>api.finish(true,valueBonus(1150,steps*14+penalty)),400);
    }
  }
  function press(i) {
    if(done)return;
    if(i==='hint'){penalty+=30;hint(grid,lightSolution(history.at(-1)).slice(0,1));return;}
    if(i==='undo') {if(history.length>1)history.pop();render();return;}
    history.push(switchLight(history.at(-1),i));steps++;
    render();
    api.sound('generate');
    for(const j of [i,...adjacent(i,4)]) {
      motion(api,grid.children[j].firstElementChild,[{transform:'rotate(-16deg)'},{transform:'rotate(9deg)'},{transform:'none'}],350);
    }
  }
  render();
}

export const puzzleGames=[
  {id:'match',name:'색동 조각보',nameEn:'Bojagi Match',
    help:'이웃한 천을 바꿔 같은 무늬를 가로세로 3개 이상 잇고 18회 안에 65점을 모아요.',
    helpEn:'Swap neighbors to line up 3 or more matching patches and score 65 in 18 swaps.',
    art:()=>itemArt({chain:'bojagi',level:3}),mount:patchwork},
  {id:'slide',name:'도장 합치기',nameEn:'Lucky Seals',
    help:'화살표를 누르거나 밀어 같은 숫자를 합쳐 64를 만들어요.',
    helpEn:'Swipe or tap the arrows to combine equal seals and reach 64.',
    art:()=>itemArt({chain:'maedeup',level:3}),mount:seals},
  {id:'sort',name:'꽃떡 쌓기',nameEn:'Rice Cake Stacks',
    help:'맨 위 떡을 빈 접시나 같은 떡 위로 옮겨 한 종류씩 세 개를 쌓아요.',
    helpEn:'Move the top cake onto a match or an empty plate to make four stacks of three.',
    art:()=>itemArt({chain:'tteok',level:4}),mount:sweets},
  {id:'picture',name:'여름날의 한옥',nameEn:'A Hanok Summer',
    help:'빈칸 옆 조각을 눌러 그림을 1부터 8까지 차례로 맞춰요.',
    helpEn:'Tap a tile next to the gap to arrange the picture from 1 to 8.',
    art:()=>characterArt(1),mount:picture},
  {id:'lights',name:'한지등 골목',nameEn:'Lantern Lane',
    help:'누른 등과 상하좌우 불빛이 반대로 바뀌어요. 한지등 16개를 모두 켜요.',
    helpEn:'Light all 16 lanterns by toggling one and its four direct neighbors together.',
    art:()=>itemArt({chain:'lantern',level:4}),mount:lanterns},
];
