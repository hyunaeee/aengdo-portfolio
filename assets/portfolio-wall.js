/* Other work: the filters above the wall of pictures, and the large view a tile opens into.
   The open work lives in the address (#id), so a shared link, the back button and a reload all land on it. */
(() => {
 'use strict';
 const wall = document.querySelector('[data-ow]');
 if (!wall) return;
 const en = document.documentElement.lang === 'en';
 const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tiles = [...wall.querySelectorAll('.ow-tile')];
 const dlg = wall.querySelector('.ow-view'), stage = dlg.querySelector('.ow-stage'), info = dlg.querySelector('.ow-info');
 const hint = dlg.querySelector('.ow-hint'), at = dlg.querySelector('.ow-at'), count = wall.querySelector('#project-count');
 const picks = [...wall.querySelectorAll('[data-filter]')];
 const two = n => String(n).padStart(2, '0');
 const shown = () => tiles.filter(t => !t.hidden);
 let cur = -1, pushed = false;

 // ── Filters: the choice stays in the address as ?type=…
 let kind = new URLSearchParams(location.search).get('type');
 function filter(next, keep) {
  kind = picks.some(b => b.dataset.filter === next) ? next : 'all';
  tiles.forEach(t => { t.hidden = !(kind === 'all' || (kind === 'live' ? t.dataset.live === 'true' : t.dataset.category === kind)); });
  count.textContent = shown().length;
  picks.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === kind)));
  if (keep) return;
  const url = new URL(location.href);
  kind === 'all' ? url.searchParams.delete('type') : url.searchParams.set('type', kind);
  history.replaceState(null, '', url);
 }
 picks.forEach(b => b.addEventListener('click', () => filter(b.dataset.filter)));
 filter(kind, true);

 // ── The large view: the picture takes the work's own shape, the text comes from the tile.
 function show(i) {
  const t = tiles[i], d = t.dataset, title = t.querySelector('h2').textContent;
  if (t.hidden) filter('all');
  cur = i;
  dlg.style.setProperty('--r', (d.w / d.h || 1.6).toFixed(4));
  dlg.style.setProperty('--w', d.w || 1600);
  let el;
  if (d.video) {
   el = document.createElement('video');
   el.controls = el.playsInline = el.muted = true;
   el.autoplay = !calm;
   if (d.pic) el.poster = d.pic;
   el.src = d.video;
   el.setAttribute('aria-label', d.alt);
  } else if (d.pic) {
   el = document.createElement('img');
   el.src = d.pic; el.alt = d.alt; el.width = d.w; el.height = d.h;
   if (d.go) {
    const a = document.createElement('a');
    a.href = d.go; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', title + (en ? ' — open the live site' : ' — 라이브 사이트 열기'));
    a.append(el); el = a;
   }
  } else {
   el = document.createElement('div');
   el.className = 'ow-blank';
   const name = document.createElement('strong'), note = document.createElement('span');
   name.textContent = title; note.className = 'stg-mono stg-mute'; note.textContent = d.status;
   el.append(name, note);
  }
  stage.replaceChildren(el);
  hint.hidden = !(d.go && d.pic);
  const head = document.createElement('h2');
  head.id = 'ow-title'; head.textContent = title;
  info.replaceChildren(...t.querySelector('.ow-more').cloneNode(true).children);
  info.firstElementChild.after(head);
  const v = shown();
  at.textContent = two(v.indexOf(t) + 1) + ' / ' + two(v.length);
  if (!dlg.open) { dlg.showModal(); document.body.classList.add('ow-lock'); }
  dlg.scrollTop = 0;
 }
 function hide() {
  const t = tiles[cur];
  cur = -1;
  stage.replaceChildren();
  document.body.classList.remove('ow-lock');
  if (dlg.open) dlg.close();
  if (t) { t.querySelector('.ow-open').focus({ preventScroll: true }); t.scrollIntoView({ block: 'nearest' }); }
 }
 const byHash = () => {
  let h = '';
  try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* not an id */ }
  const el = h && document.getElementById(h);
  return el ? tiles.indexOf(el.closest('.ow-tile')) : -1;
 };
 const sync = () => { const i = byHash(); if (i < 0) { pushed = false; if (cur >= 0) hide(); } else if (i !== cur) show(i); };
 function open(i) { history.pushState(null, '', '#' + tiles[i].id); pushed = true; show(i); }
 function close() {
  if (pushed) { pushed = false; history.back(); }
  else { history.replaceState(null, '', location.pathname + location.search); hide(); }
 }
 function step(n) {
  const v = shown(), next = v[(v.indexOf(tiles[cur]) + n + v.length) % v.length];
  history.replaceState(null, '', '#' + next.id);
  show(tiles.indexOf(next));
 }
 wall.addEventListener('click', ev => {
  if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return;
  const a = ev.target.closest('a.ow-open');
  if (!a) return;
  ev.preventDefault();
  open(tiles.indexOf(a.closest('.ow-tile')));
 });
 addEventListener('popstate', sync);
 dlg.querySelector('.ow-prev').addEventListener('click', () => step(-1));
 dlg.querySelector('.ow-next').addEventListener('click', () => step(1));
 dlg.querySelector('.ow-close').addEventListener('click', close);
 dlg.addEventListener('cancel', ev => { ev.preventDefault(); close(); });
 // If the browser shuts the view on its own (a second Escape), put the address and the page back in step.
 dlg.addEventListener('close', () => { if (cur >= 0) close(); });
 let down = null;
 dlg.addEventListener('pointerdown', ev => { down = ev.target; });
 dlg.addEventListener('click', ev => { const t = ev.target; if (t === down && (t === dlg || t.matches('.ow-keys,.ow-body,.ow-pic'))) close(); });
 dlg.addEventListener('keydown', ev => {
  if (ev.target.tagName === 'VIDEO' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
  if (ev.key === 'ArrowLeft') step(-1);
  if (ev.key === 'ArrowRight') step(1);
 });
 sync();
})();
