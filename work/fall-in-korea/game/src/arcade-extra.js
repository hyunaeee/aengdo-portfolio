import {tx} from './i18n.js';
import {itemArt,characterArt,icon} from './art-v4.js';

const food=level=>itemArt({chain:'hangwa',level});
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
const row=i=>Math.floor(i/5);
const col=i=>i%5;
const range=n=>Array.from({length:n},(_,i)=>i);

function arena(root,api,mode,label){
  const box=document.createElement('div');
  box.className='ex-field ex-'+mode;
  box.tabIndex=0;
  box.setAttribute('aria-label',label);
  box.setAttribute('role','group');
  root.replaceChildren(box);
  let ended=false;
  function end(win,score){
    if(ended)return;
    ended=true;
    api.after(()=>api.finish(win,score),300);
  }
  function on(type,fn){
    api.on(box,type,e=>{if(!ended)fn(e);});
  }
  function frame(fn){
    api.frame((dt,t)=>{if(!ended)fn(dt,t);});
  }
  function piece(cls,art=''){
    const s=document.createElement('span');
    s.className='ex-'+cls;
    s.innerHTML=art;
    box.append(s);
    return s;
  }
  return {box,on,frame,end,piece};
}
function move(el,x,y){
  el.style.left=x+'%';
  el.style.top=y+'%';
}

function bounce(root,api){
  const g=arena(root,api,'bounce',tx('받침 움직이기','Move the paddle'));
  const blocks=range(18).map(i=>{
    const el=g.piece('brick ex-tone'+Math.floor(i/6),'✦');
    const x=10+(i%6)*16,y=10+Math.floor(i/6)*8;
    move(el,x,y);
    return {el,x,y,hit:false};
  });
  const paddle=g.piece('paddle');
  const ball=g.piece('ball');
  let px=50,x=50,y=84,vx=29,vy=-57,lives=3,score=0,t=0,resume=1;
  const status=()=>api.status(score,12,'♥'.repeat(lives)+'♡'.repeat(3-lives));
  status();
  function steer(target){
    px=clamp(target,13,87);
    move(paddle,px,90);
    if(t<resume){x=px;move(ball,x,84);}
  }
  steer(50);
  function follow(e){
    const r=g.box.getBoundingClientRect();
    steer(100*(e.clientX-r.left)/r.width);
  }
  g.on('pointerdown',e=>{
    e.preventDefault();
    g.box.focus({preventScroll:true});
    g.box.setPointerCapture?.(e.pointerId);
    follow(e);
  });
  g.on('pointermove',e=>{if(e.buttons||e.pointerType==='touch')follow(e);});
  g.on('keydown',e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      steer(px+(e.key==='ArrowLeft'?-7:7));
    }
  });
  g.frame((dt,time)=>{
    t=time;
    if(t<resume)return;
    for(let left=Math.min(.15,dt);left>0;left-=.008){
      const step=Math.min(.008,left);
      const ox=x;
      x+=step*vx;y+=step*vy;
      if(x<=2.4||x>=97.6){vx=-vx;x=clamp(x,2.4,97.6);}
      if(y<=2.4){vy=Math.abs(vy);y=2.4;}
      if(vy>0&&y>=85&&y<=88&&Math.abs(x-px)<15){
        const speed=65+score*1.9;
        const tilt=clamp((x-px)/14,-1,1);
        vx=speed*(Math.abs(tilt)<.1 ? (vx>0 ? .18 : -.18) : tilt*.76);
        vy=-Math.sqrt(speed**2-vx**2);
        y=85;
        api.sound('generate');
      }
      if(y>103){
        lives--;status();
        if(!lives){g.end(false,score);return;}
        resume=t+.8;x=px;y=84;vx=lives===2?-30:30;vy=-57;
        break;
      }
      for(const b of blocks){
        if(b.hit||Math.abs(x-b.x)>9.4||Math.abs(y-b.y)>5.5)continue;
        b.hit=true;
        b.el.remove();
        if(Math.abs(ox-b.x)>9.4)vx=-vx;else vy=-vy;
        score++;status();api.sound('merge');
        if(score===12){g.end(true,score);return;}
        break;
      }
    }
    move(ball,x,y);
  });
}

function dragon(root,api){
  const g=arena(root,api,'dragon',tx('용의 방향을 바꿔요','Steer the dragon'));
  const field=g.piece('garden');
  const keys=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'];
  const controls=g.piece('arrows',keys.map((k,i)=>'<button type="button" aria-label="'+
    tx(['위','오른쪽','아래','왼쪽'][i],k)+'" data-dir="'+i+'">'+icon('arrow')+'</button>').join(''));
  const body=[54,53,52];
  let direction=1,queue=[],score=0,meal=58,next=1.2,swipe=null;
  function draw(){
    const html=(n,cls,art='')=>'<span class="ex-'+cls+'" style="left:'+n%10*10+'%;top:'+Math.floor(n/10)*10+'%">'+art+'</span>';
    field.innerHTML=html(meal,'meal',food(2))+body.map((n,i)=>html(n,i?'scale':'face',i?'':characterArt(4))).join('');
  }
  function turn(d){
    const last=queue.at(-1)??direction;
    if(queue.length<2 && d!==last && (d+2)%4!==last)queue.push(d);
  }
  g.on('keydown',e=>{
    const d=keys.indexOf(e.key);
    if(d>=0){e.preventDefault();turn(d);}
  });
  g.on('click',e=>{
    const button=e.target.closest('[data-dir]');
    if(button)turn(Number(button.dataset.dir));
  });
  g.on('pointerdown',e=>{
    if(controls.contains(e.target))return;
    e.preventDefault();
    g.box.focus({preventScroll:true});
    g.box.setPointerCapture?.(e.pointerId);
    swipe=e;
  });
  g.on('pointermove',e=>{
    if(!swipe||e.pointerId!==swipe.pointerId)return;
    const dx=e.clientX-swipe.clientX,dy=e.clientY-swipe.clientY;
    if(Math.max(Math.abs(dx),Math.abs(dy))<10)return;
    turn(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0));
    swipe=e;
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])g.on(type,()=>{swipe=null;});
  draw();api.status(0,7);
  g.frame((dt,t)=>{
    if(t<next)return;
    next=t+.36-score*.018;
    direction=queue.shift()??direction;
    // The garden wraps on all four sides. A departing tail is a legal move.
    const x=(body[0]%10+[0,1,0,-1][direction]+10)%10;
    const y=(Math.floor(body[0]/10)+[-1,0,1,0][direction]+10)%10;
    const n=x+10*y;
    if(n!==meal)body.pop();
    if(body.includes(n)){g.end(false,score);return;}
    body.unshift(n);
    if(n===meal){
      score++;api.status(score,7);api.sound('merge');
      const free=range(100).filter(k=>!body.includes(k));
      meal=free[Math.floor(Math.random()*free.length)];
    }
    draw();
    if(score===7)g.end(true,score);
  });
}

// Split a full traversal of the grid into four simple routes. Rotation and
// reflection preserve solvability, and players can use any disjoint routes.
const routes=[
  [[0,1,2,7,6,5],[10,11,12,13,8,3,4],[9,14,19,24,23,18,17],[22,21,20,15,16]],
  [[0,5,10,15,20,21,22],[1,6,11,16,17,18,23,24],[2,7,12,13,14,19],[3,4,9,8]],
  [[0,1,6,7,2,3,4],[5,10,11,12,13,8,9],[15,16,21,20],[22,17,18,23,24,19,14]]
];
const colors=['#f29943','#89eab5','#f4a8c7','#83c9ff'];
const adjacent=(a,b)=>Math.abs(row(a)-row(b))+Math.abs(col(a)-col(b))===1;
function connect(root,api){
  const g=arena(root,api,'connect',tx('같은 한과 잇기','Connect matching sweets'));
  const transform=pickTransform();
  const pairs=routes[Math.floor(Math.random()*routes.length)].map(path=>[transform(path[0]),transform(path.at(-1))]);
  const paths=pairs.map(()=>[]);
  const owner=n=>pairs.findIndex(pair=>pair.includes(n));
  const cells=range(25).map(i=>{
    const el=document.createElement('button'),k=owner(i);
    el.type='button';
    el.className='ex-cell';
    el.setAttribute('aria-label',(i+1)+(k<0?'':' · '+tx('한과 ','Sweet ')+(k+1)));
    if(k>=0)el.innerHTML='<span class="ex-sweet" style="background:'+colors[k]+'">'+food(2+k)+'</span>';
    g.box.append(el);
    return el;
  });
  const ink=g.piece('ink');
  let active=-1,pointer=null;
  function draw(){
    const lines=paths.map((p,k)=>'<polyline stroke="'+colors[k]+'" points="'+
      p.map(n=>(10+20*col(n))+','+(10+20*row(n))).join(' ')+'"/>').join('');
    ink.innerHTML='<svg viewBox="0 0 100 100" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+lines+'</svg>';
    for(let i=0;i<25;i++)cells[i].classList.toggle('ex-tip',active>=0&&paths[active].at(-1)===i);
    const score=paths.filter((p,k)=>p.length>1&&pairs[k].includes(p.at(-1))).length;
    api.status(score,4);
    if(score===4)g.end(true,score);
  }
  function step(i,start=false){
    if(i<0 || i>=25)return;
    const k=owner(i);
    const path=paths[active];
    if(path?.at(-1)===i)return;
    if(path && adjacent(path.at(-1),i) && k===active && i!==path[0]){
      path.push(i);active=-1;api.sound('merge');
    }else if(start && k>=0){
      active=k;paths[k]=[i];api.sound('generate');
    }else if(path && path.includes(i)){
      path.splice(path.indexOf(i)+1);
    }else if(path && k<0 && adjacent(path.at(-1),i) && !paths.some(p=>p.includes(i))){
      path.push(i);
    }else return;
    draw();
  }
  function locate(e){
    const r=g.box.getBoundingClientRect();
    const x=Math.floor((e.clientX-r.left)*5/r.width),y=Math.floor((e.clientY-r.top)*5/r.height);
    return x<0||x>4||y<0||y>4?-1:y*5+x;
  }
  g.on('pointerdown',e=>{
    e.preventDefault();pointer=e.pointerId;
    g.box.setPointerCapture?.(pointer);
    step(locate(e),true);
  });
  function trace(e){
    if(pointer!==e.pointerId||active<0)return;
    const target=locate(e);
    if(target<0)return;
    // Fill skipped cells along a straight swipe on low-refresh devices.
    const from=paths[active].at(-1);
    if(from===target)return;
    if(row(from)!==row(target)&&col(from)!==col(target))return;
    const delta=Math.sign(target-from)*(row(from)===row(target)?1:5);
    for(let i=from+delta;active>=0;i+=delta){
      step(i);
      if(i===target||active<0||paths[active].at(-1)!==i)break;
    }
  }
  g.on('pointermove',trace);
  g.on('pointerup',e=>{if(pointer===e.pointerId){trace(e);pointer=null;}});
  g.on('pointercancel',()=>{pointer=null;});
  g.on('click',e=>{if(e.detail===0)step(cells.indexOf(e.target.closest('button')),true);});
  draw();
}
function pickTransform(){
  const rotate=Math.floor(Math.random()*4),flip=Math.random()<.5;
  return n=>{
    let x=flip?4-col(n):col(n),y=row(n);
    for(let i=0;i<rotate;i++) [x,y]=[4-y,x];
    return x+5*y;
  };
}

export const extraGames=[
  {id:'bounce',name:'단청 벽돌깨기',nameEn:'Dancheong Bounce',help:'받침을 좌우로 끌어 공을 튕기고 벽돌 12개를 깨요.',helpEn:'Drag the paddle to bounce the ball and clear 12 bricks.',art:()=>itemArt({chain:'fan',level:3}),mount:bounce},
  {id:'dragon',name:'약과 먹는 용',nameEn:'Yakgwa Dragon',help:'쓸거나 화살표로 움직여 몸에 닿지 않고 약과 7개를 먹어요.',helpEn:'Swipe or use arrows to eat 7 sweets without crossing your tail.',art:()=>characterArt(4),mount:dragon},
  {id:'connect',name:'한과 짝 잇기',nameEn:'Hangwa Paths',help:'같은 한과끼리 선이 겹치지 않게 이어요. 한과를 누르면 다시 그려요.',helpEn:'Link matching sweets without crossing. Tap a sweet to redraw.',art:()=>food(4),mount:connect}
];
