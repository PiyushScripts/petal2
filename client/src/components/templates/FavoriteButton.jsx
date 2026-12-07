import { HeartIcon } from '../common/Icons.jsx';

/*
 * The innermost component of a props-drilling chain:
 *   ExplorePage -> TemplateGrid -> TemplateCard -> FavoriteButton
 * `isFavorite` and `onToggle` are created in the page and handed down one level at a time,
 * even though TemplateGrid and TemplateCard do not use them themselves.
 */
export default function FavoriteButton({ isFavorite, onToggle }) {
  const handleClick = (event) => {
    // `event` is a React SyntheticEvent: same API in every browser.
    // stopPropagation keeps the click from also opening the card preview behind the button.
    event.stopPropagation();
    onToggle();
  };

  return (
    <button
      className={`btn-fav-card ${isFavorite ? 'favorited' : ''}`}
      title="Save Favorite"
      aria-label="Favorite"
      aria-pressed={isFavorite}
      onClick={handleClick}
    >
      <HeartIcon size={18} filled={isFavorite} />
    </button>
  );
}
