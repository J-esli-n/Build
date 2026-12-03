export const STORAGE_KEY = 'findlater.entries.v1';

export function loadEntries(storage = globalThis.localStorage) {
  try {
    const saved = storage?.getItem(STORAGE_KEY);
    if (!saved) return [];
    const entries = JSON.parse(saved);
    return Array.isArray(entries) ? entries : [];
  } catch {
    return [];
  }
}

export function saveEntries(entries, storage = globalThis.localStorage) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}
