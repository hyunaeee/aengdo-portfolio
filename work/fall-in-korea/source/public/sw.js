const CACHE_PREFIX = 'morning-merge-';
// Bump for each release that changes the offline snapshot, including artwork.
const CACHE_NAME = `${CACHE_PREFIX}v12`;
importScripts('/fonts/offline.js');
const APP_SHELL = [
  "/",
  "/src/app-v4.js",
  "/src/progress-store.js",
  "/src/festival.js",
  "/src/festival-motion.js",
  "/src/festival.css",
  "/src/festival-board.css",
  "/src/festival-panels.css",
  "/src/arcade.js",
  "/src/arcade.css",
  "/src/arcade-action.js",
  "/src/arcade-action.css",
  "/src/arcade-puzzles.js",
  "/src/arcade-puzzles.css",
  "/src/arcade-mind.js",
  "/src/arcade-mind.css",
  "/src/arcade-extra.js",
  "/src/arcade-extra.css",
  "/src/guide.js",
  "/src/passport.js",
  "/src/passport.css",
  "/src/upgrade.css",
  "/src/game.js",
  "/src/content.js",
  "/src/travel-content.js",
  "/src/i18n.js",
  "/src/art-v4.js",
  "/src/views-v4.js",
  "/src/panels-v4.js",
  "/src/sprite-data.js",
  "/src/travel-sprite-data.js",
  "/src/game-v4.css",
  "/src/game-v3.css",
  "/src/home-v4.css",
  "/assets/summer-cover.webp",
  "/assets/summer-logo.webp",
  "/assets/summer-village.webp",
  "/assets/summer-moon.webp",
  "/assets/hanok-scene.png",
  "/assets/korean-items-a.png",
  "/assets/korean-items-b.png",
  "/assets/korean-characters.png",
  "/assets/ui-atlas.png",
  "/assets/korea-travel-map.png",
  "/assets/korea-travel-map-wide.png",
  "/assets/korea-map-mist.png",
  "/assets/korea-buildings.png",
  "/assets/modern-items.png",
  "/assets/travel-events.png",
  "/manifest.webmanifest",
  "/app-icon.png",
  "/fonts/offline.js",
  "/fonts/fonts.css"
];
const FONTS = self.FONT_FILES.filter(path => path.endsWith('.woff2'));
const STATIC_FILES = new Set([...APP_SHELL, ...FONTS]);

async function openCache() {
  try {
    return await caches.open(CACHE_NAME);
  } catch {
    // Storage restrictions should only disable offline support, never online play.
    return null;
  }
}

async function installSnapshot() {
  // Fail the upgrade if any of the game code/art is missing. The previous
  // worker and its complete offline copy stay active until a successful retry.
  const cache = await caches.open(CACHE_NAME);
  const fresh = path => new Request(new URL(path, self.location.origin), {cache: 'reload'});
  await cache.addAll(APP_SHELL.map(fresh));
  // A missing glyph subset should not discard a playable game. Limit concurrent
  // requests on mobile and fill any gaps on demand while the player is online.
  for (let i = 0; i < FONTS.length; i += 12) {
    await Promise.allSettled(FONTS.slice(i, i + 12).map(path => cache.add(fresh(path))));
  }
  await self.skipWaiting();
}

self.addEventListener('install', (event) => {
  event.waitUntil(installSnapshot());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .catch(() => [])
    .then((names) => Promise.all(names
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map((name) => caches.delete(name).catch(() => false))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const isNavigation = request.mode === 'navigate';
  const isStatic = STATIC_FILES.has(url.pathname) || request.destination === 'image';
  if (!isNavigation && !isStatic) return;

  // Extra images outside the installed snapshot can change independently.
  if (request.destination === 'image' && !STATIC_FILES.has(url.pathname)) {
    const cachePromise = openCache();
    const networkPromise = fetch(request).then(async (response) => {
      if (response.ok && response.type === 'basic') {
        try { await (await cachePromise)?.put(request, response.clone()); } catch {}
      }
      return response;
    });
    event.waitUntil(networkPromise.catch(() => undefined));
    event.respondWith((async () => {
      try {
        const saved = await (await cachePromise)?.match(request);
        if (saved) return saved;
      } catch {}
      try { return await networkPromise; }
      catch { return new Response('', { status: 503 }); }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await openCache();
    const key = isNavigation ? '/' : url.pathname;
    const heavy = !isNavigation && (key.startsWith('/assets/') || key.startsWith('/fonts/') || key === '/app-icon.png');
    // The versioned installer refreshes large assets. Avoid re-downloading
    // every sprite sheet and Korean font subset on every launch.
    if (heavy) {
      try {
        const hit = await cache?.match(key);
        if (hit) return hit;
      } catch {}
    }
    let response;
    try {
      response = await fetch(request);
      if (response.ok) {
        // Keep the installed HTML/script snapshot intact across incomplete
        // online updates. Only repair a missing image or font on demand.
        if (heavy && response.type === 'basic' && !response.redirected && response.status === 200) {
          try { await cache?.put(key, response.clone()); } catch {}
        }
        return response;
      }
      if (response.status < 500) return response;
    } catch {}
    try {
      const saved = await cache?.match(key);
      if (saved) return saved;
    } catch {}
    return response || new Response('오프라인 상태입니다. 연결 후 다시 시도해 주세요.\nOffline. Reconnect and try again.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  })());
});
