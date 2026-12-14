const storageKey = 'atf-warmup-qa-20261214-13-items';
export function restore() {
  try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]'); return Array.isArray(saved) ? saved : []; }
  catch { return []; }
}
export function persist(tasks) {
  try { localStorage.setItem(storageKey, JSON.stringify(tasks)); }
  catch { return false; }
}

