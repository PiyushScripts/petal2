import { createContext, useCallback, useContext, useMemo, useState } from 'react';

/*
 * Which shared pop-up is open: the login window or the template preview.
 * Both can be opened from many places (navbar, cards on every page, the editor).
 */
const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const openLogin = useCallback(() => setLoginOpen(true), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const openPreview = useCallback((template) => setPreviewTemplate(template), []);
  const closePreview = useCallback(() => setPreviewTemplate(null), []);

  const value = useMemo(
    () => ({ loginOpen, openLogin, closeLogin, previewTemplate, openPreview, closePreview }),
    [loginOpen, openLogin, closeLogin, previewTemplate, openPreview, closePreview]
  );
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error('useUI must be used inside <UIProvider>');
  return context;
}
