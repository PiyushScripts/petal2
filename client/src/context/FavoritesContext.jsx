import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api, apiErrorMessage } from '../api/client.js';
import { STORAGE_KEYS, readLocalList, writeJson } from '../utils/storage.js';
import { useAuth } from './AuthContext.jsx';
import { useToast } from './ToastContext.jsx';

/*
 * Context API example #3 — favorites.
 * The heart count in the Navbar, the heart on every TemplateCard, the preview modal and the
 * Dashboard all share this one list. When it changes, React re-renders only the components
 * that use it (Virtual DOM diffing updates just the hearts that changed in the real page).
 */
const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user, isSignedIn } = useAuth();
  const showToast = useToast();
  const [favorites, setFavorites] = useState(() => (user ? [] : readLocalList(STORAGE_KEYS.FAVORITES)));
  // Always-current copy for the async toggle below
  const favoritesRef = useRef(favorites);
  favoritesRef.current = favorites;

  // Signed in: favorites come from MongoDB. Guest: from this device.
  useEffect(() => {
    if (!isSignedIn) {
      setFavorites(readLocalList(STORAGE_KEYS.FAVORITES));
      return;
    }
    let cancelled = false;
    api.favorites
      .ids()
      .then((res) => !cancelled && setFavorites(res.data.slugs))
      .catch((err) => err.status !== 401 && showToast(`Could not load your favorites: ${apiErrorMessage(err)}`));
    return () => {
      cancelled = true;
    };
  }, [user?.id, isSignedIn, showToast]);

  // Optimistic update, then sync with the account (or localStorage for guests)
  const toggleFavorite = useCallback(
    async (templateId) => {
      if (!templateId) return;
      const wasFavorite = favoritesRef.current.includes(templateId);
      const next = wasFavorite ? favoritesRef.current.filter((id) => id !== templateId) : [...favoritesRef.current, templateId];
      setFavorites(next);
      showToast(wasFavorite ? 'Removed from favorites' : 'Added to favorites');

      if (!isSignedIn) {
        writeJson(STORAGE_KEYS.FAVORITES, next);
        return;
      }
      try {
        if (wasFavorite) await api.favorites.remove(templateId);
        else await api.favorites.add(templateId);
      } catch (err) {
        // Expired session: the auth provider already signed out and told the user
        if (err.status === 401) return;
        // Roll back the optimistic change
        setFavorites((list) => (wasFavorite ? [...list, templateId] : list.filter((id) => id !== templateId)));
        showToast(`Could not update favorites: ${apiErrorMessage(err)}`);
      }
    },
    [isSignedIn, showToast]
  );

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites]);

  const value = useMemo(() => ({ favorites, isFavorite, toggleFavorite }), [favorites, isFavorite, toggleFavorite]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used inside <FavoritesProvider>');
  return context;
}
