import {mountRound,getGame} from './arcade.js';
import {createInitialState,hydrateState,applyAction,refreshEnergy,refreshTravel,getEra,getLevel,ITEM_CHAINS} from './game.js';
import {ERAS,BUILDINGS} from './travel-content.js';
import {language,setLanguage,tx,localized,itemName,resultMessage,esc} from './i18n.js';
import {icon,itemArt,buildingArt} from './art-v4.js';
import {captureAction,playAction} from './festival-motion.js';
import {dressStage} from './festival.js';
import {coverView,eraStops,eraRibbon,homeView,boardView,selectionView,countdown,energyTime} from './views-v4.js';
import {panelView} from './panels-v4.js';
import {nextHint,matchingCells} from './guide.js';
import {createProgressStore} from './progress-store.js';

const $=selector=>document.querySelector(selector);
const isNative=false;
let storage,progress;
try{storage=window.portfolioGameStorage;}catch{}
try{
 const preferences=undefined;
 progress=await createProgressStore({storage,preferences});
}catch(error){
 const reason=error.code==='NEWER_SAVE'?'게임 버전과 기기 시간을 확인해 주세요.<br>Check your game version and device clock.':
  error.code==='CORRUPT_SAVE'?'저장 기록이 손상되어 원본을 보존했어요.<br>Your damaged save has been left intact.':
  '저장한 여행을 불러오지 못했어요.<br>Could not load your saved journey.';
 $('#app').innerHTML='<div style="padding:24px;text-align:center;color:white"><p>'+reason+'</p><button style="margin-top:20px;padding:16px;background:#fff;border-radius:16px" id="retry-load">다시 시도 · Retry</button></div>';
 $('#retry-load').onclick=()=>location.reload();
 throw error;
}
let state,sound=false;
try{
 state=hydrateState(progress.raw);
}catch{state=createInitialState();}
try{sound=storage?.getItem('morning-merge-sound')==='true';}catch{}
const arcadeLaunch=window.self===window.top&&new URLSearchParams(location.search).get('arcade')==='1';
let round=null,welcome=window.self===window.top&&!arcadeLaunch;
try{welcome=welcome&&storage?.getItem('festival-welcome')!=='seen';}catch{}
let beforeTitle='home';
const ui={temporary:progress.temporary,trail:[],sale:null,screen:welcome?'cover':'home',panel:null,selected:null,detail:null,collectionChain:'maedeup',character:0,building:'gate',eraView:ERAS.indexOf(getEra(state)),sound,purchase:null,scrollTo:true};
let blocked=false;
let returnFocus=null,toastTimer,scale=1,drag=null,mapDrag=null,ignoreMapClick=false,audioContext,memoryTimer;
const requestedLanguage=new URLSearchParams(location.search).get('lang');setLanguage(['ko','en'].includes(requestedLanguage)?requestedLanguage:language());
function persist(){
 if(blocked)return;
 progress.save(JSON.stringify(state)).catch(error=>{
  if(error.code==='SAVE_CONFLICT'){
   blocked=true;
   const box=document.createElement('dialog');
   box.className='save-conflict';
   box.innerHTML='<p>'+tx('다른 창에서 여행을 진행했어요. 최신 기록을 불러오세요.','Another tab saved a newer journey. Reload to continue.')+'</p><button class="wide-button green-button">'+tx('다시 열기','Reload')+'</button>';
   box.addEventListener('cancel',event=>event.preventDefault());
   box.querySelector('button').onclick=()=>location.reload();
   document.body.append(box);
   box.showModal();
  }else toast(tx('저장하지 못했어요. 저장 공간을 확인해 주세요.','Could not save your journey. Please check your storage.'));
 });
}
function toast(message,level){
 const banner=$('#toast');
 clearTimeout(toastTimer);
 banner.classList.toggle('level-celebration',Boolean(level));
 if(level){
  const index=BUILDINGS.findIndex(b=>b.level===level);
  const mark=index<0?icon('star'):buildingArt(index);
  banner.innerHTML='<span class="unlock-symbol">'+mark+'</span><span><b>Lv. '+level+'</b>'+esc(message)+'</span>';
 }else banner.textContent=message;
 banner.classList.add('visible');
 toastTimer=setTimeout(()=>banner.classList.remove('visible'),level?2250:2600);
}
document.addEventListener('pointerdown',()=>$('#toast.level-celebration')?.classList.remove('visible'),true);
function fit(){const style=getComputedStyle($('#app')),width=(visualViewport?.width||innerWidth)-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight),height=(visualViewport?.height||innerHeight)-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);scale=Math.min(width/450,height/980);document.documentElement.style.setProperty('--game-scale',scale);document.documentElement.style.setProperty('--stage-width',`${450*scale}px`);document.documentElement.style.setProperty('--stage-height',`${980*scale}px`);}
function identity(element){return element?.tagName==='BUTTON'?{...element.dataset}:null;}
function findButton(root,id){return id?[...root.querySelectorAll('button:not(:disabled)')].find(button=>Object.entries(id).every(([key,value])=>button.dataset[key]===value)):null;}
function followMap(viewport){
 const index=eraStops.reduce((best,top,i)=>Math.abs(top-viewport.scrollTop)<Math.abs(eraStops[best]-viewport.scrollTop)?i:best,0);
 if(ui.eraView===index||!viewport.isConnected)return;
 ui.eraView=index;
 $('.era-ribbon').innerHTML=eraRibbon(state,index);
}
function render(){
 endMapDrag();
 if(drag)clearDrag();
 const focus=identity(document.activeElement),wasInModal=Boolean(document.activeElement?.closest('.modal'));
 const oldPanel=$('.modal')?.dataset.panel,modalScroll=oldPanel===ui.panel?$('.modal-body')?.scrollTop||0:0;
 const oldMap=$('.map-viewport'),mapScroll=oldMap?{top:oldMap.scrollTop,left:oldMap.scrollLeft}:null,orderScroll=$('.order-track')?.scrollLeft||0;
 $('#app').innerHTML=ui.screen==='cover'?coverView():ui.screen==='home'?homeView(state,ui):boardView(state,ui);
 if($('.order-track'))$('.order-track').scrollLeft=orderScroll;
 if($('.map-viewport')){
  const viewport=$('.map-viewport');
  if(ui.scrollTo||!mapScroll){viewport.scrollTop=eraStops[ui.eraView];viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2;ui.scrollTo=false;}
  else {viewport.scrollTop=mapScroll.top;viewport.scrollLeft=mapScroll.left;}
  viewport.addEventListener('scroll',()=>followMap(viewport),{passive:true});
 }
 markMatches();
 renderPanel(modalScroll);
 dressStage(ui.screen,ui.panel,oldPanel);
 $('#app').inert=Boolean(ui.panel);
 if(focus){const root=wasInModal?$('.modal'):$('#app');const target=root&&findButton(root,focus);if(target)target.focus({preventScroll:true});else if(wasInModal&&ui.panel)$('.modal-close')?.focus({preventScroll:true});}
}
function renderPanel(scroll=0){
 if(round){round.stop();round=null;}
 if(!ui.panel){$('#modal-root').innerHTML='';return;}
 const {title,body}=panelView(state,ui);
 $('#modal-root').innerHTML=`<div class="modal-backdrop" data-action="backdrop-close"><section class="modal travel-modal panel-${ui.panel}" data-panel="${ui.panel}" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-header">${ui.trail.length?`<button class="panel-back" data-action="panel-back" aria-label="${tx('뒤로','Back')}">${icon('back')}</button>`:''}<h2 id="modal-title">${esc(title)}</h2><button class="modal-close" data-action="close" aria-label="${tx('닫기','Close')}">${icon('close')}</button></header><div class="modal-body">${body}</div></section></div>`;
 $('.modal-body').scrollTop=scroll;
 if(ui.panel==='mini'&&ui.arcadePlaying){
  const id=ui.arcadeId;
  round=mountRound($('.arc-root'),getGame(id),soundEffect,(won,score)=>{
   if(round&&ui.panel==='mini'&&id===ui.arcadeId)dispatch({type:'arcadeFinish',id,won,score});
  });
 }
}
function open(panel,options={}){
 const changed=ui.panel!==panel;
 if(!ui.panel)returnFocus=identity(document.activeElement);
 if(ui.panel&&(changed||options.purchase)){
  ui.trail.push({panel:ui.panel,detail:ui.detail,detailSource:ui.detailSource,collectionChain:ui.collectionChain,
   purchase:ui.purchase,scroll:$('.modal-body')?.scrollTop||0,focus:identity(document.activeElement)});
 }
 if(panel==='shop')ui.purchase=options.purchase||null;
 if(panel==='inventory')ui.retrieval=options.retrieval;
 if(panel==='workshop')ui.crate=options.crate;
 if(panel==='passport')ui.passportEra=options.era??ERAS.indexOf(getEra(state));
 ui.panel=panel;
 render();
 if(changed||options.purchase){
  $('.modal-body').scrollTop=0;
  $('.modal-close')?.focus({preventScroll:true});
 }
 if($('.is-guided'))$('.is-guided').scrollIntoView({block:'center'});
 if(panel==='memory'&&state.travel.memory.flipped.length===2)waitForCards();
}
function waitForCards(){
 clearTimeout(memoryTimer);
 memoryTimer=setTimeout(()=>{
  if(ui.panel==='memory'&&state.travel.memory.flipped.length===2)dispatch({type:'memoryHide'});
 },850);
}
function back(){
 if(!ui.trail.length)return close();
 const {scroll,focus,...previous}=ui.trail.pop();
 Object.assign(ui,previous);
 render();
 $('.modal-body').scrollTop=scroll;
 (findButton($('.modal'),focus)||$('.modal-close')).focus({preventScroll:true});
}
function close(){ui.trail=[];ui.panel=null;ui.purchase=null;render();(findButton($('#app'),returnFocus)||$('.profile-frame'))?.focus({preventScroll:true});returnFocus=null;}
function navigate(screen,era){ui.trail=[];ui.screen=screen;if(window!==parent)parent.postMessage({type:'fall-in-korea-scene',screen},location.origin);ui.panel=null;ui.purchase=null;returnFocus=null;if(era!==undefined)ui.eraView=era;else if(screen==='home')ui.eraView=ERAS.indexOf(getEra(state));ui.scrollTo=true;render();}
function soundEffect(type){if(!ui.sound)return;try{audioContext||=new(window.AudioContext||window.webkitAudioContext)();audioContext.resume();const notes=['fulfill','build','reward'].includes(type)?[523,659,784,1047]:type==='merge'?[587,880]:type==='generate'?[784]:[659];notes.forEach((frequency,index)=>{const oscillator=audioContext.createOscillator(),gain=audioContext.createGain(),at=audioContext.currentTime+index*.09;oscillator.frequency.value=frequency;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.045,at+.008);gain.gain.exponentialRampToValueAtTime(.0001,at+.42);oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start(at);oscillator.stop(at+.44);});}catch{}}
function dispatch(action){
 if(blocked)return false;
 const snapshot=captureAction(action,state);
 const previous=state,result=applyAction(state,action);
 if(!result.ok){
  if(action.type==='generate'&&!ui.panel&&!state.energy&&state.board.includes(null))open('energy');
  toast(resultMessage(result));
  return false;
 }
 state=result.state;
 ui.sale=result.event?.undo?result.event:null;
 if(['undoSell','buyItem','retrieve'].includes(action.type))ui.selected=result.event.index;
 if(action.type==='move')ui.selected=action.to;
 else if(action.type==='generate')ui.selected=action.index??result.event?.index??null;
 else if(['store','sell','fulfill'].includes(action.type))ui.selected=null;
 if(action.type==='arcadeFinish'){
  ui.arcadePlaying=false;
  ui.arcadeResult={...result.event,newBest:action.score>(previous.travel.arcade?.best[action.id]||0)};
 }
 const leveledUp=getLevel(state)>getLevel(previous);
 if(leveledUp){ui.eraView=ERAS.indexOf(getEra(state));ui.scrollTo=true;}
 persist();render();const event=result.event;
 if(event){
  soundEffect(event.type==='arcadeFinish'&&event.won?'reward':event.type);
  if(event.type==='arcadeFinish')$('.arc-start')?.focus({preventScroll:true});
  playAction(snapshot,action,event,previous,state);
  if(event.type==='merge'&&event.newDiscovery)toast(`${tx('새로운 발견','New Discovery')} · ${itemName(event.item)}`);
  else if(event.type==='generate'&&ui.panel)toast(`${itemName(event.item)} · ${tx('보드에 놓았어요','Added to Your Board')}`);
  else if(event.type==='memoryFlip'&&event.completed||event.type==='rollYut'&&event.completed)toast(resultMessage(result));
  else if(event.type==='fulfill')toast(`${tx('주문 완료','Order Complete')} · +${event.coins} · +${event.xp} XP`);
  else if(!['move','swap','merge','generate','memoryStart','memoryHide','memoryFlip','rollYut','arcadeFinish','yutRestart'].includes(event.type))toast(resultMessage(result));
  if(event.type==='memoryFlip'&&state.travel.memory.flipped.length===2)waitForCards();
 }
 if(leveledUp){
  const place=BUILDINGS.find(b=>b.level===getLevel(state));
  toast(place?localized(place)+tx(' 건설 가능',' unlocked'):tx('레벨 업!','Level up!'),getLevel(state));
 }
 return true;
}
function markMatches(){
 document.querySelectorAll('.paired,.is-guided').forEach(cell=>cell.classList.remove('paired','is-guided'));
 if(ui.screen!=='board')return;
 for(const i of matchingCells(state.board,ui.selected))$('[data-cell="'+i+'"]')?.classList.add('paired');
}
function hint(target){
 const step=nextHint(state,target);
 ui.selected=null;
 navigate('board');
 if(step.kind==='workshop')return open('workshop',{crate:step.chain});
 if(step.kind==='storage')return open('inventory',{retrieval:step.index});
 if(step.kind==='energy')return open('energy');
 if(step.kind==='deliver'){
  const button=[...document.querySelectorAll('[data-order]')].find(b=>b.dataset.order===step.orderId);
  button?.scrollIntoView({block:'nearest',inline:'nearest'});
  button?.classList.add('is-guided');
 }
 for(const i of step.cells||[])$('[data-cell="'+i+'"]')?.classList.add('is-guided');
 const tips={
  deliver:tx('체크를 눌러 주문을 전해요','Tap the check to deliver'),
  found:tx('여기에 있어요!','Here it is!'),
  merge:tx('빛나는 두 칸을 합쳐요','Merge the two glowing tiles'),
  generate:tx('빛나는 생성함을 눌러요','Tap the glowing crate'),
  full:tx('아이템을 골라 보관하거나 ⓘ에서 판매해요','Store an item or sell it via ⓘ'),
  choose:tx('번개 표시를 눌러요','Tap a lightning bolt')
 };
 toast(tips[step.kind]);
}
function updateSelection(){markMatches();document.querySelectorAll('[data-cell]').forEach(cell=>{const selected=Number(cell.dataset.cell)===ui.selected;cell.classList.toggle('selected',selected);cell.setAttribute('aria-pressed',String(selected));});if($('#selection-info'))$('#selection-info').innerHTML=selectionView(state,ui);}
function tap(index){const item=state.board[index];if(item?.generator){ui.selected=index;if(!dispatch({type:'generate',index}))updateSelection();return;}if(ui.selected===index){ui.selected=null;updateSelection();return;}const source=state.board[ui.selected];if(source&&!source.generator&&(!item||source.chain===item.chain&&source.level===item.level))dispatch({type:'move',from:ui.selected,to:index});else{ui.selected=item?index:null;updateSelection();}}
function detail(data){
 const item={chain:data.chain,level:Number(data.level)||0,quantity:Number(data.quantity)||1,...(data.generator==='true'?{generator:true}:{})};
 ui.detail=item;
 if(data.action!=='detail-step')ui.detailSource='recipe';
 open('detail');
}

// Leave taps and native touch scrolling intact; only a mouse drag pans the map.
function endMapDrag(){
 if(!mapDrag)return;
 const {viewport,pointerId,moved}=mapDrag;
 mapDrag=null;
 if(moved)ignoreMapClick=true;
 viewport.classList.remove('is-panning');
 if(viewport.hasPointerCapture(pointerId))viewport.releasePointerCapture(pointerId);
}
document.addEventListener('pointerdown',event=>{
 ignoreMapClick=false;
 const viewport=event.target.closest('.map-viewport');
 if(!viewport||event.pointerType!=='mouse'||event.button!==0||mapDrag||ui.panel)return;
 mapDrag={viewport,pointerId:event.pointerId,x:event.clientX,y:event.clientY,top:viewport.scrollTop,left:viewport.scrollLeft,scale:viewport.getBoundingClientRect().width/viewport.clientWidth,moved:false};
});
document.addEventListener('pointermove',event=>{
 if(!mapDrag||event.pointerId!==mapDrag.pointerId)return;
 if(!(event.buttons&1)){endMapDrag();return;}
 const gesture=mapDrag;
 if(!gesture.moved){
  if(Math.hypot(event.clientX-gesture.x,event.clientY-gesture.y)<5)return;
  gesture.moved=true;
  gesture.viewport.setPointerCapture(event.pointerId);
  gesture.viewport.classList.add('is-panning');
 }
 event.preventDefault();
 gesture.viewport.scrollTop=gesture.top-(event.clientY-gesture.y)/gesture.scale;
 gesture.viewport.scrollLeft=gesture.left-(event.clientX-gesture.x)/gesture.scale;
});
document.addEventListener('pointerup',event=>{if(event.pointerId===mapDrag?.pointerId)endMapDrag();});
document.addEventListener('pointercancel',event=>{if(event.pointerId===mapDrag?.pointerId)endMapDrag();});
document.addEventListener('lostpointercapture',event=>{if(event.pointerId===mapDrag?.pointerId)endMapDrag();});
window.addEventListener('blur',endMapDrag);
document.addEventListener('click',event=>{
 if(ignoreMapClick&&event.detail>0){ignoreMapClick=false;event.preventDefault();event.stopImmediatePropagation();}
},true);

document.addEventListener('click',event=>{
 const cell=event.target.closest('[data-cell]');if(cell&&event.detail===0){tap(Number(cell.dataset.cell));return;}
 const button=event.target.closest('[data-action]');if(!button||button.disabled)return;const d=button.dataset,a=d.action;
 if(a==='backdrop-close'&&event.target!==button)return;
 if(a==='backdrop-close'&&round)return round.pause(true);
 if(a==='panel-back')return back();
 if(a==='arcade'){ui.arcadeFilter='all';return open('arcade');}
 if(a==='arc-filter'){
  ui.arcadeFilter=d.group;renderPanel();
  $('.arc-tabs [aria-pressed="true"]')?.focus({preventScroll:true});return;
 }
 if(a==='arc-pick'){
  if(['yut','memory'].includes(d.game))return open(d.game);
  if(!getGame(d.game))return;
  ui.arcadeId=d.game;ui.arcadePlaying=false;ui.arcadeResult=null;
  return open('mini');
 }
 if(a==='arc-start'){
  ui.arcadePlaying=true;ui.arcadeResult=null;renderPanel();return;
 }
 if(a==='arc-pause'||a==='arc-resume')return round?.pause(a==='arc-pause');
 if(a==='hint'||a==='locate')return hint(a==='locate'?ui.detail:null);
 if(a==='undoSell'&&ui.sale)return dispatch({type:'undoSell',undo:ui.sale.undo});
 if(a==='passport-era'){ui.passportEra=Number(d.index);render();return;}
 if(a==='passport'){
  const place=ui.panel==='building'?BUILDINGS.find(b=>b.id===ui.building):null;
  if(place&&ui.trail.at(-1)?.panel==='passport')return back();
  open('passport',{era:place?.era});
  return;
 }
 if(a==='close'||a==='backdrop-close'){close();return;}
 if(a==='start'){
  try{storage?.setItem('festival-welcome','seen');}catch{}
  soundEffect('reward');navigate(beforeTitle);return;
 }
 if(a==='cover'){beforeTitle=ui.screen;navigate('cover');return;}
 if(a==='home'||a==='board'){navigate(a);return;}
 if(a==='language'){setLanguage(language()==='ko'?'en':'ko');render();return;}
 if(a==='sound'){ui.sound=!ui.sound;try{window.portfolioGameStorage.setItem('morning-merge-sound',String(ui.sound));}catch{}render();return;}
 if(a==='visit-era'){navigate('home',Number(d.index));return;}
 if(a==='building'){ui.building=d.building;open('building');return;}
 if(a==='character'){ui.character=Number(d.index);open('characters');return;}
 if(a==='favorite'||a==='collection-tab'){ui.collectionChain=d.chain;open('collection');return;}
 if(a==='detail'||a==='detail-step'){detail(d);return;}
 if(a==='selected-detail'){const item=state.board[ui.selected];if(item){ui.detail={...item};ui.detailSource='board';open('detail');}return;}
 if(a==='source'){const index=state.board.findIndex(item=>item?.generator&&item.chain===d.chain);if(index>=0){ui.selected=index;navigate('board');}else if(ui.trail.at(-1)?.panel==='workshop'){ui.crate=d.chain;back();$('.is-guided')?.scrollIntoView({block:'center'});}else open('workshop',{crate:d.chain});return;}
 if(a==='welcome'&&state.travel.offers.welcome)return open('shop');
 if(a==='welcome'||a==='offer')return open('shop',{purchase:{type:'offer',id:d.offer||'welcome'}});
 if(a==='confirm-pass')return open('shop',{purchase:{type:'pass'}});
 if(a==='confirm-item')return open('shop',{purchase:{type:'item',chain:d.chain,level:Number(d.level)}});
 if(a==='purchase'){
  const p=ui.purchase;if(!p)return;const action=p.type==='offer'?{type:'buyOffer',offerId:p.id}:p.type==='pass'?{type:'buyPass'}:{type:'buyItem',chain:p.chain,level:p.level};
  if(dispatch(action)){
   if(p.type==='item')navigate('board');
   else if(ui.trail.length)back();
   else {ui.purchase=null;render();}
  }
  return;
 }
 if(['collection','inventory','quests','energy','shop','help','settings','characters','workshop','eras','daily','memory','yut','album','pass'].includes(a)){open(a);return;}
 if(a==='craft')dispatch({type:'generate',chain:d.chain});
 else if(a==='generate')dispatch({type:'generate',index:Number(d.index)});
 else if(a==='fulfill')dispatch({type:a,orderId:d.order});
 else if(a==='store'||a==='sell'){if(ui.selected!==null&&dispatch({type:a,index:ui.selected})&&a==='sell')close();}
 else if(a==='retrieve'){ui.retrieval=null;if(dispatch({type:a,inventoryIndex:Number(d.index)}))navigate('board');}
 else if(a==='claimMission')dispatch({type:a,id:d.mission});
 else if(a==='claimQuest')dispatch({type:a,questId:d.quest});
 else if(a==='build')dispatch({type:a,buildingId:d.building});
 else if(a==='claimAlbum')dispatch({type:a,chain:d.chain});
 else if(a==='claimPass')dispatch({type:a,tier:Number(d.tier),premium:d.premium==='true'});
 else if(a==='memoryFlip')dispatch({type:a,index:Number(d.index)});
 else if(['refill','gemRefill','claimDaily','memoryStart','rollYut','yutRestart'].includes(a))dispatch({type:a});
});
document.addEventListener('pointerdown',event=>{const cell=event.target.closest('[data-cell]');if(!cell||event.button!==0||drag||ui.panel)return;drag={index:Number(cell.dataset.cell),x:event.clientX,y:event.clientY,pointerId:event.pointerId,moved:false};cell.setPointerCapture?.(event.pointerId);event.preventDefault();});
document.addEventListener('pointermove',event=>{
 if(!drag||drag.pointerId!==event.pointerId)return;
 if(!drag.moved&&Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>7&&state.board[drag.index]){drag.moved=true;$('#drag-ghost').innerHTML=itemArt(state.board[drag.index]);$('#drag-ghost').classList.add('visible');$(`[data-cell="${drag.index}"]`)?.classList.add('drag-origin');}
 if(drag.moved){const size=Math.max(54,76*scale);$('#drag-ghost').style.width=`${size}px`;$('#drag-ghost').style.height=`${size}px`;$('#drag-ghost').style.transform=`translate(${event.clientX-size/2}px,${event.clientY-size*.6}px)`;document.querySelectorAll('.drop-target').forEach(el=>el.classList.remove('drop-target'));const cell=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-cell]');if(cell&&Number(cell.dataset.cell)!==drag.index)cell.classList.add('drop-target');}
});
function clearDrag(){drag=null;$('#drag-ghost').classList.remove('visible');document.querySelectorAll('.drag-origin,.drop-target').forEach(el=>el.classList.remove('drag-origin','drop-target'));}
document.addEventListener('pointerup',event=>{if(!drag||drag.pointerId!==event.pointerId)return;const cell=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-cell]'),{index,moved}=drag;clearDrag();if(moved){if(document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-action=inventory]')&&!state.board[index]?.generator){dispatch({type:'store',dragged:true,index});return;}if(cell&&Number(cell.dataset.cell)!==index)dispatch({type:'move',dragged:true,from:index,to:Number(cell.dataset.cell)});}else if(cell&&Number(cell.dataset.cell)===index)tap(index);});
document.addEventListener('pointercancel',event=>{if(event.pointerId===drag?.pointerId)clearDrag();});
document.addEventListener('lostpointercapture',event=>{if(event.pointerId===drag?.pointerId)clearDrag();});window.addEventListener('blur',clearDrag);
document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(round)return round.pause(!round.paused);if(ui.panel)back();else if(ui.screen==='cover')navigate(beforeTitle);else if(ui.screen==='board'){ui.selected=null;updateSelection();}}if(ui.panel&&event.key==='Tab'){const buttons=[...document.querySelectorAll('.modal button:not(:disabled)')].filter(b=>!b.closest('[hidden],[inert]')),first=buttons[0],last=buttons.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}}});
function tick(){
 if(blocked||drag||mapDrag||document.hidden)return;
 const next=refreshTravel(refreshEnergy(state)),changed=next.energy!==state.energy||next.travel.day!==state.travel.day||next.travel.pass.week!==state.travel.pass.week;state=next;
 if(changed){persist();if(!round)render();}
 if($('#energy-timer'))$('#energy-timer').textContent=state.energy===100?'MAX':energyTime(state);
 document.querySelectorAll('[data-countdown]').forEach(element=>element.textContent=countdown(element.dataset.countdown));
}
setInterval(tick,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();else{clearDrag();endMapDrag();}});
window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);fit();render();
if(arcadeLaunch)open('arcade');
if(progress.needsSave)persist();
if(progress.recovered)toast(tx('이전 저장 기록으로 복구했어요.','Recovered your previous save.'));
if(progress.temporary)toast(tx('임시 플레이 · 창을 닫으면 진행이 사라져요.','Temporary game. Progress is lost when you close this tab.'));


window.addEventListener('message',event=>{
 if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='fall-in-korea-command')return;
 if(['home','board'].includes(event.data.action))navigate(event.data.action);
 if(!round&&event.data.action==='language'&&['ko','en'].includes(event.data.value)){setLanguage(event.data.value);render();}
});
parent.postMessage({type:'fall-in-korea-ready'},location.origin);
