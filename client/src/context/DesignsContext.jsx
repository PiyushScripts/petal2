import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api, apiErrorMessage } from '../api/client.js';
import { STORAGE_KEYS, readLocalList, writeJson } from '../utils/storage.js';
import { formatDesignDate, normalizeApiDesign } from '../utils/format.js';
import { useAuth } from './AuthContext.jsx';
import { useToast } from './ToastContext.jsx';

/*
 * "My Designs": saved to MongoDB when logged in, to this device (localStorage) for guests.
 */
const DesignsContext = createContext(null);

export function DesignsProvider({ children }) {
  const { user, isSignedIn } = useAuth();
  const showToast = useToast();
  const [myDesigns, setMyDesigns] = useState(() => (user ? [] : readLocalList(STORAGE_KEYS.DESIGNS)));
  const designsRef = useRef(myDesigns);
  designsRef.current = myDesigns;

  useEffect(() => {
    if (!isSignedIn) {
      setMyDesigns(readLocalList(STORAGE_KEYS.DESIGNS));
      return;
    }
    let cancelled = false;
    api.designs
      .listAll()
      .then((list) => !cancelled && setMyDesigns(list.map(normalizeApiDesign)))
      .catch((err) => err.status !== 401 && showToast(`Could not load your designs: ${apiErrorMessage(err)}`));
    return () => {
      cancelled = true;
    };
  }, [user?.id, isSignedIn, showToast]);

  const upsert = (design) => {
    const next = [design, ...designsRef.current.filter((d) => d.id !== design.id)];
    designsRef.current = next;
    setMyDesigns(next);
    return next;
  };

  /**
   * Saves the editor's design. `designId` is the id it was opened with (a saved design,
   * a template slug, or null). Returns the id of the saved design.
   */
  const saveDesign = useCallback(
    async ({ designId, templateId, payload }) => {
      const existing = designsRef.current.find((d) => d.id === designId);

      // Guests: keep designs on this device, as before
      if (!isSignedIn) {
        const design = {
          ...payload,
          id: existing ? existing.id : 'design-' + Date.now(),
          updatedAt: formatDesignDate(new Date()),
          category: 'Saved Design'
        };
        writeJson(STORAGE_KEYS.DESIGNS, upsert(design));
        showToast('Design saved on this device. Log in to keep it in your account.');
        return design.id;
      }

      try {
        const response = existing
          ? await api.designs.update(existing.id, payload)
          : await api.designs.create(templateId ? { ...payload, templateId } : payload);
        const saved = normalizeApiDesign(response.data);
        upsert(saved);
        showToast('Design saved to your account.');
        return saved.id;
      } catch (err) {
        if (err.status !== 401) showToast(`Could not save the design: ${apiErrorMessage(err)}`);
        return null;
      }
    },
    [isSignedIn, showToast]
  );

  /** Returns the full design (the dashboard list has no canvas data for account designs). */
  const loadDesign = useCallback(
    async (id) => {
      const design = designsRef.current.find((d) => d.id === id);
      if (design && !design.isPartial) return design;
      if (!isSignedIn) return null;
      try {
        const response = await api.designs.get(id);
        const full = normalizeApiDesign(response.data);
        upsert(full);
        return full;
      } catch (err) {
        showToast(`Could not open the design: ${apiErrorMessage(err)}`);
        return null;
      }
    },
    [isSignedIn, showToast]
  );

  const deleteDesign = useCallback(
    async (id) => {
      if (isSignedIn) {
        try {
          await api.designs.remove(id);
        } catch (err) {
          if (err.status !== 404) {
            showToast(`Could not delete the design: ${apiErrorMessage(err)}`);
            return;
          }
        }
      }
      const next = designsRef.current.filter((d) => d.id !== id);
      designsRef.current = next;
      setMyDesigns(next);
      if (!isSignedIn) writeJson(STORAGE_KEYS.DESIGNS, next);
      showToast('Design deleted');
    },
    [isSignedIn, showToast]
  );

  const value = useMemo(
    () => ({ myDesigns, saveDesign, loadDesign, deleteDesign }),
    [myDesigns, saveDesign, loadDesign, deleteDesign]
  );
  return <DesignsContext.Provider value={value}>{children}</DesignsContext.Provider>;
}

export function useDesigns() {
  const context = useContext(DesignsContext);
  if (!context) throw new Error('useDesigns must be used inside <DesignsProvider>');
  return context;
}
