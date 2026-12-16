// One canvas survives board re-renders. The falling blossoms, drifting lights
// and twinkling pinpoints are independent of the game's random number stream.
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let screen, canvas, ctx, height, frame=0, last=0, time=0, enabled=true;
let seed=9001;
function random(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
const dust=Array.from({length:39},(_,i)=>({
 x:random()*450, y:random()*1040, phase:random()*6.28, z:.4+random()*.8,
 speed:12+random()*21, petal:i<12, star:i>29
}));
function paint(t){
 if(screen==='cover'){
  // Light from the lantern and the glints on the gold lettering.
  const light=ctx.createRadialGradient(345,624,0,345,624,94);
  light.addColorStop(0,'rgba(255,221,110,.58)');
  light.addColorStop(1,'rgba(255,162,32,0)');
  ctx.save();
  ctx.globalCompositeOperation='screen';
  ctx.globalAlpha=.61+.23*Math.sin(t*3.4)+.14*Math.sin(t*7);
  ctx.fillStyle=light;
  ctx.fillRect(250,530,190,190);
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
 for(const d of dust){
  const phase=t*.78+d.phase;
  const drift=d.petal?Math.sin(phase*.7)*30:Math.cos(phase)*8;
  const span=height+50;
  const x=(d.x+drift+480)%480-15;
  let y=(d.y+(d.petal?t*d.speed:-t*d.speed*.4))%span;
  y=(y+span)%span-22;
  const blink=(Math.sin(phase*2.6)+1)*.5;
  ctx.save();
  ctx.translate(x,y);
  if(d.petal){
   ctx.rotate(phase*1.6+Math.sin(phase));
   ctx.scale(d.z*(.45+.5*Math.abs(Math.cos(phase))),d.z);
   ctx.globalAlpha=.9;
   ctx.fillStyle=d.z>.8?'#ffafbf':'#ffe3df';
   ctx.beginPath();
   ctx.moveTo(0,6);ctx.bezierCurveTo(-6,2,-4,-6,-1,-5);ctx.lineTo(0,-3);
   ctx.bezierCurveTo(5,-10,6,2,0,6);ctx.fill();
  }else{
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
