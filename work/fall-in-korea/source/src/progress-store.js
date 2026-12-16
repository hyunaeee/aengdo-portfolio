import {canHydrateState} from './game.js';

export const SAVE_KEY = 'fall-in-korea-save-v4';
const BACKUP_KEY = SAVE_KEY + '-previous';
const LEGACY_KEYS = ['dodam-workshop-save-v3', 'morning-merge-save-v2', 'morning-merge-save-v1'];

function saveError(code) {
  return Object.assign(new Error(code), {code});
}

function usable(value) {
  if (value == null) return false;
  let data;
  try { data = JSON.parse(value); } catch { return false; }
  const now = Date.now();
  // An older running version or a clock adjustment must never cause a rollback.
  if (data?.version > 4 || data?.lastEnergyAt > now) throw saveError('NEWER_SAVE');
  return canHydrateState(data, now);
}

// Read the native record first. Transport failures must not look like a new game.
export async function createProgressStore({storage, preferences} = {}) {
  const native = preferences ? (await preferences.get({key: SAVE_KEY})).value : null;
  let current = null;
  try { current = storage?.getItem(SAVE_KEY) ?? null; }
  catch { storage = undefined; }

  let raw = native ?? current;
  let recovered = false;
  if (raw == null || !usable(raw)) {
    const previous = native != null && usable(current) ? current : storage?.getItem(BACKUP_KEY);
    if (usable(previous)) {
      raw = previous;
      recovered = true;
    } else if (raw != null || previous != null) {
      // Don't replace a damaged v4 game with an unrelated or much older legacy game.
      throw saveError('CORRUPT_SAVE');
    } else {
      for (const key of LEGACY_KEYS) {
        const legacy = storage?.getItem(key);
        if (legacy == null) continue;
        if (!usable(legacy)) throw saveError('CORRUPT_SAVE');
        raw = legacy;
        break;
      }
    }
  }

  let previousValid = raw;
  function writeBrowser(value) {
    if (!storage) return;
    const active = storage.getItem(SAVE_KEY);
    if (active !== current && active !== value) throw saveError('SAVE_CONFLICT');
    if (active !== value) {
      // Never rotate a damaged record into the only known-good backup.
      if (previousValid && previousValid !== value) {
        try { storage.setItem(BACKUP_KEY, previousValid); } catch { /* Prefer the live save when space is limited. */ }
      }
      storage.setItem(SAVE_KEY, value);
    }
    current = previousValid = value;
  }

  let pending = Promise.resolve();
  return {
    raw,
    recovered,
    temporary: !preferences && !storage,
    needsSave: recovered || (preferences ? native : current) == null,
    save(value) {
      try {
        if (!usable(value)) throw saveError('CORRUPT_SAVE');
        if (!preferences) {
          writeBrowser(value);
          return Promise.resolve();
        }
      } catch (error) { return Promise.reject(error); }
      // Only mirror acknowledged native writes. A failed write must not move
      // the browser copy ahead of the authoritative native game.
      pending = pending.catch(() => {}).then(async () => {
        await preferences.set({key: SAVE_KEY, value});
        try { writeBrowser(value); } catch { /* The native copy is durable. */ }
      });
      return pending;
    },
    flush() { return pending; },
  };
}
