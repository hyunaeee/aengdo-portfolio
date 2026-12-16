import { getEra, getLevel } from './game.js';
import { ERAS, BUILDINGS } from './travel-content.js';
import { localized, tx } from './i18n.js';
import { buildingArt, icon, uiSprite } from './art-v4.js';

// Each entry is a postcard from a completed stop. Building history is the
// source of truth, so a returning player already has all their stamps.
const postcards = {
  gate: ['대문을 여니 까치가 먼저 인사했어요.', 'A magpie greeted me at the gate.'],
  teahouse: ['찻잔에 기와지붕이 거꾸로 비쳤어요.', 'A tiled roof floated upside down in my tea.'],
  pavilion: ['연잎 사이로 잉어 꼬리가 반짝였어요.', 'A carp flashed between the lotus leaves.'],
  station: ['기차에서 내리자 바다 냄새가 났어요.', 'I stepped off the train into salty air.'],
  cafe: ['벽돌 창가에서 달콤한 커피를 마셨어요.', 'Sweet coffee by a sunlit brick window.'],
  post: ['바다를 닮은 파란 우표를 골랐어요.', 'I chose a stamp as blue as the sea.'],
  cinema: ['첫 장면이 뜨자 옆자리 호랑이가 숨을 죽였어요.', 'Tiger held his breath as the film began.'],
  records: ['돌아가는 음반 위로 노을이 번졌어요.', 'Sunset spilled across a spinning record.'],
  arcade: ['마지막 동전으로 최고 기록을 깼어요!', 'My last coin won me the high score!'],
  tower: ['발아래 서울이 별처럼 반짝였어요.', 'Seoul glittered like stars below my feet.'],
  studio: ['옆방에서 들린 후렴을 하루 종일 흥얼거렸어요.', 'I hummed the chorus from next door all day.'],
  river: ['강바람에 여권이 첫 장으로 넘어갔어요.', 'A river breeze flipped my passport back to page one.'],
};

const pages = ERAS.map((_, index) => BUILDINGS.filter(place => place.era === index));
const hasStamp = (state, place) => state.travel.built.includes(place.id);

function eraTab(state, era, index, current) {
  const places = pages[index];
  const count = places.filter(place => hasStamp(state, place)).length;
  const label = `${localized(era)}, ${count} / ${places.length}`;
  return `<button class="passport-tab" data-action="passport-era" data-index="${index}"
    aria-pressed="${index === current}" aria-label="${label}" title="${label}" style="--ink:${era.color}">
    <span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
    <span class="passport-dots" aria-hidden="true">${places.map(place =>
      `<i class="${hasStamp(state, place) ? 'filled' : ''}"></i>`
    ).join('')}</span>
  </button>`;
}

function stamp(state, place) {
  const earned = hasStamp(state, place);
  const locked = getLevel(state) < place.level;
  const status = earned ? 'earned' : locked ? 'locked' : 'open';
  const action = earned ? 'check' : locked ? 'lock' : 'hammer';
  const note = earned ? tx(...postcards[place.id]) : locked
    ? tx(`Lv. ${place.level}에 열려요`, `Unlocks at Lv. ${place.level}`)
    : `${tx('건설', 'Build')} ${uiSprite('coin')} ${place.cost}`;
  const description = earned ? `${tx('도장 획득', 'Stamped')}. ${note}` : locked
    ? note : tx(`건설 비용 엽전 ${place.cost}개`, `Build for ${place.cost} coins`);
  return `<button class="passport-stop is-${status}" data-action="building" data-building="${place.id}"
    aria-label="${localized(place)}. ${description}">
    <span class="passport-seal">
      ${buildingArt(BUILDINGS.indexOf(place))}
      <span class="passport-mark">${icon(action)}</span>
    </span>
    <span class="passport-copy">
      <strong>${localized(place)}</strong>
      <span>${note}</span>
    </span>
    ${icon('arrow')}
  </button>`;
}

export function passportView(state, ui) {
  const index = Number.isInteger(ui.passportEra) && ERAS[ui.passportEra]
    ? ui.passportEra : ERAS.indexOf(getEra(state));
  const places = pages[index];
  const count = places.filter(place => hasStamp(state, place)).length;
  const total = state.travel.built.length;
  return {
    title: tx('여행 여권', 'Passport'),
    body: `<div class="passport">
      <div class="passport-progress">
        ${icon('globe')}
        <strong>${total} / ${BUILDINGS.length}</strong>
        <span>${total === BUILDINGS.length ? tx('모든 도장을 모았어요!', 'All stamps collected!') : tx('한 곳을 지을 때마다 도장 하나!', 'Build a stop to earn its stamp.')}</span>
      </div>
      <div class="passport-pages" role="group" aria-label="${tx('시대 선택', 'Choose an era')}">
        ${ERAS.map((era, i) => eraTab(state, era, i, index)).join('')}
      </div>
      <div class="passport-sheet" style="--ink:${ERAS[index].color}">
        <h3>${localized(ERAS[index])}<span>${count === places.length ? icon('check') : ''}${count} / ${places.length}</span></h3>
        ${places.map(place => stamp(state, place)).join('')}
      </div>
    </div>`,
  };
}
