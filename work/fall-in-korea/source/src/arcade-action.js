import {tx} from './i18n.js';
import {characterArt,itemArt,uiSprite} from './art-v4.js';

const item=(chain,level)=>itemArt({chain,level});
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const pick=n=>Math.floor(Math.random()*n);
const hearts=n=>'♥'.repeat(n)+'♡'.repeat(3-n);
const hills=`<svg class="act-hills" viewBox="0 0 100 100" aria-hidden="true">
  <circle cx="71" cy="21" r="12" fill="#fff2ae" opacity=".19"/>
  <circle cx="71" cy="21" r="8.8" fill="#fff3c1"/>
  <path fill="none" stroke="#fff4cc" stroke-width=".9" stroke-linecap="round" opacity=".74"
    d="M6 23H31M34 23H38M10 20Q13 14 17 19Q21 10 27 20H30M67 33H91M75 30Q79 24 82 29Q85 24 88 30H95"/>
  <path fill="#488e95" d="M0 64L11 41L24 51L42 32L60 54L69 47L87 56L100 37V100H0Z"/>
  <path fill="#286b75" d="M0 48Q14 46 30 63L43 56L57 60L82 41L100 54V100H0Z"/>
  <path fill="#215268" d="M0 55L20 68L50 62L68 72L100 54V100H0Z"/>
  <path fill="#1b4156" d="M0 72Q27 68 53 74T100 67V100H0Z"/>
  <path fill="none" stroke="#7cd3be" stroke-width=".55" stroke-linecap="round" opacity=".65"
    d="M3 75H14M30 79H42M18 89H23M63 77H72M7 84H25M79 82H89M88 91H97M42 96H59"/>
</svg>`;

function place(el,x,y,angle=0) {
  el.style.left=x+'%';
  el.style.top=y+'%';
  el.style.transform='translate(-50%,-50%) rotate('+angle+'deg)';
}

// One unit is 1% of the square stage. The host owns all timers and listeners.
function field(root,api,mode,label,goal) {
  const stage=document.createElement('div');
  stage.className='act-stage act-'+mode;
  stage.tabIndex=0;
  stage.setAttribute('role','group');
  stage.setAttribute('aria-label',label);
  stage.innerHTML=hills;
  root.replaceChildren(stage);
  let score=0, ended=false, lastStatus='';
  function piece(cls,art,x,y,size) {
    const el=document.createElement('span');
    el.className='act-piece act-'+cls;
    el.innerHTML=art;
    el.style.width=size+'%';
    place(el,x,y);
    stage.append(el);
    return el;
  }
  function status(extra) {
    const key=score+' '+extra;
    if(key===lastStatus||ended)return;
    lastStatus=key;
    api.status(score,goal,extra);
  }
  function signal(x,y,good=true,note=good?'+1':'×') {
    if (ended) return;
    if(good)score++;
    api.sound(good?'merge':'generate');
    const pop=piece(good?'positive':'negative',note,clamp(x,10,90),clamp(y,17,93),18);
    if(!api.reduced && pop.animate) pop.animate([
      {transform:'translate(-50%,-25%) scale(.7)',opacity:.5},
      {transform:'translate(-50%,-74%) scale(1.14)',opacity:1,offset:.28},
      {transform:'translate(-50%,-138%)',opacity:0}
    ],{duration:480,fill:'forwards'});
    api.after(()=>pop.remove(),490);
  }
  function finish() {
    if(ended)return;
    ended=true;
    api.after(()=>api.finish(score>=goal,score),380);
  }
  function control(fn) {
    api.on(stage,'pointerdown',event=>{
      if(ended || event.button!==0 || event.isPrimary===false)return;
      event.preventDefault();
      stage.focus({preventScroll:true});
      fn(event);
    });
    api.on(stage,'keydown',event=>{
      if(ended || event.repeat || !['Space','Enter'].includes(event.code))return;
      event.preventDefault();
      fn(event);
    });
  }
  function frame(fn){
    api.frame((dt,time)=>{ if(!ended)fn(dt,time); });
  }
  return {stage,piece,signal,status,finish,control,frame};
}

function jump(root,api) {
  const g=field(root,api,'jump',tx('눌러서 점프','Tap to jump'),7);
  const floor=g.piece('road','',50,85,104);
  const bird=g.piece('hero',characterArt(0),22,70,22);
  const shadow=g.piece('shadow','',22,80,17);
  const obstacle=g.piece('obstacle',item('celadon',1),95,75,14);
  let x=95, altitude=0, velocity=0, obstacles=0, judged=false;
  g.status('0 / 10');
  g.control(()=>{
    if(altitude>0)return;
    velocity=144;
    api.sound('generate');
  });
  g.frame((dt,t)=>{
    const speed=66+obstacles*3;
    // Integrate in small steps so a slow display cannot skip a collision.
    for(let left=Math.min(dt,.15);left>0;left-=1/90) {
      const step=Math.min(left,1/90);
      velocity-=340*step;
      altitude=Math.max(0,altitude+velocity*step);
      if(!altitude)velocity=0;
      if(t>.82)x-=speed*step;
      if(!judged && x<=32 && (altitude<10||x<12)){
        const safe=x<12;
        judged=true;
        g.signal(22,54-altitude,safe);
        g.status((obstacles+1)+' / 10');
        obstacle.style.opacity='.32';
        if(obstacles===9){g.finish();return;}
      }
    }
    if(x < -8){
      obstacles++;
      x=108+pick(18);
      judged=false;
      obstacle.innerHTML=item('celadon',obstacles%2?2:1);
      obstacle.style.opacity='1';
    }
    const bob=api.reduced||altitude?0:Math.abs(Math.sin(t*11))*1.7;
    place(bird,22,70-altitude-bob,api.reduced?0:-velocity*.08);
    shadow.style.opacity=String(.58-altitude*.012);
    place(obstacle,x,75);
    if(!api.reduced)floor.style.backgroundPosition=(x%10)+'cqw 0';
  });
}

function catchBags(root,api) {
  const g=field(root,api,'catch',tx('좌우로 이동','Move sideways'),10);
  const rabbit=g.piece('hero',characterArt(7),50,89,22);
  const tray=g.piece('tray','',50,80,25);
  let x=50, pointer=null, next=.83, dropped=0, prior=50;
  const bags=[], lanes=[];
  // Three shuffled sets give every lane equal weight. Standing still can't
  // clear a run, and the rabbit never has to reverse between identical drops.
  function nextLane(){
    if(!lanes.length)lanes.push(14,32,50,68,86);
    const choices=lanes.filter(lane=>lane!==prior);
    prior=choices[pick(choices.length)];
    lanes.splice(lanes.indexOf(prior),1);
    return prior;
  }
  function move(to) {
    x=clamp(to,11,89);
    place(rabbit,x,89);
    place(tray,x,80);
  }
  function follow(event){
    const rect=g.stage.getBoundingClientRect();
    move((event.clientX-rect.left)*100/rect.width);
  }
  g.control(event=>{
    if(event.pointerId==null)return;
    pointer=event.pointerId;
    g.stage.setPointerCapture?.(pointer);
    follow(event);
  });
  api.on(g.stage,'pointermove',event=>{if(event.pointerId===pointer)follow(event);});
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
    api.on(g.stage,type,event=>{if(event.pointerId===pointer)pointer=null;});
  }
  api.on(g.stage,'keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    move(x+(event.key==='ArrowLeft'?-8:8));
  });
  g.status('0 / 15');
  g.frame((dt,t)=>{
    if(dropped<15 && t>=next) {
      const base=nextLane();
      bags.push({el:g.piece('gift',uiSprite('bag'),base,-7,15),base,y:-7,speed:40+dropped*1.35});
      next=t+1.16-.024*dropped;
      dropped++;
    }
    for(let i=bags.length-1;i>=0;i--){
      const b=bags[i];
      b.y+=b.speed*dt;
      const drift=api.reduced?0:Math.sin(b.y*.07+b.base)*2.7;
      place(b.el,b.base+drift,b.y,drift*3);
      if(b.y>=74){
        const good=Math.abs(x-b.base-drift)<=15;
        g.signal(b.base+drift,68,good);
        b.el.remove();
        bags.splice(i,1);
        g.status((dropped-bags.length)+' / 15');
      }
    }
    if(dropped===15 && !bags.length)g.finish();
  });
}

function tap(root,api) {
  const g=field(root,api,'tap',tx('호랑이 찾기','Find the tiger'),10);
  const holes=Array.from({length:9},(_,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='act-hole';
    b.disabled=true;
    g.stage.append(b);
    api.on(b,'click',()=>choose(i));
    return b;
  });
  let target=-1, last=-1, next=.9, turns=0, t=0;
  function choose(i){
    if(target<0 || holes[i].disabled)return;
    const good=i===target;
    holes[i].classList.add(good?'act-found':'act-missed');
    g.signal(i%3*31+19,Math.floor(i/3)*31+18,good,good?'+1':'−1s');
    if(!good)t+=1;
    target=-1;
    next=t+.24;
    for(const b of holes)b.disabled=true;
  }
  g.status('18s');
  g.frame((dt,elapsed)=>{
    if(elapsed<.9)return;
    t+=dt;
    g.status(Math.ceil(Math.max(0,18-t))+'s');
    if(t>=18){target=-1;g.finish();return;}
    if(t<next && turns)return;
    target=pick(9);
    if(target===last)target=(last+1+pick(8))%9;
    last=target;
    const others=[0,2,3,4,5,6,7,8,9,10,11,12,13,14];
    const start=pick(others.length);
    holes.forEach((b,i)=>{
      b.disabled=false;
      b.className='act-hole';
      const tiger=i===target;
      b.setAttribute('aria-label',tiger?tx('호랑이','Tiger'):tx('다른 친구','Another friend'));
      b.innerHTML=characterArt(tiger?1:others[(start+i)%others.length]);
      if(!api.reduced)b.firstElementChild.animate?.([{transform:'translateY(50%)'},{transform:'none'}],130);
    });
    next=t+Math.max(.9,1.72-.045*turns++);
  });
}

function stack(root,api) {
  const g=field(root,api,'stack',tx('청자 쌓기','Stack celadon'),7);
  const bowl='<i></i><b>✧</b>';
  g.piece('shelf','',50,93,82);
  g.piece('bowl',bowl,50,86,32);
  let x=17, base=50, row=0, direction=1, lives=3, wait=.8, t=0;
  const guide=g.piece('guide','',50,77,32);
  let current=g.piece('bowl',bowl,x,74,32);
  function status(){g.status(hearts(lives)+' '+Math.ceil(Math.max(0,30-t))+'s');}
  status();
  g.control(()=>{
    if(t<wait)return;
    const good=Math.abs(x-base)<=10;
    const y=77-9*row;
    if(good){
      x=Math.abs(x-base)<=3?base:x;
      place(current,x,y);
      if(!api.reduced)current.animate?.([
        {transform:'translate(-50%,-80%)'},
        {transform:'translate(-50%,-44%) scale(1.03,.94)',offset:.68},
        {transform:'translate(-50%,-50%)'}
      ],175);
      base=x;
      row++;
      place(guide,base,y-9);
    }else{
      lives--;
      current.remove();
    }
    g.signal(x,y-9,good);
    status();
    if(!lives||row===7){guide.remove();g.finish();return;}
    direction=base>50?1:-1;
    x=direction>0?17:83;
    current=g.piece('bowl',bowl,x,74-row*9,32);
    wait=t+.26;
  });
  g.frame((dt,time)=>{
    t=time;
    status();
    if(t>=30){g.finish();return;}
    if(t<wait)return;
    x+=direction*dt*(40+4*row);
    if(x<17 || x>83){x=clamp(x,17,83);direction*=-1;}
    place(current,x,74-row*9);
  });
}

function beat(root,api) {
  const g=field(root,api,'beat',tx('황금 칸에서 톡','Tap in the gold zone'),8);
  g.piece('baker',characterArt(7),50,32,47);
  const pestle=g.piece('pestle','',74,39,8);
  g.piece('mortar','',50,55,42);
  const dough=g.piece('dough',item('tteok',2),50,46,25);
  g.piece('track','<i></i>',50,79,86);
  const needle=g.piece('needle','',10,79,5);
  let phase=0, strokes=0, tapped=false, reverse=false;
  g.status('0 / 12');
  function strike(good){
    tapped=true;
    strokes++;
    g.signal(50,42,good);
    g.status(strokes+' / 12');
    needle.style.opacity='.35';
    if(good)dough.innerHTML=item('tteok',2+Math.min(3,Math.floor(strokes/3)));
    if(!api.reduced){
      pestle.animate?.([{transform:'translate(-50%,-50%) rotate(24deg)'},{transform:'translate(-155%,-21%) rotate(40deg)'},{transform:'translate(-50%,-50%) rotate(24deg)'}],270);
      dough.animate?.([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-44%) scale(1.18,.8)'},{transform:'translate(-50%,-50%)'}],260);
    }
    if(strokes===12)g.finish();
  }
  place(pestle,74,39,24);
  g.control(()=>{if(!tapped && phase>0)strike(Math.abs(phase-.5)<=.15);});
  g.frame((dt,t)=>{
    if(t<.8)return;
    phase+=dt/(1.5-.035*(strokes-Number(tapped)));
    if(phase>=1){
      if(!tapped)strike(false);
      phase=0;
      tapped=false;
      reverse=!reverse;
      needle.style.opacity='1';
    }
    place(needle,10+80*(reverse ? 1-phase : phase),79);
  });
}

export const actionGames=[
  {id:'jump',name:'까치 점프',nameEn:'Magpie Hop',help:'눌러서 그릇 10개 중 7개를 뛰어넘어요.',helpEn:'Tap to hop over 7 of 10 bowls.',art:()=>characterArt(0),mount:jump},
  {id:'catch',name:'복주머니 받기',nameEn:'Lucky Pouches',help:'토끼를 좌우로 끌어 복주머니 15개 중 10개를 받아요.',helpEn:'Drag the rabbit to catch 10 of 15 pouches.',art:()=>uiSprite('bag'),mount:catchBags},
  {id:'tap',name:'호랑이 찾기',nameEn:'Spot the Tiger',help:'18초 안에 호랑이를 10번 찾아요. 틀리면 1초가 줄어요.',helpEn:'Find 10 tigers in 18 seconds. A miss costs 1 second.',art:()=>characterArt(1),mount:tap},
  {id:'stack',name:'청자 쌓기',nameEn:'Celadon Tower',help:'그릇이 점선 위에 올 때 눌러 7층을 쌓아요.',helpEn:'Tap over the dotted outline to stack 7 bowls.',art:()=>item('celadon',3),mount:stack},
  {id:'beat',name:'떡방아 장단',nameEn:'Rice Cake Rhythm',help:'표시가 황금 칸을 지날 때 눌러 12번 중 8번을 맞혀요.',helpEn:'Tap in the gold zone on 8 of 12 beats.',art:()=>item('tteok',5),mount:beat}
];
