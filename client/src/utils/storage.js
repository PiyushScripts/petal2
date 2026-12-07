// Guest data (not logged in) stays in localStorage; account data lives in the backend (server/)
export const STORAGE_KEYS = {
  FAVORITES: 'petalwish_favorites_v1',
  DESIGNS: 'petalwish_my_designs_v1',
  RSVPS: 'petalwish_rsvps_v1',
  USER: 'petalwish_user_v1'
};

export function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export function readLocalList(key) {
  const value = readJson(key, []);
  return Array.isArray(value) ? value : [];
}

export function writeJson(key, value) {
  try {
    if (value === null || value === undefined) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable */
  }
}

export function removeKey(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
