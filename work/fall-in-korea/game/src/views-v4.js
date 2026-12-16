import {requirements,matches} from './guide.js';
import {getDailyMissions,getAlbumProgress,getLevel,getEra,getUnlockedChains,getQuestProgress,getPassProgress,getOrderProgress,canFulfillOrder,ITEM_CHAINS,COLS,QUESTS} from './game.js';
import {ERAS,BUILDINGS,PASS_TIERS} from './travel-content.js';
import {tx,language,localized,itemName,animalName,esc} from './i18n.js';
import {icon,itemArt,characterArt,uiSprite,eventArt,buildingArt} from './art-v4.js';

export function countdown(kind,now=Date.now()){
 const date=new Date(now),end=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate()+1));
 if(kind==='week')end.setUTCDate(end.getUTCDate()+(7-end.getUTCDay()+1)%7);
 const seconds=Math.max(0,Math.floor((end.getTime()-now)/1000)),days=Math.floor(seconds/86400),hours=Math.floor(seconds/3600)%24,minutes=Math.floor(seconds/60)%60;
 return days?tx(`${days}일 ${hours}시간`,`${days}d ${hours}h`):hours?tx(`${hours}시간 ${minutes}분`,`${hours}h ${minutes}m`):`${minutes}:${String(seconds%60).padStart(2,'0')}`;
}
function missionBadge(state) {
 const missions=getDailyMissions(state);
 const ready=missions.filter(m=>m.ready).length+QUESTS.filter(q=>getQuestProgress(state,q).ready).length;
 return ready ? '<b class="orb-count available-reward">'+ready+'</b>' : '';
}
function compact(value){return value<100000?value.toLocaleString():new Intl.NumberFormat(language(),{notation:'compact',maximumFractionDigits:1}).format(value);}
export function coverView(){
 return `<div class="stage-slot"><main class="game-shell festival-intro" aria-label="Fall in Korea">
 <div class="cover-emblem" aria-hidden="true"></div>
 <button class="language-button" data-action="language" aria-label="${tx('Switch to English','한국어로 변경')}">${language()==='ko'?'EN':'한국어'}</button>
 <button class="moon-play" data-action="start">${icon('play')}${tx('여행 시작','Start journey')}</button>
 </main></div>`;
}

function arcadeShortcut(board=false){
 const title=tx('미니게임','Mini Games');
 return `<button class="arc-shortcut ${board?'mini-event':'arc-home'}" data-action="arcade" aria-label="${title}">
  <svg viewBox="0 0 68 54" aria-hidden="true">
   <defs><linearGradient id="pad" x2="0" y2="1"><stop stop-color="#fffce4"/><stop offset=".52" stop-color="#ffdf76"/><stop offset="1" stop-color="#f6a335"/></linearGradient></defs>
   <g stroke="#633a38" stroke-width="2.2" stroke-linejoin="round">
    <path fill="#c87a2c" d="M22 8Q9 8 6 22L2 39C0 53 13 55 21 44L26 38H42L47 44C55 55 68 53 66 39L62 22Q59 8 46 8Z"/>
    <path fill="url(#pad)" d="M22 6Q10 5 6 20L3 34C1 46 12 50 20 40L26 33H42L48 40C56 50 67 46 65 34L62 20Q58 5 46 6Z"/>
    <path fill="#315b85" d="M16 14h6v6h6v6h-6v6h-6v-6h-6v-6h6z"/>
    <circle cx="44" cy="25" r="5" fill="#29bf9b"/><circle cx="54" cy="17" r="5" fill="#f76957"/>
   </g>
   <path stroke="white" stroke-width="3" stroke-linecap="round" d="M14 11Q19 8 28 10M43 23h1M53 15h1"/>
  </svg><small>${title}</small></button>`;
}
export function header(state,board=false){return `<header class="game-top"><button class="travel-wordmark" data-action="cover" aria-label="Fall in Korea"><span class="festival-logo" aria-hidden="true"></span></button>${board?'':arcadeShortcut()}<div class="top-actions"><button class="language-button" data-action="language" aria-label="${tx('Switch to English','한국어로 변경')}">${language()==='ko'?'EN':'한국어'}</button><button class="round-button" data-action="settings" aria-label="${tx('설정','Settings')}">${icon('settings')}</button><button class="round-button shop-orb" data-action="shop" aria-label="${tx('여행 상점','Travel Shop')}">${eventArt(7)}</button></div></header>
 <section class="game-hud" aria-label="${tx('게임 재화','Resources')}"><button class="profile-frame" data-action="characters" aria-label="${tx('마을 친구','Travel Friends')}">${characterArt(0)}<span class="level-star">${icon('star')}<b>${compact(getLevel(state))}</b></span></button><button class="resource energy-resource" data-action="energy" aria-label="${tx('에너지 충전','Recharge Energy')}">${uiSprite('energy')}<strong id="energy-value">${state.energy}</strong><span class="green-plus" aria-hidden="true"></span><small id="energy-timer">${state.energy===100?'MAX':energyTime(state)}</small></button><button class="resource coins-resource" data-action="quests" aria-label="${tx('엽전과 미션','Coins & Missions')}">${uiSprite('coin')}<strong id="coin-value">${compact(state.coins)}</strong>${missionBadge(state)}</button><button class="resource gems-resource" data-action="shop" aria-label="${tx('보석 상점','Gem Shop')}">${uiSprite('gem')}<strong id="gem-value">${compact(state.gems)}</strong><span class="green-plus" aria-hidden="true"></span></button></section>`;}
export function energyTime(state){const seconds=Math.ceil(Math.max(0,60_000-(Date.now()-state.lastEnergyAt))/1000);return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;}
function eventButton(action,art,ribbon,extra='',badge=''){return `<button class="travel-event ${extra}" data-action="${action}" aria-label="${({daily:tx('매일 여행 선물','Daily Gift'),memory:tx('짝꿍 카드','Memory Match'),album:tx('여행 앨범','Travel Album'),yut:tx('윷 산책','Yut Walk'),pass:tx('여행 패스','Journey Pass'),welcome:tx('첫 여행 꾸러미','First Journey Bundle')})[action]}"><span class="travel-event-art">${eventArt(art)}</span><span class="travel-event-ribbon">${ribbon}</span>${badge?`<b class="event-dot">${badge}</b>`:''}</button>`;}
export function eraRibbon(state,index){
 const era=ERAS[index],actualEra=getEra(state);
 return `<span>${index>ERAS.indexOf(actualEra)?icon('lock'):icon('globe')}</span><strong>${localized(era)}</strong><b>Lv.${era.level}${icon('arrow')}</b>`;
}
// Travel in world coordinates, from the stream to the city skyline.
export const mapStops=[[385,1780],[267,1612],[392,1460],[280,1305],[428,1164],[310,1018],
 [425,884],[279,755],[425,627],[272,514],[445,396],[299,283]];
export const eraStops=[1100,625,260,0];
function trail(built){
 return `<svg class="festival-path" aria-hidden="true" viewBox="0 0 720 2080">${mapStops.slice(1).map(([x,y],i)=>{
   const [x0,y0]=mapStops[i],mid=(y0+y)/2;
   const d='M'+x0+' '+y0+' C'+x0+' '+mid+' '+x+' '+mid+' '+x+' '+y;
   return '<g class="'+(built.includes(BUILDINGS[i+1].id)?'visited':'waiting')+'"><path d="'+d+'"/><path d="'+d+'"/></g>';
 }).join('')}</svg>`;
}
export function homeView(state,ui){
 const level=getLevel(state);
 const canClaimAlbum=ITEM_CHAINS.some(chain=>getAlbumProgress(state,chain.id).ready);
 const hasPassReward=PASS_TIERS.some((_,index)=>getPassProgress(state,index,false).ready||getPassProgress(state,index,true).ready);
 return `<div class="stage-slot"><main class="game-shell home-screen" aria-label="${tx('한국 여행 맵','Korea Travel Map')}"><div class="map-viewport" tabindex="0" aria-label="${tx('상하좌우로 끌어서 한국을 여행해 보세요','Drag in any direction to explore Korea')}"><div class="travel-world">${trail(state.travel.built)}${BUILDINGS.map((b,index)=>{
  const built=state.travel.built.includes(b.id),available=level>=b.level;
  return `<button class="map-node ${built?'built':available?'available':'locked'}" data-action="building" data-building="${b.id}" style="left:${mapStops[index][0]}px;top:${mapStops[index][1]}px;--era-color:${ERAS[b.era].color}" aria-label="${localized(b)}, ${built?tx('완성','Built'):available?tx('건설 가능','Ready to Build'):`Lv.${b.level}`}" title="${localized(b)}">${built?buildingArt(index):available?`<span class="building-foundation">${icon('hammer')}</span>`:`<span class="map-mist" aria-hidden="true"></span>${buildingArt(index,'future-stop')}`}<span class="node-label">${built?icon('check'):available?`${uiSprite('coin')}${b.cost}`:`${icon('lock')} ${b.level}`}</span>${built&&b.id===state.travel.built.at(-1)?`<span class="map-friend">${characterArt((index+1)%15)}</span>`:''}</button>`;
 }).join('')}<span class="map-sea-glint"></span><span class="sky-lights" aria-hidden="true"><i></i><i></i><i></i></span></div></div>${header(state)}
 <button class="era-ribbon" data-action="eras" aria-label="${tx('시대별 여행','Travel Through Time')}">${eraRibbon(state,ui.eraView)}</button>
 <div class="event-rail left-rail">${eventButton('daily',2,state.travel.dailyClaimed?icon('check'):`<span data-countdown="day">${countdown('day')}</span>`,'mint',state.travel.dailyClaimed?'':'!')}${eventButton('memory',5,state.travel.memory.rewarded?icon('check'):`${state.travel.memory.matched.length/2} / 4`,'purple')}${eventButton('album',3,`${state.discovered.length} / 84`,'pink',canClaimAlbum?'!':'')}</div>
 <div class="event-rail right-rail">${eventButton('welcome',6,state.travel.offers.welcome?icon('check'):`${uiSprite('gem')}5`,'gold')}${eventButton('yut',4,state.travel.yut.completed?icon('check'):`${state.travel.yut.position} / 12`,'mint')}${eventButton('pass',1,`<span data-countdown="week">${countdown('week')}</span>`,'purple',hasPassReward?'!':'')}</div>
 <nav class="home-nav" aria-label="${tx('메뉴','Menu')}"><button class="nav-orb" data-action="inventory" aria-label="${tx('보관함','Storage')}">${uiSprite('bag')}</button><button class="nav-orb" data-action="passport" aria-label="${tx('여행 여권','Passport')}">${eventArt(0)}<b class="orb-count">${state.travel.built.length}</b></button><button class="nav-orb" data-action="quests" aria-label="${tx('오늘의 미션','Daily Missions')}">${uiSprite('medal')}${missionBadge(state)}</button><button class="play-travel" data-action="board" aria-label="${tx('합성 게임 시작','Play Merge Game')}">${icon('play')}<span>${tx('합성하기','Merge')}</span></button></nav>
 <div class="home-xp" aria-label="${tx('레벨 진행','Level Progress')}"><span style="width:${state.xp%100}%"></span><b>${state.xp%100} / 100</b></div></main></div>`;
}
export function boardView(state,ui){
 return `<div class="stage-slot"><main class="game-shell board-screen era-${getEra(state).id}" aria-label="${tx('합성 게임','Merge Game')}"><div class="scene-background" aria-hidden="true"></div><div class="scene-vignette" aria-hidden="true"></div><span class="sky-sparks" aria-hidden="true"></span>${header(state,true)}
 <div class="board-events">${arcadeShortcut(true)}
 <button class="quick-tool" data-action="workshop" aria-label="${tx('생성함 보기','Material Crates')}">${icon('hammer')}</button>
 <span class="festival-halo" aria-hidden="true"></span>
 <button class="quick-tool hint-button" data-action="hint" aria-label="${tx('다음 수 힌트','Next Move Hint')}">${icon('bulb')}</button>
 <button class="mini-event" data-action="collection" aria-label="${tx('전체 합성 도감','Merge Collection')}">${eventArt(3)}<small>${state.discovered.length}/84</small></button></div>
 <section class="orders-area" aria-label="${tx('손님 주문','Customer Orders')}"><div class="order-track">${state.orders.map((order,index)=>orderCard(state,order,index)).join('')}</div></section>
 <section class="board-area" aria-label="${tx('합성 테이블','Merge Table')}"><div class="board-edge"><div class="merge-board" role="group" aria-label="${tx('7열 9행 머지 보드','7 by 9 Merge Board')}">${state.board.map((item,index)=>cell(item,index,ui.selected)).join('')}</div></div></section>
 <footer class="game-toolbar"><button class="nav-orb" data-action="inventory" aria-label="${tx('보관함','Storage')}">${uiSprite('bag')}${state.inventory.length?`<b class="orb-count">${state.inventory.length}</b>`:''}</button><div class="selection-panel" id="selection-info">${selectionView(state,ui)}</div><button class="nav-orb" data-action="home" aria-label="${tx('여행 맵','Travel Map')}">${uiSprite('map')}</button></footer></main></div>`;}
function orderCard(state,order,index){const ready=canFulfillOrder(state,order),p=getOrderProgress(state,order);return `<article data-order-id="${esc(order.id)}" class="order-card card-${index} ${ready?'ready':''}"><button class="customer-portrait" data-action="character" data-index="${order.avatar}" aria-label="${animalName(order.avatar)}">${characterArt(order.avatar)}</button><div class="order-required">${requirements(order).map(req=>{const have=state.board.filter(item=>matches(item,req)).length;return `<button class="required-item ${have>=req.quantity?'complete':''}" data-action="detail" data-quantity="${req.quantity}" data-chain="${req.chain}" data-level="${req.level}" aria-label="${itemName(req)} ${req.quantity}, ${tx('자세히 보기','Details')}">${itemArt(req)}<span class="requirement-count">${have>=req.quantity?icon('check'):`${Math.min(have,req.quantity)}/${req.quantity}`}</span></button>`;}).join('')}</div><button class="order-submit ${ready?'green-button':''}" data-action="fulfill" data-order="${esc(order.id)}" aria-label="${animalName(order.avatar)} ${tx('주문 전달','Deliver Order')}" ${ready?'':'disabled'}><span class="order-reward">${uiSprite('coin')}<b>+${order.coins}</b></span>${ready?icon('check'):`<span class="order-have">${p.have} / ${p.total}</span>`}</button></article>`;}
function cell(item,index,selected){return `<button class="board-cell ${(Math.floor(index/COLS)+index%COLS)%2?'tile-light':'tile-dark'} ${item?'occupied':'empty'} ${item?.generator?'is-generator':''} ${selected===index?'selected':''}" data-cell="${index}" aria-label="${index+1}, ${item?itemName(item):tx('빈 칸','Empty Cell')}" aria-pressed="${selected===index}" title="${item?itemName(item):''}">${itemArt(item)}${item?.generator?`<span class="generator-bolt">${uiSprite('energy')}</span>`:item&&item.level>=3?`<span class="level-pips">${Array.from({length:item.level-2},()=>'<i></i>').join('')}</span>`:''}</button>`;}
export function selectionView(state,ui){
 const item=state.board[ui.selected];
 if(!item&&ui.sale)return `<span class="selected-item-art">${itemArt(ui.sale.item)}</span><button class="reverse-sale" data-action="undoSell">${icon('undo')}${tx('판매 취소','Undo sale')} ${uiSprite('coin')}${ui.sale.coins}</button>`;
 if(!item)return `<button class="selection-guide" data-action="help" aria-label="${tx('플레이 방법','How to Play')}">${itemArt({chain:'maedeup',level:0})}<b>+</b>${itemArt({chain:'maedeup',level:0})}${icon('arrow')}${itemArt({chain:'maedeup',level:1})}</button><button class="detail-icon" data-action="help" aria-label="${tx('도움말','Help')}">${icon('help')}</button>`;return `<span class="selected-item-art">${itemArt(item)}</span><div class="selected-item-copy"><strong>${item.generator?'':esc(itemName(item))}</strong><span class="selection-level">${item.generator?`${uiSprite('energy')}1`:`Lv.${item.level+1}`}</span></div><button class="detail-icon" data-action="selected-detail" aria-label="${tx('자세히 보기','Details')}">${icon('info')}</button>${item.generator?`<button class="small-action green-button" data-action="generate" data-index="${ui.selected}" aria-label="${tx('재료 생성','Generate Material')}">${uiSprite('energy')}</button>`:`<button class="small-action store-button" data-action="store" aria-label="${tx('선택한 아이템 보관','Store Selected Item')}">${uiSprite('bag')}</button>`}`;}
