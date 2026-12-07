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
// Which template field each filter checks
const FILTER_FIELD = { occasion: 'category', style: 'style', color: 'color', orientation: 'orientation' };
const fieldValue = (tpl, key) => tpl[FILTER_FIELD[key]] || (key === 'orientation' ? 'Portrait' : '');
const same = (a = '', b = '') => a.toLowerCase() === b.toLowerCase();

// Words that describe every template, so they should not narrow a search ("Wedding Invitations")
const GENERIC_WORDS = new Set(['a', 'an', 'the', 'and', 'of', 'for', 'to', 'invitation', 'invitations', 'invite', 'invites', 'card', 'cards']);

/** Splits a search into words: "Baby Shower" -> ["baby", "shower"]. */
function searchWords(query) {
  return query
    .toLowerCase()
    .split(/[\s/,&]+/)
    .filter((word) => word && !GENERIC_WORDS.has(word));
}

/** True when every search word appears in the template's title, category, style, colour or tags. */
function matchesSearch(tpl, words) {
  const text = [tpl.title, tpl.category, tpl.style, tpl.color, ...(tpl.tags || [])].join(' ').toLowerCase();
  // "birthdays" also matches "birthday"
  return words.every((word) => text.includes(word) || (word.length > 3 && word.endsWith('s') && text.includes(word.slice(0, -1))));
}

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

  // useMemo: recompute the filtered list only when the templates or the filters change.
  // If a search inside a category finds nothing (e.g. "Bridal Shower" from the Wedding menu),
  // show the whole category instead of an empty page, with a note saying so.
  const { filtered, usedFallback } = useMemo(() => {
    const words = searchWords(query);
    const passes = (tpl, useSearch) => {
      if (category !== 'All' && tpl.category !== category) return false;
      if (useSearch && words.length && !matchesSearch(tpl, words)) return false;
      return FILTER_KEYS.every((key) => filters[key] === 'All' || same(fieldValue(tpl, key), filters[key]));
    };
    const matches = templates.filter((tpl) => passes(tpl, true));
    if (matches.length || !words.length || category === 'All') return { filtered: matches, usedFallback: false };
    const wholeCategory = templates.filter((tpl) => passes(tpl, false));
    return { filtered: wholeCategory, usedFallback: wholeCategory.length > 0 };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templates, category, query, filters.occasion, filters.style, filters.color, filters.orientation]);

  // Dropdown options: only values some template actually has (in the preferred order),
  // plus any value in the data that the list forgot, so no option leads to an empty page.
  const filterValues = useMemo(() => {
    const result = {};
    FILTER_KEYS.forEach((key) => {
      const present = [...new Set(templates.map((tpl) => fieldValue(tpl, key)).filter(Boolean))];
      const preferred = FILTER_OPTIONS[key].values.filter((value) => present.some((p) => same(p, value)));
      const extra = present.filter((p) => !preferred.some((value) => same(p, value))).sort();
      result[key] = [...preferred, ...extra];
    });
    return result;
  }, [templates]);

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
                {filterValues[key].map((value) => (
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

        {usedFallback && (
          <p className="search-fallback-note">
            No {category} designs match “{query.trim()}” yet, so here are all {category} designs.
          </p>
        )}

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
