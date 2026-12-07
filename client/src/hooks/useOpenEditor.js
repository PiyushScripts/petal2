import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTemplates } from '../context/TemplatesContext.jsx';

/**
 * Custom hook: navigation helpers for opening the editor.
 *  - a catalogue template  -> /editor/template/:templateId
 *  - a saved design         -> /editor/design/:designId
 *  - anything else (blank card, Magic Invite result) -> /editor with the card in router state
 */
export function useOpenEditor() {
  const navigate = useNavigate();
  const { getTemplateById } = useTemplates();

  const openTemplate = useCallback(
    (templateOrId) => {
      const template = typeof templateOrId === 'string' ? getTemplateById(templateOrId) : templateOrId;
      if (!template) return;
      if (template.id && getTemplateById(template.id)?.id === template.id && !template.isCustom) {
        navigate(`/editor/template/${encodeURIComponent(template.id)}`);
      } else {
        navigate('/editor', { state: { template } });
      }
    },
    [navigate, getTemplateById]
  );

  const openDesign = useCallback((id) => navigate(`/editor/design/${encodeURIComponent(id)}`), [navigate]);
  const openBlank = useCallback(() => navigate('/editor'), [navigate]);

  return { openTemplate, openDesign, openBlank };
}
