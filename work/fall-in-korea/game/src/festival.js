// One canvas survives board re-renders. The windblown leaves, drifting lights
// and twinkling pinpoints are independent of the game's random number stream.
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let screen, canvas, ctx, height, frame=0, last=0, time=0, enabled=true;
let seed=9001;
function random(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
const dust=Array.from({length:39},(_,i)=>({
 x:random()*450, y:random()*1040, phase:random()*6.28, z:.4+random()*.8,
 speed:12+random()*21, leaf:i<12, star:i>29
}));
// Keep the existing stars in place. The board only has a thin band of sky.
const leaves=[4,9,0,2,5].map((i,n)=>({...dust[i],x:42+86*n,near:n<2}));
const lights=dust.filter(d=>!d.leaf);
const villageAir=[...leaves,...lights], boardAir=[...leaves.slice(0,2),...lights];

function paintLeaf(d,phase){
 // A leaf turns edge-on with each gust. Light catches one half of the blade.
 const turn=Math.cos(phase*1.35);
 ctx.rotate(.73+.48*Math.sin(phase*1.07));
 ctx.scale(d.z*(.48+.52*Math.abs(turn)),d.z);
 ctx.globalAlpha=d.near ? .86 : .7;
 ctx.fillStyle=d.near?'#5cb65d':'#2c9e78';
 ctx.beginPath();
 ctx.moveTo(0,-7);
 ctx.bezierCurveTo(4,-3,5,3,0,6);
 ctx.bezierCurveTo(-5,3,-3,-3,0,-7);
 ctx.fill();
 ctx.fillStyle=d.near?'#bde871':'#83d998';
 ctx.beginPath();
 ctx.moveTo(0,-7);
 ctx.bezierCurveTo(4,-3,5,3,0,6);
 ctx.quadraticCurveTo(2,0,0,-7);
 ctx.fill();
 ctx.strokeStyle='#ebf69c';
 ctx.lineWidth=.72;
 ctx.beginPath();
 ctx.moveTo(-.5,7.5);
 ctx.quadraticCurveTo(1.6,2,.25,-4.6);
 ctx.stroke();
}
function paint(t){
 if(screen==='cover'){
  // Light from the lantern and the glints on the gold lettering.
  const light=ctx.createRadialGradient(355,657,0,355,657,59);
  light.addColorStop(0,'rgba(255,228,165,.49)');
  light.addColorStop(1,'rgba(255,190,91,0)');
  ctx.save();
  ctx.globalCompositeOperation='screen';
  ctx.globalAlpha=.61+.23*Math.sin(t*3.4)+.14*Math.sin(t*7);
  ctx.fillStyle=light;
  ctx.fillRect(295,597,120,120);
  ctx.restore();
  for(const [x,y,offset] of [[124,93,0],[247,207,1.5],[354,149,3.2]]){
   const r=Math.max(0,Math.cos(t*1.5+offset))**14*16;
   if(r<.5)continue;
   ctx.save();ctx.translate(x,y);ctx.rotate(t*.6);
   ctx.fillStyle='#fffbe1';ctx.shadowColor='#ffb542';ctx.shadowBlur=9;
   ctx.beginPath();
   ctx.moveTo(0,-r);
   for(let n=0;n<4;n++){ctx.quadraticCurveTo(0,0,r,0);ctx.rotate(Math.PI/2);}
   ctx.fill();ctx.restore();
  }
 }
 for(const d of screen==='board'?boardAir:villageAir){
  const phase=t*.78+d.phase;
  const drift=d.leaf?t*d.speed*.42+Math.sin(phase)*17:Math.cos(phase)*8;
  const span=height+50;
  const x=(d.x+drift+480)%480-15;
  let y=(d.y+(d.leaf?t*d.speed*.74+4*Math.cos(phase*1.4):-t*d.speed*.4))%span;
  y=(y+span)%span-22;
  ctx.save();
  ctx.translate(x,y);
  if(d.leaf){
   paintLeaf(d,phase);
  }else{
   const blink=(Math.sin(phase*2.6)+1)*.5;
   ctx.globalAlpha=(.2+.8*blink)*Math.min(1,d.z);
   const r=d.z*(d.star?3.6:1.4);
   ctx.fillStyle='#fff7b9';
   ctx.shadowBlur=6;ctx.shadowColor='#ff9a26';
   ctx.beginPath();
   if(d.star){
    ctx.moveTo(0,-r*1.5);
    for(let i=0;i<4;i++){ctx.quadraticCurveTo(0,0,r*1.5,0);ctx.rotate(Math.PI/2);}
   }else ctx.arc(0,0,r,0,2*Math.PI);
   ctx.fill();
  }
  ctx.restore();
 }
}
function tick(now){
 if(now-last>=33){
  time+=Math.min(70,now-last)*.001;
  last=now;
  ctx.clearRect(0,0,450,height);
  paint(time);
 }
 frame=requestAnimationFrame(tick);
}
function schedule(){
 if(frame)cancelAnimationFrame(frame);
 frame=0;
 if(!ctx||document.hidden||motion.matches||!enabled)return;
 last=performance.now();
 frame=requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange',schedule);
motion.addEventListener('change',schedule);

export function dressStage(next,panel,previousPanel){
 const stage=document.querySelector('.game-shell');
 const changed=screen!==next;
 if(changed){
  screen=next;
  canvas=document.createElement('canvas');
  canvas.className='air';
  canvas.setAttribute('aria-hidden','true');
  height=next==='board'?203:980;
  canvas.width=900;
  canvas.height=height*2;
  ctx=canvas.getContext('2d');
  ctx?.scale(2,2);
 }
 if(canvas)stage.append(canvas);
 const shouldRun=!panel;
 if(changed||enabled!==shouldRun){enabled=shouldRun;schedule();}
 if(motion.matches||!stage.animate)return;
 if(changed){
  // Animate children instead of the scaled stage. All hit targets stay put.
  const reveal=(selector,dy,ms,delay=0)=>{
   stage.querySelectorAll(selector).forEach((node,i)=>node.animate([
    {opacity:.05,translate:'0 '+dy+'px'},
    {opacity:1,translate:'0 0'}
   ],{delay:delay+i*48,duration:ms,easing:'cubic-bezier(.16,.84,.19,1)',fill:'backwards'}));
  };
  reveal('.map-viewport,.scene-background',0,360);
  reveal('.era-ribbon,.board-events',-10,340,100);
  reveal('.game-hud',-18,340);
  reveal('.event-rail,.home-nav,.game-toolbar,.board-area',18,390,50);
  reveal('.order-card',20,330,75);
  reveal('.cover-emblem',-30,650,30);
  reveal('.moon-play',25,420,190);
 }
 if(panel && panel!==previousPanel){
  document.querySelector('.travel-modal')?.animate([
   {opacity:0,transform:'translateY(22px) scale(.93)'},
   {opacity:1,transform:'translateY(-2px) scale(1.006)',offset:.76},
   {opacity:1,transform:'none'}
  ],{duration:275,easing:'cubic-bezier(.18,.64,.3,1)'});
 }
}
