import test from 'node:test';
import assert from 'node:assert/strict';
import {createProgressStore, SAVE_KEY} from '../src/progress-store.js';
import {createInitialState} from '../src/game.js';

const game = createInitialState(1_700_000_000_000);
const save = coins => JSON.stringify({...game, coins});

function browser(entries = {}) {
  const data = new Map(Object.entries(entries));
  return {getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), data};
}
test('native progress takes priority over stale web storage', async () => {
  const store = await createProgressStore({storage: browser({[SAVE_KEY]: save(1)}), preferences: {get: async () => ({value: save(2)})}});
  assert.equal(store.raw, save(2));
  assert.equal(store.needsSave, false);
});
test('first native launch migrates old progress without deleting it', async () => {
  const legacy = JSON.stringify({...game, version: 3, travel: undefined});
  const storage = browser({'dodam-workshop-save-v3': legacy});
  const writes = [];
  const store = await createProgressStore({storage, preferences: {get: async () => ({value: null}), set: async data => writes.push(data)}});
  assert.equal(store.raw, legacy);
  assert.equal(store.needsSave, true);
  await store.save(save(150));
  assert.equal(storage.getItem('dodam-workshop-save-v3'), legacy);
  assert.deepEqual(writes, [{key: SAVE_KEY, value: save(150)}]);
});
test('native read failure stops startup instead of replacing the save', async () => {
  let writes = 0;
  await assert.rejects(createProgressStore({storage: browser(), preferences: {get: async () => {throw Error('unavailable');}, set: async () => writes++}}));
  assert.equal(writes, 0);
});
test('rapid actions are written in order and flush awaits the latest action', async () => {
  const writes = [];
  let release;
  const first = new Promise(resolve => {release = resolve;});
  const store = await createProgressStore({preferences: {get: async () => ({value: null}), set: async ({value}) => {if(value === save(1)) await first; writes.push(value);}}});
  const one = store.save(save(1));
  const two = store.save(save(2));
  await Promise.resolve();
  assert.deepEqual(writes, []);
  release();
  await store.flush();
  await Promise.all([one, two]);
  assert.deepEqual(writes, [save(1), save(2)]);
});
test('a failed native write is reported and later saves still work', async () => {
  const writes = [];
  const storage = browser({[SAVE_KEY]: save(90)});
  const store = await createProgressStore({storage, preferences: {get: async () => ({value: null}), set: async ({value}) => {if(value === save(1)) throw Error('full'); writes.push(value);}}});
  await assert.rejects(store.save(save(1)), /full/);
  assert.equal(storage.getItem(SAVE_KEY), save(90));
  await store.save(save(2));
  assert.deepEqual(writes, [save(2)]);
  assert.equal(storage.getItem(SAVE_KEY), save(2));
});
test('native saves work when browser storage is blocked', async () => {
  let saved;
  const store = await createProgressStore({storage: {getItem() {throw Error('blocked');}, setItem() {throw Error('blocked');}}, preferences: {get: async () => ({value: null}), set: async ({value}) => {saved = value;}}});
  await store.save(save(90));
  assert.equal(saved, save(90));
  assert.equal(store.temporary, false);
});

test('a damaged save recovers only from the last valid backup, even after the repair write', async () => {
  const storage = browser();
  const store = await createProgressStore({storage});
  await store.save(save(120));
  await store.save(save(255));
  await store.save(save(255)); // no state change: preserve the distinct backup
  for (const damaged of ['{', JSON.stringify({...game, board: []})]) {
    storage.setItem(SAVE_KEY, damaged);
    const restored = await createProgressStore({storage});
    assert.equal(restored.recovered, true);
    assert.equal(restored.needsSave, true);
    assert.equal(restored.raw, save(120));
    await restored.save(restored.raw);
    assert.equal(storage.getItem(SAVE_KEY), save(120));
  }
});

test('never overwrite invalid records, including a damaged record without a backup', async () => {
  const storage = browser({[SAVE_KEY]: ''});
  await assert.rejects(createProgressStore({storage}), {code: 'CORRUPT_SAVE'});
  assert.equal(storage.getItem(SAVE_KEY), '');
  storage.setItem(SAVE_KEY, save(30));
  const store = await createProgressStore({storage});
  await assert.rejects(store.save('{}'), {code: 'CORRUPT_SAVE'});
  assert.equal(storage.getItem(SAVE_KEY), save(30));
});

test('newer app versions and future clock readings cannot trigger automatic rollback', async () => {
  const storage = browser({[SAVE_KEY]: save(1)});
  const store = await createProgressStore({storage});
  await store.save(save(2));
  for (const record of [{...game, version: 12}, {...game, lastEnergyAt: Date.now() + 86_400_000}]) {
    const newer = JSON.stringify(record);
    storage.setItem(SAVE_KEY, newer);
    await assert.rejects(createProgressStore({storage}), {code: 'NEWER_SAVE'});
    assert.equal(storage.getItem(SAVE_KEY), newer);
  }
});

test('stale tabs cannot replace progress from another tab, including an explicit clear', async () => {
  const storage = browser({[SAVE_KEY]: save(1)});
  const tabA = await createProgressStore({storage});
  const tabB = await createProgressStore({storage});
  await tabA.save(save(2));
  await assert.rejects(tabB.save(save(3)), {code: 'SAVE_CONFLICT'});
  assert.equal(storage.getItem(SAVE_KEY), save(2));
  storage.data.clear();
  await assert.rejects(tabA.save(save(4)), {code: 'SAVE_CONFLICT'});
  assert.equal(storage.data.size, 0);
});

test('browser read failure makes the session temporary, even when writes still work', async () => {
  const storage = browser({[SAVE_KEY]: save(99)});
  const store = await createProgressStore({storage: {...storage, getItem() {throw Error('blocked');}}});
  assert.equal(store.temporary, true);
  await store.save(save(100));
  assert.equal(storage.getItem(SAVE_KEY), save(99));
});
