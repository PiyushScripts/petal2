import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api, clearToken, getToken, setToken } from '../api/client.js';
import { STORAGE_KEYS, readJson, readLocalList, removeKey, writeJson } from '../utils/storage.js';
import { useToast } from './ToastContext.jsx';

/*
 * Context API example #2 — the logged-in user.
 * Navbar, Dashboard, Editor, Favorites… all need to know who is logged in. Instead of passing
 * `user` down through every component as a prop, AuthProvider puts it in a context and each
 * component reads it with useAuth() (a small wrapper around useContext(AuthContext)).
 */
const AuthContext = createContext(null);

// Password of the seeded demo accounts behind the "Continue as demo user" buttons
export const DEMO_PASSWORD = 'petalwish2026';

function toProfile(user) {
  return user ? { id: user.id, name: user.name, email: user.email, role: user.role, plan: user.plan, joined: user.createdAt } : null;
}

// A cached profile only counts as signed in when there is also a backend token
function readCachedUser() {
  if (!getToken()) {
    removeKey(STORAGE_KEYS.USER);
    return null;
  }
  return readJson(STORAGE_KEYS.USER, null);
}

// Moves favorites and designs saved on this device (as a guest) into the account
async function migrateGuestData() {
  const localFavorites = readLocalList(STORAGE_KEYS.FAVORITES);
  const localDesigns = readLocalList(STORAGE_KEYS.DESIGNS);

  if (localFavorites.length) {
    await api.favorites.sync(localFavorites);
    removeKey(STORAGE_KEYS.FAVORITES);
  }

  const failed = [];
  let moved = 0;
  for (const design of localDesigns) {
    try {
      await api.designs.create({
        title: (design.title || 'My Custom Design').slice(0, 120),
        bg: design.bg || { type: 'solid', value: '#FFFFFF' },
        elements: design.elements || [],
        ...(design.surfaces ? { surfaces: design.surfaces } : {})
      });
      moved += 1;
    } catch (err) {
      console.warn('[PetalWish] Could not move a local design to the account:', err);
      failed.push(design);
    }
  }
  if (failed.length) writeJson(STORAGE_KEYS.DESIGNS, failed);
  else removeKey(STORAGE_KEYS.DESIGNS);
  return moved;
}

export function AuthProvider({ children }) {
  // useState with a function: the cached user is read from localStorage only once, on first render
  const [user, setUser] = useState(readCachedUser);
  const userRef = useRef(user);
  userRef.current = user;
  const showToast = useToast();

  const saveUser = useCallback((profile) => {
    setUser(profile);
    writeJson(STORAGE_KEYS.USER, profile);
  }, []);

  const logout = useCallback(
    ({ silent = false } = {}) => {
      clearToken();
      saveUser(null);
      if (!silent) showToast('Logged out successfully.');
    },
    [saveUser, showToast]
  );

  const completeSignIn = useCallback(
    async (authData, { isNewAccount = false } = {}) => {
      setToken(authData.token);
      showToast(isNewAccount ? `Welcome to PetalWish, ${authData.user.name}!` : `Welcome back, ${authData.user.name}!`);
      // Move guest data first, so the account data loaded afterwards already includes it
      try {
        const moved = await migrateGuestData();
        if (moved) showToast(`${moved} design${moved === 1 ? '' : 's'} from this device moved to your account.`);
      } catch (err) {
        console.warn('[PetalWish] Guest data migration failed:', err);
      }
      // Setting the user makes the Templates/Favorites/Designs providers reload (their useEffects)
      saveUser(toProfile(authData.user));
    },
    [saveUser, showToast]
  );

  const login = useCallback(
    async (email, password) => {
      const response = await api.auth.login({ email, password });
      await completeSignIn(response.data);
    },
    [completeSignIn]
  );

  const register = useCallback(
    async (name, email, password) => {
      const response = await api.auth.register({ name, email, password });
      await completeSignIn(response.data, { isNewAccount: true });
    },
    [completeSignIn]
  );

  // useEffect with [] runs once after the first render: confirm the saved token is still valid
  useEffect(() => {
    if (!getToken()) return;
    api.auth
      .me()
      .then((response) => saveUser(toProfile(response.data)))
      .catch((err) => {
        // 401 is handled by the petalwish:unauthorized listener below
        if (err.status !== 401) console.info('[PetalWish] Could not restore the session:', err.message);
      });
  }, [saveUser]);

  // Token expired or revoked (e.g. password changed elsewhere): api client fires this event
  useEffect(() => {
    const onUnauthorized = () => {
      if (!userRef.current) return;
      saveUser(null);
      showToast('Your session has expired. Please log in again.');
    };
    window.addEventListener('petalwish:unauthorized', onUnauthorized);
    // Cleanup: remove the listener when the provider unmounts
    return () => window.removeEventListener('petalwish:unauthorized', onUnauthorized);
  }, [saveUser, showToast]);

  // useMemo: a new object only when something changed, so consumers do not re-render needlessly
  const value = useMemo(
    () => ({ user, isSignedIn: Boolean(user && getToken()), login, register, logout }),
    [user, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
