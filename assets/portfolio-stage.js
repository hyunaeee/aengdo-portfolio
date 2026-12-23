/* Home stage: the page scrolls through one step per featured project while the stage stays put.
   The middle object changes, the notes on the right come in line by line, and a click on a window
   swaps its recording for the live page. Below, rows of text appear as they scroll in. */
(() => {
 'use strict';
 const root = document.querySelector('[data-stg]');
 if (!root) return;
 const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pad = (n) => String(n).padStart(2, '0');
 const track = root.querySelector('.stg-track'), object = root.querySelector('.stg-object');
 const layers = [...root.querySelectorAll('[data-stg-layer]')], notes = [...root.querySelectorAll('[data-stg-note]')];
 const buttons = [...root.querySelectorAll('[data-stg-go]')];
 const bar = root.querySelector('.stg-progress i'), counter = root.querySelector('[data-stg-counter]');
 const N = layers.length;
 root.classList.add('is-live');
 let step = -1;

 // The desk scene: the still stays until the 3D model has loaded.
 const viewer = root.querySelector('model-viewer');
 if (viewer) {
  const scene = viewer.parentElement;
  viewer.addEventListener('load', () => scene.parentElement.classList.add('is-ready'));
  // On ordinary (1x) screens the scene is drawn at twice the size and scaled down, which smooths the fine
  // screen lettering and edges that otherwise crawl when the scene turns.
  if (devicePixelRatio < 1.5) scene.classList.add('is-fine');
  // The camera distance is a share of the distance that fits the whole scene in the box. A wide box can come
  // closer; a narrow one has to stay back or the desk is cut off at the sides.
  let r = 72;
  const frame = () => {
   const w = scene.clientWidth, h = scene.clientHeight;
   if (!w || !h) return;
   r = Math.round(Math.max(72, Math.min(104, 72 * 1.45 / (w / h))));
   viewer.setAttribute('min-camera-orbit', `auto 55deg ${r}%`);
   viewer.setAttribute('max-camera-orbit', `auto 86deg ${r}%`);
   const o = viewer.getCameraOrbit ? viewer.getCameraOrbit() : null;
   viewer.cameraOrbit = o ? `${o.theta}rad ${o.phi}rad ${r}%` : `18deg 80deg ${r}%`;
  };
  viewer.addEventListener('load', frame);
  new ResizeObserver(frame).observe(scene);
  // A slow turn all the way round, one lap in about a minute. The angle only advances while the scene is on
  // screen, so it never has to catch up, and it stops for good once the visitor drags the scene.
  // A plain click also reports as an interaction, so those are let through for a moment after a tap.
  let turning = !reduced, tapped = -1e9;
  viewer.addEventListener('camera-change', (e) => { if (e.detail.source === 'user-interaction' && performance.now() - tapped > 600) turning = false; });
  let angle = 18, last = 0;
  const turn = (now) => {
   if (!turning) return;
   if (step === 0 && !document.hidden) {
    if (last) angle += Math.min(now - last, 100) * 0.006;
    viewer.cameraOrbit = `${angle.toFixed(3)}deg 80deg ${r}%`;
    last = now;
   } else last = 0;
   requestAnimationFrame(turn);
  };
  viewer.addEventListener('load', () => requestAnimationFrame(turn), { once: true });
  // Click the laptop and its lid shuts; the display goes dark with it. Click again and both wake up.
  // The model carries a "Lid" clip (open at 0 s, shut at 1 s) that is never played, only moved along from here.
  let shut = false, lid = 0, lidFrame = 0, lidLast = 0, screens = [];
  viewer.addEventListener('load', () => {
   if (!(viewer.availableAnimations || []).includes('Lid')) return;
   viewer.animationName = 'Lid';
   viewer.pause();
   screens = viewer.model.materials.filter((m) => /screen$/.test(m.name));
  });
  const pose = () => {
   const e = lid * lid * (3 - 2 * lid);
   viewer.currentTime = e * 0.999;
   const glow = 1 - Math.min(1, Math.max(0, (e - 0.55) / 0.35));
   screens.forEach((m) => m.setEmissiveFactor([glow, glow, glow]));
  };
  const moveLid = (now) => {
   const to = shut ? 1 : 0;
   lid = reduced ? to : Math.min(1, Math.max(0, lid + (shut ? 1 : -1) * Math.min(now - lidLast, 50) / 950));
   lidLast = now;
   pose();
   lidFrame = lid === to ? 0 : requestAnimationFrame(moveLid);
  };
  const onLaptop = (x, y) => {
   // The viewer measures the point against its own unscaled size, so a scene drawn at double size needs it doubled.
   const box = viewer.getBoundingClientRect(), k = viewer.offsetWidth / box.width;
   const hit = screens.length && viewer.positionAndNormalFromPoint(box.left + (x - box.left) * k, box.top + (y - box.top) * k);
   if (!hit) return false;
   const p = hit.position;
   return p.x > -0.57 && p.x < -0.21 && p.z > -0.03 && p.z < 0.31 && p.y > 0.002 && p.y < 0.25;
  };
  let press = null;
  viewer.addEventListener('pointerdown', (e) => { press = { x: e.clientX, y: e.clientY, t: e.timeStamp }; });
  viewer.addEventListener('pointerup', (e) => {
   const d = press;
   press = null;
   if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6 || e.timeStamp - d.t > 500) return;
   tapped = performance.now();
   if (!onLaptop(e.clientX, e.clientY)) return;
   shut = !shut;
   lidLast = performance.now();
   if (!lidFrame) lidFrame = requestAnimationFrame(moveLid);
  });
  import('./vendor/model-viewer.min.js').then(() => { customElements.get('model-viewer').minimumRenderScale = 1; }).catch(() => {});
 }

 // Measured values: digits are drawn as 7-segment figures and count up once when their note comes in.
 const POLY = { a: '5,2 23,2 20,6 8,6', b: '24,3 26,6 26,21 24,23 21,20 21,7', c: '24,25 26,27 26,42 24,45 21,41 21,28', d: '5,46 23,46 20,42 8,42', e: '4,25 7,28 7,41 4,45 2,42 2,27', f: '4,3 7,7 7,20 4,23 2,21 2,6', g: '5,24 8,22 20,22 23,24 20,26 8,26' };
 const DIGIT = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
 const d = (keys) => [...keys].map(k => 'M' + POLY[k].split(' ').join('L') + 'Z').join('');
 const GHOST = d('abcdefg');
 const esc = (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] || c);
 const lcd = (text) => `<span aria-hidden="true">${[...text].map(ch => /\d/.test(ch) ? `<svg class="stg-seg" viewBox="0 0 28 48"><path d="${GHOST}"/><path class="on" d="${d(DIGIT[ch])}"/></svg>` : esc(ch)).join('')}</span>`;
 root.querySelectorAll('[data-stg-value]').forEach(el => {
  el.dataset.value = el.textContent.trim();
  el.setAttribute('aria-label', el.dataset.value);
  el.innerHTML = lcd(el.dataset.value);
 });
 const countUp = (el) => {
  const target = el.dataset.value, nums = target.match(/\d[\d,.]*/g);
  if (reduced || !nums) return;
  const t0 = performance.now(), dur = 700;
  const tick = (now) => {
   const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
   let k = 0;
   el.innerHTML = lcd(target.replace(/\d[\d,.]*/g, () => {
    const raw = nums[k++], dec = (raw.split('.')[1] || '').length, v = parseFloat(raw.replace(/,/g, '')) * e;
    const s = dec ? v.toFixed(dec) : String(Math.round(v));
    return raw.includes(',') ? Number(s).toLocaleString('en-US') : s.padStart(raw.length, '0');
   }));
   if (p < 1) requestAnimationFrame(tick); else el.innerHTML = lcd(target);
  };
  requestAnimationFrame(tick);
 };

 const closeLive = (layer) => {
  const box = layer.querySelector('.stg-live');
  if (box) { box.remove(); layer.querySelector('.stg-screen').hidden = false; }
 };
 const show = (i) => {
  if (i === step) return;
  const first = step === -1; step = i;
  layers.forEach((el, k) => {
   el.classList.toggle('is-on', k === i);
   el.classList.toggle('is-past', k < i);
   const v = el.querySelector('video');
   if (k !== i) closeLive(el);
   if (!v) return;
   if (k === i) { if (!v.src) v.src = v.dataset.src; if (!reduced) v.play().catch(() => {}); }
   else v.pause();
  });
  notes.forEach((el, k) => el.classList.toggle('is-on', k === i));
  buttons.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  if (i > 0 && !first) notes[i].querySelectorAll('[data-stg-value]').forEach(countUp);
  bar.style.width = (i / (N - 1) * 100) + '%';
  counter.textContent = `${pad(i)} / ${pad(N - 1)}`;
 };

 const wide = () => innerWidth > 900;
 const span = () => track.offsetHeight - innerHeight;
 const onScroll = () => {
  if (!wide()) return;
  const p = Math.max(0, Math.min(1, (scrollY - track.offsetTop) / span()));
  show(Math.min(N - 1, Math.floor(p * N + 0.02)));
 };
 const go = (i, smooth = true) => {
  if (wide()) scrollTo({ top: track.offsetTop + span() * (i + 0.4) / N, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  else show(i);
 };
 addEventListener('scroll', onScroll, { passive: true });
 addEventListener('resize', onScroll);
 buttons.forEach((b, i) => b.addEventListener('click', () => go(i)));
 show(0);
 // A link straight to a project (#med-rag) starts on that step.
 const hashed = location.hash && layers.findIndex(el => el.id === location.hash.slice(1));
 if (hashed > 0) {
  history.scrollRestoration = 'manual';
  // Wait for the browser's initial fragment scroll before choosing the stage step.
  const openProject = () => requestAnimationFrame(() => {
   if (location.hash.slice(1) === layers[hashed].id) go(hashed, false);
  });
  if (document.readyState === 'complete') openProject();
  else addEventListener('load', openProject, { once: true });
 }
 else onScroll();

 // Clicking a window swaps the recording for the live page, laid out at desktop width and scaled to fit.
 object.addEventListener('click', (e) => {
  const screen = e.target.closest('.stg-screen[data-live]');
  if (!screen) return;
  const box = document.createElement('div'), frame = document.createElement('iframe');
  box.className = 'stg-live';
  frame.src = screen.dataset.live; frame.title = screen.getAttribute('aria-label');
  box.append(frame);
  screen.hidden = true; screen.after(box);
  const v = screen.querySelector('video');
  if (v) v.pause();
  const fit = () => { frame.style.transform = `scale(${box.clientWidth / 1280})`; };
  fit(); new ResizeObserver(fit).observe(box);
 });

 // Rows of text below the stage come in as they scroll into view.
 const rows = [...root.querySelectorAll('.stg-lists li')];
 const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const k = rows.indexOf(e.target) % 12;
  setTimeout(() => e.target.classList.add('in'), reduced ? 0 : k * 35);
  io.unobserve(e.target);
 }), { rootMargin: '0px 0px -8% 0px' });
 rows.forEach(r => io.observe(r));
 setTimeout(() => rows.forEach(r => r.classList.add('in')), 5000);   // never leave rows hidden if the observer does not report

 // A picture of the work follows the pointer over its row.
 const peek = root.querySelector('.stg-peek'), img = peek.querySelector('img'), lists = root.querySelector('.stg-lists');
 lists.addEventListener('pointermove', (e) => {
  const li = e.target.closest('li[data-stg-peek]');
  if (!li || e.pointerType === 'touch') { peek.classList.remove('is-on'); return; }
  if (img.getAttribute('src') !== li.dataset.stgPeek) img.src = li.dataset.stgPeek;
  peek.classList.add('is-on');
  peek.style.transform = `translate(${Math.min(innerWidth - 300, e.clientX + 24)}px, ${Math.min(innerHeight - 200, e.clientY + 16)}px)`;
 });
 lists.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
})();
