import { useNavigate } from 'react-router-dom';
import TemplateGrid from '../../components/templates/TemplateGrid.jsx';
import { useTemplates } from '../../context/TemplatesContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useOpenEditor } from '../../hooks/useOpenEditor.js';

// Reuses TemplateGrid / TemplateCard from the Explore page with a different list of templates
export default function FavoritesList() {
  const { templates } = useTemplates();
  const { favorites, toggleFavorite } = useFavorites();
  const { openPreview } = useUI();
  const { openTemplate } = useOpenEditor();
  const navigate = useNavigate();

  const favoriteTemplates = templates.filter((t) => favorites.includes(t.id));

  if (favoriteTemplates.length === 0) {
    return (
      <div className="dash-section">
        <div className="empty-state">
          <div className="empty-illustration">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#E8A9C1" strokeWidth="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </div>
          <h3>No saved favorite templates yet</h3>
          <p>Click the heart icon on any template card in the library to save it to your favorites list.</p>
          <button className="btn-secondary" onClick={() => navigate('/explore')}>
            Browse Templates
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dash-section">
      <TemplateGrid
        templates={favoriteTemplates}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onOpen={openPreview}
        onUse={openTemplate}
      />
    </div>
  );
}
