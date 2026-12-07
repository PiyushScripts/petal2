import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import TemplateGrid from '../components/templates/TemplateGrid.jsx';
import { CloseIcon, SearchIcon } from '../components/common/Icons.jsx';
import { Faq, Features, HowItWorks, Testimonials } from '../components/home/InfoSections.jsx';
import { useTemplates } from '../context/TemplatesContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { useOpenEditor } from '../hooks/useOpenEditor.js';
import { CATEGORIES, FILTER_OPTIONS } from '../data/navigation.js';

const FILTER_KEYS = Object.keys(FILTER_OPTIONS); // occasion, style, color, orientation
const same = (a = '', b = '') => a.toLowerCase() === b.toLowerCase();

/*
 * Template library. All filters live in the URL (?category=Wedding&q=floral&style=Minimal),
 * read with useSearchParams(): the navbar search and this page always agree, and a filtered
 * view can be bookmarked or opened with the browser's Back button.
 */
export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { templates } = useTemplates();
  const { favorites, toggleFavorite } = useFavorites();
  const { openPreview } = useUI();
  const { openTemplate } = useOpenEditor();

  const category = searchParams.get('category') || 'All';
  const query = searchParams.get('q') || '';
  const filters = Object.fromEntries(FILTER_KEYS.map((key) => [key, searchParams.get(key) || 'All']));

  const updateParams = (changes) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (!value || value === 'All') params.delete(key);
      else params.set(key, value);
    });
    setSearchParams(params, { replace: true });
  };

  // useMemo: recompute the filtered list only when the templates or the filters change
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return templates.filter((tpl) => {
      if (category !== 'All' && tpl.category !== category) return false;
      if (q) {
        const matches =
          tpl.title.toLowerCase().includes(q) ||
          tpl.category.toLowerCase().includes(q) ||
          (tpl.style || '').toLowerCase().includes(q) ||
          (tpl.tags || []).some((tag) => tag.toLowerCase().includes(q));
        if (!matches) return false;
      }
      if (filters.occasion !== 'All' && !same(tpl.category, filters.occasion)) return false;
      if (filters.style !== 'All' && !same(tpl.style, filters.style)) return false;
      if (filters.color !== 'All' && !same(tpl.color, filters.color)) return false;
      if (filters.orientation !== 'All' && !same(tpl.orientation, filters.orientation)) return false;
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templates, category, query, filters.occasion, filters.style, filters.color, filters.orientation]);

  const isFiltered = query || category !== 'All' || FILTER_KEYS.some((key) => filters[key] !== 'All');
  const resetAll = () => setSearchParams(new URLSearchParams(), { replace: true });

  return (
    <main className="app-view active" id="view-explore">
      <section className="explore-section" id="explore-section">
        <div className="section-header center">
          <span className="section-tag">Template Library</span>
          <h2 className="section-title">Explore Templates</h2>
          <p className="section-subtitle">Find the perfect aesthetic for your celebration or event</p>
        </div>

        <div className="search-bar-wrapper">
          <div className="search-input-box">
            <SearchIcon className="search-icon" size={22} />
            {/* Controlled input: value comes from state, onChange updates it */}
            <input
              type="text"
              id="template-search-input"
              placeholder="Search templates, occasions or styles (e.g., birthday, minimal, floral)..."
              autoComplete="off"
              value={query}
              onChange={(event) => updateParams({ q: event.target.value })}
            />
            {query && (
              <button className="clear-search-btn" title="Clear Search" onClick={() => updateParams({ q: '' })}>
                <CloseIcon size={18} />
              </button>
            )}
          </div>
        </div>

        <div className="category-chips-scroll">
          <div className="category-chips" id="category-chips">
            {['All', ...CATEGORIES].map((chip) => (
              <button
                key={chip}
                className={`chip ${category === chip ? 'active' : ''}`}
                onClick={() => updateParams({ category: chip, q: '' })}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="advanced-filters-bar">
          {FILTER_KEYS.map((key) => (
            <div className="filter-group" key={key}>
              <label htmlFor={`filter-${key}`}>{FILTER_OPTIONS[key].label}</label>
              <select id={`filter-${key}`} value={filters[key]} onChange={(event) => updateParams({ [key]: event.target.value })}>
                <option value="All">{FILTER_OPTIONS[key].all}</option>
                {FILTER_OPTIONS[key].values.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <div className="filter-results-info">
            <span className="results-count">
              {filtered.length} design{filtered.length === 1 ? '' : 's'} found
            </span>
            {isFiltered && (
              <button className="reset-filters-btn" onClick={resetAll}>
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {filtered.length > 0 ? (
          // Props drilling starts here: favorites + toggleFavorite go Grid -> Card -> FavoriteButton
          <TemplateGrid
            id="template-grid"
            templates={filtered}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onOpen={openPreview}
            onUse={openTemplate}
          />
        ) : (
          <div className="empty-results-state">
            <div className="empty-icon-wrap">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
              </svg>
            </div>
            <h3>No designs found</h3>
            <p>We couldn't find any templates matching your search filters. Try adjusting your query or resetting filters.</p>
            <button className="btn-primary" onClick={resetAll}>
              Clear Search & Filters
            </button>
          </div>
        )}
      </section>

      <HowItWorks />
      <Features />
      <Testimonials />
      <Faq />
    </main>
  );
}
