import CardThumbnail from '../canvas/CardThumbnail.jsx';
import FavoriteButton from './FavoriteButton.jsx';

// Premium templates come from the database (isPremium/price in paise, isOwned per user)
function PremiumPill({ template }) {
  if (!template.isPremium) return null;
  if (template.isOwned) return <span className="card-premium-pill is-owned">Purchased</span>;
  const price = template.price ? ` · ₹${(template.price / 100).toLocaleString('en-IN')}` : '';
  return <span className="card-premium-pill">Premium{price}</span>;
}

/**
 * Reusable card: the same component is used on the Explore page and in Dashboard → Favorites.
 * Everything it shows and does comes in through props.
 */
export default function TemplateCard({ template, isFavorite, onToggleFavorite, onOpen, onUse }) {
  return (
    <div className="template-card" data-category={template.category} onClick={() => onOpen(template)}>
      <div className="card-preview-wrap">
        <CardThumbnail bg={template.bg} elements={template.elements} />
        <div className="card-overlay">
          <div className="overlay-bottom">
            <button
              className="btn-primary btn-sm btn-use-template"
              onClick={(event) => {
                event.stopPropagation();
                onUse(template);
              }}
            >
              Use Template
            </button>
          </div>
        </div>
      </div>
      <div className="card-details">
        <div className="card-details-left">
          <span className="card-category-pill">{template.category}</span>
          <PremiumPill template={template} />
          <h3 className="card-title">{template.title}</h3>
        </div>
        {/* Props drilling: TemplateCard only passes these two props on */}
        <FavoriteButton isFavorite={isFavorite} onToggle={() => onToggleFavorite(template.id)} />
      </div>
    </div>
  );
}
