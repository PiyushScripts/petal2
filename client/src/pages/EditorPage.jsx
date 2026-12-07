import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import EditorCanvas from '../components/editor/EditorCanvas.jsx';
import EditorSubpanel from '../components/editor/EditorSubpanel.jsx';
import PropertiesPanel from '../components/editor/PropertiesPanel.jsx';
import ShareModal from '../components/modals/ShareModal.jsx';
import { ArrowLeftIcon, ChevronDownIcon, DownloadIcon, SaveIcon, ShareIcon } from '../components/common/Icons.jsx';
import { useDesigns } from '../context/DesignsContext.jsx';
import { useTemplates } from '../context/TemplatesContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { SURFACES, useCardEditor } from '../hooks/useCardEditor.js';
import { exportCardToPng } from '../utils/exportPng.js';
import { deepCopy } from '../utils/format.js';

const BLANK_CARD = { id: null, title: 'Untitled Card', category: 'Custom Card', tags: ['blank', 'custom'], bg: { type: 'solid', value: '#FFFFFF' }, elements: [] };

const NAV_TABS = [
  { key: 'templates', label: 'Templates', icon: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></> },
  { key: 'elements', label: 'Elements', icon: <><circle cx="12" cy="12" r="10"></circle><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></> },
  { key: 'text', label: 'Text', icon: <><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></> },
  { key: 'uploads', label: 'Uploads', icon: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></> },
  { key: 'background', label: 'Background', icon: <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path> },
  { key: 'layers', label: 'Layers', icon: <><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></> }
];

/*
 * The card editor. Routes (React Router):
 *   /editor/template/:id  -> start from a catalogue template
 *   /editor/design/:id    -> reopen a saved design
 *   /editor               -> blank card, or a card passed in router state (Magic Invite)
 */
export default function EditorPage() {
  const { source, id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { getTemplateById } = useTemplates();
  const { saveDesign, loadDesign } = useDesigns();
  const { openPreview } = useUI();
  const showToast = useToast();
  const editor = useCardEditor();

  const [designId, setDesignId] = useState(null); // saved design id, or template slug before the first save
  const [sourceTemplate, setSourceTemplate] = useState(null);
  const [tab, setTab] = useState('templates');
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [turnCount, setTurnCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const menuRef = useRef(null);
  const skipLoadRef = useRef(null);

  // useEffect: load the card whenever the URL changes
  useEffect(() => {
    // After the first save we change the URL to /editor/design/:id, but the card is already open
    if (skipLoadRef.current === `${source}/${id}`) {
      skipLoadRef.current = null;
      return;
    }

    let cancelled = false;
    const open = (card, savedId, template) => {
      if (cancelled) return;
      editor.load(card);
      setDesignId(savedId);
      setSourceTemplate(template);
      setTab('templates');
      setMenuOpen(false);
      setTurnCount(0);
    };

    if (source === 'design') {
      loadDesign(id).then((design) => {
        if (cancelled) return;
        if (!design) {
          showToast('That design could not be found.');
          navigate('/dashboard', { replace: true });
          return;
        }
        open(design, design.id, design.templateId ? getTemplateById(design.templateId) : null);
      });
    } else if (source === 'template') {
      const template = getTemplateById(id);
      if (!template) {
        showToast('That template could not be found.');
        navigate('/explore', { replace: true });
        return;
      }
      open(template, template.id, template);
    } else if (source) {
      navigate('/editor', { replace: true });
    } else {
      const passed = location.state?.template;
      open(passed ? deepCopy(passed) : BLANK_CARD, null, null);
    }

    return () => {
      cancelled = true;
    };
    // Only the URL decides which card is open (not template/design list updates)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, id, location.key]);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    const templateId = sourceTemplate && designId === sourceTemplate.id ? sourceTemplate.id : undefined;
    const savedId = await saveDesign({ designId, templateId, payload: editor.buildPayload() });
    setSaving(false);
    if (!savedId) return;
    setDesignId(savedId);
    if (source !== 'design' || id !== savedId) {
      skipLoadRef.current = `design/${savedId}`;
      navigate(`/editor/design/${encodeURIComponent(savedId)}`, { replace: true });
    }
  };

  const handlePreview = () => {
    const { doc } = editor;
    openPreview({
      ...(sourceTemplate || {}),
      id: designId || `preview-${Date.now()}`,
      title: doc.title || 'My Custom Design',
      category: sourceTemplate?.category || 'Custom Card',
      tags: sourceTemplate?.tags || ['custom', 'card'],
      bg: deepCopy(doc.bg),
      elements: deepCopy(doc.elements),
      isEditorPreview: true
    });
  };

  const handleSurface = (key) => {
    if (editor.switchSurface(key)) setTurnCount((n) => n + 1);
  };

  // Keyboard shortcuts. A ref keeps the listener reading the latest handlers.
  const shortcuts = useRef();
  shortcuts.current = { editor, handleSave };
  useEffect(() => {
    const onKeyDown = (e) => {
      const { editor: ed, handleSave: save } = shortcuts.current;
      const ctrl = e.ctrlKey || e.metaKey;
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName);
      if (ctrl && e.key.toLowerCase() === 'z' && !typing) {
        e.preventDefault();
        ed.undo();
      } else if (ctrl && e.key.toLowerCase() === 'y' && !typing) {
        e.preventDefault();
        ed.redo();
      } else if (ctrl && e.key.toLowerCase() === 's') {
        e.preventDefault();
        save();
      } else if (e.key === 'Delete' && ed.selectedId && !typing) {
        ed.deleteElement(ed.selectedId);
        showToast('Element deleted');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown); // cleanup when leaving the editor
  }, [showToast]);

  // Close the Next menu on any click outside it
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onClick = (e) => !menuRef.current?.contains(e.target) && setMenuOpen(false);
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [menuOpen]);

  const runMenuAction = (action) => {
    setMenuOpen(false);
    action();
  };

  const surfaceLabel = SURFACES.find((s) => s.key === editor.surface)?.label;

  return (
    <div className="app-view full-editor active" id="view-editor">
      <div className="editor-topbar">
        <div className="editor-brand">
          <button className="btn-icon" title="Exit Editor" onClick={() => navigate('/')}>
            <ArrowLeftIcon size={20} />
          </button>
          <span className="brand-name brand-name-gradient editor-brand-wordmark">PetalWish</span>
          <span className="badge-editor">Editor</span>
        </div>

        <div className="editor-title-wrap">
          <input
            type="text"
            id="editor-project-title"
            title="Edit Design Name"
            maxLength={120}
            value={editor.doc.title}
            onChange={(e) => editor.update((d) => ({ ...d, title: e.target.value }), { record: false })}
            onBlur={() => {
              if (!editor.doc.title.trim()) editor.update((d) => ({ ...d, title: 'My Custom Design' }), { record: false });
              editor.record();
            }}
          />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
        </div>

        <div className="editor-top-actions">
          <button className="icon-btn-text" title="Undo (Ctrl+Z)" disabled={!editor.canUndo} onClick={editor.undo}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 7v6h6"></path>
              <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path>
            </svg>
            <span>Undo</span>
          </button>
          <button className="icon-btn-text" title="Redo (Ctrl+Y)" disabled={!editor.canRedo} onClick={editor.redo}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 7v6h-6"></path>
              <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"></path>
            </svg>
            <span>Redo</span>
          </button>
          <div className="topbar-divider"></div>

          <div className={`editor-next-menu ${menuOpen ? 'open' : ''}`} ref={menuRef}>
            <button className="btn-primary btn-sm editor-next-trigger" aria-haspopup="true" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              <span>Next</span>
              <ChevronDownIcon size={14} />
            </button>
            <div className="editor-next-dropdown" role="menu">
              <button className={`editor-next-option ${saving ? 'is-busy' : ''}`} role="menuitem" onClick={() => runMenuAction(handleSave)}>
                <SaveIcon size={20} />
                <span>{saving ? 'Saving...' : 'Save'}</span>
              </button>
              <button className="editor-next-option" role="menuitem" onClick={() => runMenuAction(() => setShareOpen(true))}>
                <ShareIcon size={20} />
                <span>Share</span>
              </button>
              <button className="editor-next-option" role="menuitem" onClick={() => runMenuAction(() => exportCardToPng(editor.doc).then(() => showToast('PNG downloaded')))}>
                <DownloadIcon size={20} />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="editor-body">
        <div className="editor-left-nav">
          {NAV_TABS.map((t) => (
            <button key={t.key} className={`editor-nav-tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {t.icon}
              </svg>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <EditorSubpanel tab={tab} editor={editor} />

        <div className="editor-canvas-stage" id="editor-canvas-stage">
          <div className="card-surface-controls" aria-label="Card surfaces">
            <span id="active-surface-label">{surfaceLabel}</span>
            <div className="card-surface-buttons">
              {SURFACES.map((s) => (
                <button key={s.key} className={`card-surface-btn ${editor.surface === s.key ? 'active' : ''}`} onClick={() => handleSurface(s.key)}>
                  {s.button}
                </button>
              ))}
            </div>
          </div>

          <div className="canvas-zoom-controls">
            <button className="zoom-btn canvas-preview-btn" title="Open the folded card preview" onClick={handlePreview}>Open Card</button>
            <button className="zoom-btn" title="Zoom Out" onClick={() => editor.setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(1)))}>-</button>
            <span className="zoom-level">{Math.round(editor.zoom * 100)}%</span>
            <button className="zoom-btn" title="Zoom In" onClick={() => editor.setZoom((z) => Math.min(2, +(z + 0.1).toFixed(1)))}>+</button>
            <button className="zoom-btn" title="Reset Zoom" onClick={() => editor.setZoom(1)}>Fit</button>
          </div>

          <EditorCanvas editor={editor} turnCount={turnCount} onOpenPreview={handlePreview} />
        </div>

        <PropertiesPanel editor={editor} />
      </div>

      {shareOpen && <ShareModal designTitle={editor.doc.title} onClose={() => setShareOpen(false)} />}
    </div>
  );
}
