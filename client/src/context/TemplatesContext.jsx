import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';
import { INITIAL_TEMPLATES } from '../data/templates.js';
import { normalizeApiTemplate } from '../utils/format.js';
import { useAuth } from './AuthContext.jsx';

const TemplatesContext = createContext(null);

export function TemplatesProvider({ children }) {
  // Render instantly with the built-in templates, then replace them with the MongoDB catalogue
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES);
  const [source, setSource] = useState('local');
  const { user } = useAuth();
  const userId = user?.id;

  // Runs on first render and again whenever the user logs in or out:
  // the API marks each template with this user's isFavorite / isOwned flags
  useEffect(() => {
    let cancelled = false;
    api.templates
      .listAll({ sort: 'featured' })
      .then((list) => {
        if (cancelled || !list.length) return;
        setTemplates(list.map(normalizeApiTemplate));
        setSource('api');
      })
      .catch((err) => console.info('[PetalWish] Backend not reachable, using built-in templates:', err.message));
    // Cleanup: ignore a slow response if the user changed in the meantime
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const getTemplateById = useCallback(
    (id) => {
      if (!id) return null;
      return (
        templates.find((t) => t.id === id) ||
        templates.find((t) => t.id.startsWith(id)) ||
        templates.find((t) => t.id.includes(id)) ||
        null
      );
    },
    [templates]
  );

  const value = useMemo(() => ({ templates, source, getTemplateById }), [templates, source, getTemplateById]);
  return <TemplatesContext.Provider value={value}>{children}</TemplatesContext.Provider>;
}

export function useTemplates() {
  const context = useContext(TemplatesContext);
  if (!context) throw new Error('useTemplates must be used inside <TemplatesProvider>');
  return context;
}
