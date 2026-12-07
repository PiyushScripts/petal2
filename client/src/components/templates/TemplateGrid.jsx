import TemplateCard from './TemplateCard.jsx';

/**
 * Renders a list of templates. `key={template.id}` lets React's Virtual DOM match each card
 * with the one from the previous render, so filtering only adds/removes the cards that changed.
 *
 * Props drilling: favorites and onToggleFavorite are not used here, only passed down to
 * TemplateCard (and from there to FavoriteButton).
 */
export default function TemplateGrid({ templates, favorites, onToggleFavorite, onOpen, onUse, id }) {
  return (
    <div className="template-grid" id={id}>
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          isFavorite={favorites.includes(template.id)}
          onToggleFavorite={onToggleFavorite}
          onOpen={onOpen}
          onUse={onUse}
        />
      ))}
    </div>
  );
}
