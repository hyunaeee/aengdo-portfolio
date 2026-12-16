(() => {
  'use strict';

  const language = document.body.dataset.language === 'en' ? 'en' : 'ko';
  const words = {
    ko: {
      loading: '게임을 불러오는 중이에요.',
      loadingButton: '불러오는 중',
      playing: '아이템을 끌어 같은 아이템에 놓아보세요.',
      inGame: '게임으로 돌아가기',
      retry: '다시 불러오기',
      slow: '연결이 조금 느려요. 기다리거나 다시 열기를 눌러주세요.',
      reopened: '저장된 진행을 유지하며 게임을 다시 불러옵니다.',
      village: '마을로 이동했어요. 지도를 끌어 여행해 보세요.',
      board: '합성 화면으로 이동했어요.',
      fullscreen: '전체화면',
      exitFullscreen: '전체화면 닫기',
      unavailable: '게임을 불러오지 못했어요. 다시 열거나 새 탭에서 플레이해 주세요.'
    },
    en: {
      loading: 'Loading your little journey…',
      loadingButton: 'Loading',
      playing: 'Drag an item onto a matching one to merge.',
      inGame: 'Back to the game',
      retry: 'Try again',
      slow: 'This is taking a little longer. Keep waiting or choose Reopen.',
      reopened: 'Reopening the game with your saved progress.',
      village: 'You’re in the village. Drag the map to explore.',
      board: 'The merge board is ready.',
      fullscreen: 'Full screen',
      exitFullscreen: 'Exit full screen',
      unavailable: 'The game couldn’t load. Try Reopen or play in a new tab.'
    }
  }[language];
  const player = document.getElementById('player');
  const surface = document.getElementById('game-surface');
  const cover = document.getElementById('game-cover');
  const preview = surface.querySelector('.game-preview');
  const coverHint = document.getElementById('cover-hint');
  const message = document.getElementById('player-message');
  const live = document.getElementById('player-live');
  const startButtons = [...document.querySelectorAll('[data-start]')];
  const commandButtons = [...document.querySelectorAll('[data-command]')];
  const reopenButton = document.querySelector('[data-reopen]');
  const fullscreenButton = document.querySelector('[data-fullscreen]');
  const fullscreenLabel = document.querySelector('[data-fullscreen-label]');
  const gameURL = new URL('./game/index.html', location.href);
  gameURL.searchParams.set('lang', language);
  const phone = document.getElementById('phone');
  const controls = player.querySelector('.player-controls');
  const background = document.querySelectorAll(
    '.showcase-skip, .showcase-header, .showcase-intro, .project-notes, .scope-note, .showcase-footer'
  );
  let frame = null;
  let state = 'idle';
  let waitingTimer = null;
  let scene = 'board';
  let bridgeReady = false;
  let immersive = false;
  let savedScroll = 0;

  function announce(text) {
    message.textContent = text;
  }

  function focusPlayer() {
    if (!immersive) {
      // Center the device and its controls, leaving the notes below the fold.
      const rect = phone.getBoundingClientRect();
      const bottom = Math.max(rect.bottom, controls.getBoundingClientRect().bottom);
      const margin = Math.max(8, (innerHeight - (bottom - rect.top)) / 2);
      window.scrollTo({
        top: scrollY + rect.top - margin,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    }
    if (state === 'running') frame?.focus({preventScroll: true});
  }

  function post(action, value) {
    if (!frame?.contentWindow || !bridgeReady) return false;
    const payload = {type: 'fall-in-korea-command', action};
    if (value !== undefined) payload.value = value;
    frame.contentWindow.postMessage(payload, location.origin);
    return true;
  }

  function setCoverButton(label, disabled) {
    const button = cover.querySelector('[data-start]');
    button.querySelector('span').textContent = label;
    button.disabled = disabled;
  }

  function beginLoading(isReopen = false) {
    clearTimeout(waitingTimer);
    state = 'loading';
    bridgeReady = false;
    player.classList.remove('is-running', 'is-waiting');
    player.classList.add('is-loading');
    cover.hidden = false;
    preview.hidden = false;
    live.hidden = true;
    setCoverButton(words.loadingButton, true);
    coverHint.textContent = words.loading;
    announce(isReopen ? words.reopened : words.loading);
    for (const button of commandButtons) button.disabled = true;
    reopenButton.disabled = true;
    fullscreenButton.disabled = !immersive;
    waitingTimer = setTimeout(() => {
      if (state === 'loading') showRetry(words.slow);
    }, 20000);
  }

  function showRetry(text) {
    clearTimeout(waitingTimer);
    state = 'waiting';
    player.classList.remove('is-loading');
    player.classList.add('is-waiting');
    setCoverButton(words.retry, false);
    reopenButton.disabled = false;
    coverHint.textContent = text;
    announce(text);
  }

  function showGame() {
    if (!frame) return;
    clearTimeout(waitingTimer);
    state = 'running';
    player.classList.remove('is-loading', 'is-waiting');
    player.classList.add('is-running');
    frame.hidden = false;
    cover.hidden = true;
    preview.hidden = true;
    live.hidden = false;
    for (const button of commandButtons) button.disabled = !bridgeReady;
    reopenButton.disabled = false;
    fullscreenButton.disabled = false;
    for (const button of startButtons) {
      if (!cover.contains(button)) button.firstChild.textContent = words.inGame;
    }
    announce(scene === 'home' ? words.village : words.playing);
    syncScene(scene);
    // Key events inside an iframe do not bubble up to the host document.
    frame.contentDocument?.addEventListener('keydown', handleEscape, true);
  }

  function launch() {
    if (state === 'running') return focusPlayer();
    if (state === 'loading') return focusPlayer();
    loadFrame();
  }

  function loadFrame() {
    if (state === 'loading') return;
    if (frame && state === 'running') {
      const visibleLanguage = frame.contentDocument?.documentElement.lang;
      if (visibleLanguage === 'ko' || visibleLanguage === 'en') gameURL.searchParams.set('lang', visibleLanguage);
      scene = frame.contentDocument?.querySelector('.home-screen') ? 'home' : 'board';
    }
    beginLoading(Boolean(frame));
    // Give each attempt its own event source. Stale replies cannot finish a retry.
    frame?.remove();
    const next = document.createElement('iframe');
    frame = next;
    next.id = 'game-frame';
    next.className = 'game-frame';
    next.title = player.dataset.frameTitle;
    next.setAttribute('referrerpolicy', 'same-origin');
    next.addEventListener('load', () => {
      if (frame !== next || bridgeReady) return;
      if (!next.contentDocument?.getElementById('app')) showRetry(words.unavailable);
    });
    next.addEventListener('error', () => {
      if (frame === next && !bridgeReady) showRetry(words.unavailable);
    });
    next.src = gameURL.href;
    surface.insertBefore(next, cover);
    focusPlayer();
  }

  function syncScene(name) {
    if (!['home','board','cover'].includes(name)) return;
    if (name !== 'cover') scene = name;
    for (const button of commandButtons) button.setAttribute('aria-pressed', String(name === button.dataset.command));
  }
  window.addEventListener('message', event => {
    if (!frame || event.source !== frame.contentWindow || event.origin !== location.origin) return;
    if (event.data?.type === 'fall-in-korea-scene' && bridgeReady) {
      syncScene(event.data.screen);
      announce(event.data.screen === 'home' ? words.village : event.data.screen === 'board' ? words.playing : '');
      return;
    }
    if (event.data?.type === 'fall-in-korea-load-error') {
      bridgeReady = false;
      showGame();
      announce(language === 'ko' ? '저장 기록을 확인해 주세요.' : 'Please check your saved game.');
      return;
    }
    if (!event.data || typeof event.data !== 'object' || event.data.type !== 'fall-in-korea-ready') return;
    bridgeReady = true;
    post(scene);
    showGame();
  });

  for (const button of startButtons) button.addEventListener('click', launch);
  for (const button of commandButtons) {
    button.addEventListener('click', () => {
      const action = button.dataset.command;
      if (action !== 'home' && action !== 'board') return;
      if (post(action)) {
        syncScene(action);
        announce(action === 'home' ? words.village : words.board);
        focusPlayer();
      }
    });
  }
  reopenButton.addEventListener('click', loadFrame);

  function setImmersive(active) {
    if (active === immersive) return;
    immersive = active;
    if (active) {
      savedScroll = scrollY;
      document.body.style.setProperty('--showcase-offset', `-${savedScroll}px`);
    }
    document.documentElement.classList.toggle('game-expanded', active);
    player.classList.toggle('is-immersive', active);
    for (const element of background) element.inert = active;
    fullscreenButton.disabled = !active && state !== 'running';
    fullscreenLabel.textContent = active ? words.exitFullscreen : words.fullscreen;
    fullscreenButton.setAttribute('aria-label', fullscreenLabel.textContent);
    fullscreenButton.setAttribute('aria-pressed', String(active));
    if (!active) {
      document.body.style.removeProperty('--showcase-offset');
      window.scrollTo({top: savedScroll, behavior: 'instant'});
    }
    fullscreenButton.focus({preventScroll:true});
  }

  function nativePlayer() {
    return (document.fullscreenElement || document.webkitFullscreenElement) === player;
  }
  async function toggleFullscreen() {
    if (immersive) {
      if (nativePlayer()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        try { await exit?.call(document); } catch { /* Still restore the page. */ }
      }
      setImmersive(false);
      return;
    }
    // Start with a viewport overlay. It remains usable on iPhone and in web
    // views that expose a fullscreen method but reject or ignore the request.
    setImmersive(true);
    // Portrait phones already fill the viewport. Keep the iPhone safe areas
    // and avoid switching into a separate native video presentation.
    if (matchMedia('(max-width: 600px) and (orientation: portrait)').matches) return;
    const request = player.requestFullscreen || player.webkitRequestFullscreen;
    try { await request?.call(player); } catch { /* Keep the viewport overlay. */ }
  }
  function handleEscape(event) {
    if (event.key !== 'Escape' || !immersive) return;
    event.preventDefault();
    event.stopPropagation();
    toggleFullscreen();
  }
  fullscreenButton.addEventListener('click', toggleFullscreen);
  document.addEventListener('keydown', handleEscape);
  const syncFullscreen = () => setImmersive(nativePlayer());
  document.addEventListener('fullscreenchange', syncFullscreen);
  document.addEventListener('webkitfullscreenchange', syncFullscreen);
  window.addEventListener('pagehide', () => setImmersive(false));
})();
