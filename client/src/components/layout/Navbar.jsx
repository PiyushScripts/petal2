import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useOpenEditor } from '../../hooks/useOpenEditor.js';
import { CATEGORIES, MEGA_MENU, exploreUrl } from '../../data/navigation.js';
import { CloseIcon, HeartIcon, PlusIcon, SearchIcon } from '../common/Icons.jsx';
import UserMenu from './UserMenu.jsx';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth(); // useContext: no `user` prop needed
  const { favorites } = useFavorites();
  const { openLogin } = useUI();
  const { openBlank } = useOpenEditor();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const onExplore = location.pathname === '/explore';
  const activeCategory = onExplore ? searchParams.get('category') || 'All' : null;
  // The search box shows the library's current search (it lives in the URL: /explore?q=...)
  const query = onExplore ? searchParams.get('q') || '' : '';

  // Controlled input: React state (the URL) is the single source of truth for its value
  const handleSearchChange = (event) => {
    const params = new URLSearchParams(onExplore ? searchParams : undefined);
    const value = event.target.value; // trimmed when filtering, so spaces can still be typed
    if (value) params.set('q', value);
    else params.delete('q');
    const qs = params.toString();
    navigate(qs ? `/explore?${qs}` : '/explore', { replace: onExplore });
  };

  const goMobile = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  const clearSearch = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('q');
    navigate(`/explore${params.toString() ? `?${params}` : ''}`, { replace: true });
  };

  return (
    <header className="navbar" id="navbar">
      <div className="navbar-container">
        <Link to="/" className="brand-logo" id="logo-btn">
          <img className="brand-flower-mark" src="/assets/images/petalwish-flower-mark.png" alt="" />
          <span className="brand-name brand-name-gradient">PetalWish</span>
        </Link>

        {/* Desktop navigation with mega menus, generated from MEGA_MENU */}
        <nav className="nav-links" id="nav-links">
          {MEGA_MENU.map((menu) => (
            <div className="nav-item-dropdown" key={menu.category}>
              <button
                className={`nav-link ${activeCategory === menu.category ? 'active' : ''}`}
                onClick={() => navigate(exploreUrl(menu.category))}
              >
                {menu.category}
              </button>
              <div className="mega-menu">
                {menu.columns.map((column) => (
                  <div className="mega-menu-column" key={column.heading}>
                    <h4>{column.heading}</h4>
                    <ul>
                      {column.links.map((sub) => (
                        <li key={sub}>
                          <Link to={exploreUrl(menu.category, sub)} className="mega-menu-link">
                            {sub}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button className="nav-link" id="header-nav-studio" onClick={openBlank}>
            Design Studio
          </button>
        </nav>

        <div className="nav-actions">
          <div className="header-search-bar" id="header-search-bar">
            <SearchIcon className="search-icon-nav" size={16} />
            <input
              type="text"
              id="navbar-search-input"
              placeholder="Search templates..."
              autoComplete="off"
              value={query}
              onChange={handleSearchChange}
            />
            {query && (
              <button className="clear-search-btn-nav" title="Clear Search" onClick={clearSearch}>
                <CloseIcon size={14} />
              </button>
            )}
          </div>

          <Link to="/dashboard/favorites" className="icon-btn" id="nav-fav-btn" title="Saved Favorites" aria-label="Favorites">
            <HeartIcon size={20} />
            <span className="fav-badge">{favorites.length}</span>
          </Link>

          {/* Conditional rendering: Log In button for guests, avatar menu for users */}
          {user ? (
            <UserMenu />
          ) : (
            <button className="nav-btn-secondary" id="nav-login-btn" onClick={openLogin}>
              Log In
            </button>
          )}

          <button className="btn-primary" id="header-create-btn" onClick={openBlank}>
            <PlusIcon size={18} />
            <span>Create Design</span>
          </button>
          <button className="hamburger-btn" aria-label="Toggle menu" onClick={() => setMobileOpen((open) => !open)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`} id="mobile-menu">
        <div className="mobile-nav-links">
          {['All', ...CATEGORIES].map((category) => (
            <button
              key={category}
              className="mobile-nav-link"
              onClick={() => {
                setMobileOpen(false);
                navigate(exploreUrl(category));
              }}
            >
              {category === 'All' ? 'All Templates' : category}
            </button>
          ))}

          {/* On phones the Log In button and account menu don't fit in the header, so they live here */}
          <div className="mobile-nav-divider"></div>
          {user ? (
            <>
              <button className="mobile-nav-link" onClick={() => goMobile('/dashboard')}>My Designs</button>
              <button className="mobile-nav-link" onClick={() => goMobile('/rsvp')}>Invitations & RSVPs</button>
              <button
                className="mobile-nav-link"
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                  navigate('/');
                }}
              >
                Log Out
              </button>
            </>
          ) : (
            <button
              className="mobile-nav-link"
              onClick={() => {
                setMobileOpen(false);
                openLogin();
              }}
            >
              Log In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
