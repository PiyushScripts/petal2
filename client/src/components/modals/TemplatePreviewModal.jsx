import { useState } from 'react';
import Modal from './Modal.jsx';
import CanvasElement from '../canvas/CanvasElement.jsx';
import { HeartIcon } from '../common/Icons.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useOpenEditor } from '../../hooks/useOpenEditor.js';
import { backgroundStyle } from '../../utils/format.js';

/** A folding paper card: click to open it and see the inside pages. */
function PaperCard({ template }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <button
      className={`paper-card-scene ${isOpen ? 'is-open' : ''}`}
      type="button"
      aria-label={`${isOpen ? 'Close' : 'Open'} ${template.title}`}
      aria-expanded={isOpen}
      onClick={() => setIsOpen(!isOpen)}
    >
      <span className="paper-card-stage">
        <span className="paper-card-leaf paper-card-base">
          <span className="paper-card-face paper-card-inside-right">
            <span className="paper-card-kicker">{template.category}</span>
            <strong>{template.title}</strong>
            <span className="paper-card-message">Wishing you a beautiful day filled with moments worth remembering.</span>
            <span className="paper-card-signoff">With warm wishes</span>
          </span>
          <span className="paper-card-face paper-card-back-cover">
            <span className="paper-card-brand">PetalWish</span>
            <small>Cards that connect.</small>
          </span>
        </span>
        <span className="paper-card-leaf paper-card-cover">
          <span className="paper-card-face paper-card-front" style={backgroundStyle(template.bg)}>
            {template.elements.map((el, index) => (
              <CanvasElement key={el.id || index} el={el} units="percent" />
            ))}
            <span className="paper-card-edge"></span>
          </span>
          <span className="paper-card-face paper-card-inside-left">
            <span className="paper-card-ornament">✦</span>
            <span>
              A little note,
              <br />
              made especially for you.
            </span>
          </span>
        </span>
        <span className="paper-card-floor-shadow"></span>
      </span>
      <span className="paper-card-instruction">{isOpen ? 'Click to close' : 'Click to open'}</span>
    </button>
  );
}

export default function TemplatePreviewModal() {
  const { previewTemplate: template, closePreview } = useUI();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openTemplate } = useOpenEditor();

  if (!template) return null;
  const favorite = isFavorite(template.id);

  return (
    <Modal className="template-preview-modal" onClose={closePreview}>
      <div className="modal-grid">
        <div className="modal-left-preview">
          <div className="modal-canvas-render">
            {/* key: a different template gets a fresh, closed card */}
            <PaperCard key={template.id} template={template} />
          </div>
        </div>
        <div className="modal-right-info">
          <span className="modal-category-tag">{template.category}</span>
          <h2 className="modal-title">{template.title}</h2>
          <div className="modal-meta-tags">
            {(template.tags || []).map((tag) => (
              <span className="meta-tag" key={tag}>{tag}</span>
            ))}
          </div>

          <p className="modal-description">
            A sleek editorial design featuring refined typography, delicate accents, and balanced whitespace. Fully customizable.
          </p>

          <div className="modal-actions">
            {!template.isEditorPreview && (
              <button
                className="btn-primary btn-large width-full"
                onClick={() => {
                  closePreview();
                  openTemplate(template);
                }}
              >
                <span>Use Template</span>
              </button>
            )}
            {!template.isEditorPreview && (
              <button className="btn-outline btn-large width-full" onClick={() => toggleFavorite(template.id)}>
                <HeartIcon size={18} />
                <span>{favorite ? 'Remove Favorite' : 'Save to Favorites'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
