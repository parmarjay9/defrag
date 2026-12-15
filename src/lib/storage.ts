// Tiny wrapper around localStorage.
// localStorage only stores strings, so we JSON.stringify on save and JSON.parse on load.
// Everything is wrapped in try/catch because storage can be full, disabled
// (some private browsing modes), or contain old data that no longer parses.

const PREFIX = "defrag:v1:"; // bump v1 if the data shape ever changes
const OLD_PREFIX = "bytes:v1:"; // the app was called Bytes before it became defrag

// Runs once at startup (main.tsx), before anything is read. Moves data saved under the old
// name to the new one, so renaming the app never wipes anyone's progress.
export function migrateOldKeys(): void {
  try {
    for (const oldKey of Object.keys(localStorage)) {
      if (!oldKey.startsWith(OLD_PREFIX)) continue;
      const newKey = PREFIX + oldKey.slice(OLD_PREFIX.length);
      const value = localStorage.getItem(oldKey);
      if (value !== null && localStorage.getItem(newKey) === null) localStorage.setItem(newKey, value);
      localStorage.removeItem(oldKey);
    }
  } catch {
    // Storage unavailable: nothing to move
  }
}

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage unavailable: the app still works, it just won't remember.
  }
}

export function remove(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

// Browsers may delete localStorage to free space, and Safari wipes it after 7 days without a
// visit. Asking for "persistent" storage tells the browser this data matters. It can say no;
// an installed home screen app (PWA) is the surest way to keep it.
export function requestPersistentStorage(): void {
  navigator.storage?.persist?.().catch(() => {});
}

export function clearAll(): void {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}
