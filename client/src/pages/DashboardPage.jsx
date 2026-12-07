import { useState } from 'react';
import { Link, NavLink, Outlet, useMatch } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useOpenEditor } from '../hooks/useOpenEditor.js';
import { getInitials } from '../utils/format.js';
import { ArrowLeftIcon, GridIcon, HeartIcon, PlusIcon, UsersIcon } from '../components/common/Icons.jsx';
import MagicInviteModal from '../components/modals/MagicInviteModal.jsx';

/*
 * Parent route for /dashboard (My Designs) and /dashboard/favorites.
 * The sidebar stays; React Router swaps the child page inside <Outlet />.
 */
export default function DashboardPage() {
  const { user } = useAuth();
  const { openBlank } = useOpenEditor();
  const [magicOpen, setMagicOpen] = useState(false);
  const onFavorites = Boolean(useMatch('/dashboard/favorites'));

  // NavLink adds the "active" class itself when its route is the current one
  const sidebarClass = ({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`;

  return (
    <main className="app-view active" id="view-dashboard">
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="sidebar-user">
            <div className="user-avatar">{user ? getInitials(user.name) : 'W'}</div>
            <div className="user-info">
              <span className="user-name">{user ? user.name : 'Creative Workspace'}</span>
              <span className="user-plan">
                {user ? (user.plan === 'premium' ? 'PetalWish Premium' : 'PetalWish Member') : 'PetalWish Studio'}
              </span>
            </div>
          </div>
          <nav className="sidebar-menu">
            <NavLink to="/dashboard" end className={sidebarClass}>
              <GridIcon size={18} />
              <span>My Designs</span>
            </NavLink>
            <NavLink to="/dashboard/favorites" className={sidebarClass}>
              <HeartIcon size={18} />
              <span>Favorites</span>
            </NavLink>
            <NavLink to="/rsvp" className={sidebarClass}>
              <UsersIcon size={18} />
              <span>Invitations & RSVPs</span>
            </NavLink>
            <Link to="/" className="sidebar-item">
              <ArrowLeftIcon size={18} />
              <span>Back to Library</span>
            </Link>
          </nav>
        </aside>

        <section className="dashboard-main">
          <div className="dashboard-header">
            <div>
              <h1 className="dash-title">{onFavorites ? 'Favorites' : 'My Designs'}</h1>
              <p className="dash-sub">
                {onFavorites
                  ? 'Templates you saved with the heart button'
                  : 'Manage and edit your saved custom card and invitation projects'}
              </p>
            </div>
            <div className="dash-header-actions">
              <button className="btn-secondary" onClick={() => setMagicOpen(true)}>
                <span>✨ Magic Invite</span>
              </button>
              <button className="btn-primary" onClick={openBlank}>
                <PlusIcon size={18} />
                <span>Create New</span>
              </button>
            </div>
          </div>

          <Outlet />
        </section>
      </div>

      {magicOpen && <MagicInviteModal onClose={() => setMagicOpen(false)} />}
    </main>
  );
}
