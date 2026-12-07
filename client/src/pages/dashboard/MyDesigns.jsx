import { useDesigns } from '../../context/DesignsContext.jsx';
import { useOpenEditor } from '../../hooks/useOpenEditor.js';
import { backgroundStyle } from '../../utils/format.js';

function SavedDesignCard({ design, onEdit, onDelete }) {
  return (
    <div className="template-card">
      <div className="card-preview-wrap">
        <div className="card-canvas-thumb" style={backgroundStyle(design.bg)}></div>
        <div className="card-overlay">
          <div className="overlay-bottom" style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            <button className="btn-primary btn-sm" onClick={() => onEdit(design.id)}>
              Edit
            </button>
            <button
              className="btn-outline btn-sm"
              style={{ background: '#FFF', color: 'red', borderColor: 'red' }}
              onClick={() => onDelete(design.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
      <div className="card-details">
        <span className="card-category-pill">Last edited: {design.updatedAt}</span>
        <h3 className="card-title">{design.title}</h3>
      </div>
    </div>
  );
}

export default function MyDesigns() {
  const { myDesigns, deleteDesign } = useDesigns();
  const { openDesign, openBlank } = useOpenEditor();

  if (myDesigns.length === 0) {
    return (
      <div className="dash-section">
        <div className="empty-state">
          <div className="empty-illustration">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#7C5CFC" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="12" y1="18" x2="12" y2="12"></line>
              <line x1="9" y1="15" x2="15" y2="15"></line>
            </svg>
          </div>
          <h3>You haven't created any designs yet.</h3>
          <p>Pick a template from our library or start a fresh canvas to begin customizing.</p>
          <button className="btn-primary" onClick={openBlank}>
            Create your first design
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dash-section">
      <div className="saved-designs-grid">
        {myDesigns.map((design) => (
          <SavedDesignCard key={design.id} design={design} onEdit={openDesign} onDelete={deleteDesign} />
        ))}
      </div>
    </div>
  );
}
