// Tiny wrapper around localStorage.
// localStorage only stores strings, so we JSON.stringify on save and JSON.parse on load.
// Everything is wrapped in try/catch because storage can be full, disabled
// (some private browsing modes), or contain old data that no longer parses.

const PREFIX = "bytes:v1:"; // bump v1 if the data shape ever changes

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

export function clearAll(): void {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}
