import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const workerSource = await readFile(new URL('../public/sw.js', import.meta.url), 'utf8');
const ORIGIN = 'https://morning-merge.test';
const ATLAS_URL = `${ORIGIN}/assets/items-atlas.png`;

function imageResponse(body) {
  const response = new Response(body, { headers: { 'Content-Type': 'image/png' } });
  // Node's constructed Response has type "default"; a same-origin fetch has type "basic".
  Object.defineProperty(response, 'type', { value: 'basic' });
  return response;
}

function workerHarness({ savedImage, fetchImage, cacheUnavailable = false, failCore = false } = {}) {
  const handlers = new Map();
  const entries = new Map(savedImage ? [[ATLAS_URL, savedImage]] : []);
  const lifecycle = {skipped: false, claimed: false, deleted: [], added: []};
  const cache = {
    async match(request) { return entries.get(typeof request === 'string' ? request : request.url)?.clone(); },
    async put(request, response) { entries.set(typeof request === 'string' ? request : request.url, response); },
    async addAll(requests) {
      if (failCore) throw Error('Missing required asset');
      for (const request of requests) {
        const path = new URL(request.url).pathname;
        assert.equal(request.cache, 'reload');
        lifecycle.added.push(path);
        entries.set(path, new Response(path));
      }
    },
    async add(request) {
      if (request.url.endsWith('/missing.woff2')) throw Error('Font unavailable');
      await this.addAll([request]);
    }
  };
  const fetches = [];
  vm.runInNewContext(workerSource, {
    URL,
    Request,
    Response,
    importScripts(url) { assert.equal(url, '/fonts/offline.js'); },
    self: {
      FONT_FILES: ['/fonts/fonts.css', '/fonts/missing.woff2', '/fonts/jua.woff2'],
      location: { origin: ORIGIN },
      async skipWaiting() { lifecycle.skipped = true; },
      clients: {async claim() { lifecycle.claimed = true; }},
      addEventListener(type, handler) { handlers.set(type, handler); },
    },
    caches: {
      async keys() { return ['unrelated', 'morning-merge-v10', 'morning-merge-v11', lifecycle.name]; },
      async delete(name) { lifecycle.deleted.push(name); },
      async open(name) {
        lifecycle.name = name;
        if (cacheUnavailable) throw new Error('Cache storage is blocked');
        return cache;
      },
    },
    fetch(request) {
      fetches.push(request.url);
      return fetchImage(request);
    },
  });
  return {
    entries,
    fetches,
    lifecycle,
    async run(type) {
      let done;
      handlers.get(type)({waitUntil(task) { done = task; }});
      await done;
    },
    async load(path, destination = 'script') {
      let received;
      handlers.get('fetch')({
        request: {url: ORIGIN + path, method: 'GET', mode: destination === 'document' ? 'navigate' : 'same-origin', destination},
        respondWith(task) { received = task; },
      });
      return received;
    },
    requestImage() {
      const background = [];
      let response;
      handlers.get('fetch')({
        request: { url: ATLAS_URL, method: 'GET', mode: 'no-cors', destination: 'image' },
        waitUntil(task) { background.push(task); },
        respondWith(task) { response = task; },
      });
      assert.ok(response, 'The worker should handle the image request');
      return { response, background: () => Promise.all(background) };
    },
  };
}

test('cached sprites respond immediately while a pending network request refreshes in the background', async () => {
  let finishNetwork;
  let networkFinished = false;
  const network = new Promise((resolve) => { finishNetwork = resolve; });
  const harness = workerHarness({
    savedImage: imageResponse('cached atlas'),
    fetchImage: () => network.then((response) => { networkFinished = true; return response; }),
  });
  const event = harness.requestImage();
  const pending = Symbol('waiting for the network');
  try {
    // One event-loop turn is enough for an available cache response; no network is released yet.
    const response = await Promise.race([
      event.response,
      new Promise((resolve) => setImmediate(() => resolve(pending))),
    ]);
    assert.notEqual(response, pending, 'A cached image must not wait for network completion');
    assert.equal(await response.text(), 'cached atlas');
    assert.equal(networkFinished, false);
    assert.deepEqual(harness.fetches, [ATLAS_URL]);
  } finally {
    finishNetwork(imageResponse('updated atlas'));
    await event.background();
  }
  assert.equal(await harness.entries.get(ATLAS_URL).text(), 'updated atlas');
});

test('an image cache miss returns the network response and saves it for subsequent loads', async () => {
  const harness = workerHarness({ fetchImage: async () => imageResponse('new atlas') });
  const event = harness.requestImage();
  const response = await event.response;
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'new atlas');
  await event.background();
  assert.equal(await harness.entries.get(ATLAS_URL).text(), 'new atlas');
});

test('unavailable cache storage does not prevent an image from loading over the network', async () => {
  const harness = workerHarness({
    cacheUnavailable: true,
    fetchImage: async () => imageResponse('online atlas'),
  });
  const event = harness.requestImage();
  const response = await event.response;
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'online atlas');
  await event.background();
  assert.equal(harness.entries.size, 0);
});

test('a failed image refresh keeps the cached sprite available while offline', async () => {
  const harness = workerHarness({
    savedImage: imageResponse('offline atlas'),
    fetchImage: async () => { throw new TypeError('Network unavailable'); },
  });
  const event = harness.requestImage();
  const response = await event.response;
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'offline atlas');
  await event.background();
  assert.equal(await harness.entries.get(ATLAS_URL).text(), 'offline atlas');
});

test('failed upgrades keep the working worker active; optional font failures do not block installation', async () => {
  for (const failure of [{failCore: true}, {cacheUnavailable: true}]) {
    const broken = workerHarness(failure);
    await assert.rejects(broken.run('install'));
    assert.equal(broken.lifecycle.skipped, false);
    assert.deepEqual(broken.lifecycle.deleted, []);
  }
  const game = workerHarness();
  await game.run('install');
  assert.equal(game.lifecycle.skipped, true);
  assert.ok(game.entries.has('/fonts/jua.woff2'));
  assert.equal(game.entries.has('/fonts/missing.woff2'), false);
  await game.run('activate');
  assert.equal(game.lifecycle.claimed, true);
  assert.equal(game.lifecycle.name, 'morning-merge-v12');
  assert.deepEqual(game.lifecycle.deleted, ['morning-merge-v10', 'morning-merge-v11']);
});

test('offline reload supports navigation parameters, gameplay, arcade, summer art, guide and passport', async () => {
  const game = workerHarness({fetchImage: async () => { throw Error('offline'); }});
  await game.run('install');
  const page = await game.load('/index.html?lang=en', 'document');
  assert.equal(await page.text(), '/');
  for (const art of ['summer-cover','summer-logo','summer-village','summer-moon']) {
    const path = '/assets/' + art + '.webp';
    assert.ok(game.lifecycle.added.includes(path), 'Missing offline artwork: '+path);
    assert.equal(await (await game.load(path+'?lang=ko','image')).text(), path);
  }
  const arcade = ['arcade', 'arcade-action', 'arcade-puzzles', 'arcade-mind', 'arcade-extra']
    .flatMap(name => [name + '.js', name + '.css']);
  for (const file of ['app-v4.js', 'progress-store.js', 'game.js', 'guide.js', 'festival.js', 'festival-motion.js', 'festival.css', 'festival-board.css', 'festival-panels.css', 'passport.js', 'upgrade.css', 'passport.css', ...arcade]) {
    assert.ok(game.lifecycle.added.includes('/src/' + file), 'Missing offline module: ' + file);
    const resource = await game.load('/src/' + file + '?rev=4', file.endsWith('.css') ? 'style' : 'script');
    assert.equal(await resource.text(), '/src/' + file);
  }
});

test('game images and font files are not re-downloaded on each launch', async () => {
  const game = workerHarness();
  await game.run('install');
  const map = '/assets/korea-travel-map-wide.png';
  const font = '/fonts/jua.woff2';
  for (let i = 0; i < 2; i++) {
    assert.equal(await (await game.load(map, 'image')).text(), map);
    assert.equal(await (await game.load(font, 'font')).text(), font);
  }
  assert.deepEqual(game.fetches, []);
});

test('transient outages fall back to the installed version without hiding access errors', async () => {
  let status = 200;
  const game = workerHarness({fetchImage: async () => new Response('live', {status})});
  await game.run('install');
  assert.equal(await (await game.load('/src/app-v4.js')).text(), 'live');
  status = 503;
  assert.equal(await (await game.load('/src/app-v4.js')).text(), '/src/app-v4.js');
  status = 403;
  assert.equal((await game.load('/src/app-v4.js')).status, 403);
});
