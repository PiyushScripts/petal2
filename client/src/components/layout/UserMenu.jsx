import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { getInitials } from '../../utils/format.js';

/** Avatar button + dropdown shown in the navbar when a user is logged in. */
export default function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close the dropdown when clicking anywhere else on the page
  useEffect(() => {
    if (!open) return;
    const onClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [open]);

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    setOpen(false);
    logout();
    if (location.pathname.startsWith('/dashboard')) navigate('/');
  };

  return (
    <div className="user-header-profile" ref={menuRef}>
      <button className="user-avatar-btn" title="Account Menu" onClick={() => setOpen((value) => !value)}>
        <span className="avatar-initials">{getInitials(user.name)}</span>
      </button>
      {open && (
        <div className="user-dropdown-menu">
          <div className="dropdown-user-info">
            <span className="dropdown-name">{user.name}</span>
            <span className="dropdown-email">{user.email}</span>
          </div>
          <hr className="divider" />
          <button className="dropdown-item" onClick={() => go('/dashboard')}>My Designs</button>
          <button className="dropdown-item" onClick={() => go('/dashboard/favorites')}>Favorites</button>
          <button className="dropdown-item" onClick={() => go('/rsvp')}>Invitations & RSVPs</button>
          <hr className="divider" />
          <button className="dropdown-item logout" onClick={handleLogout}>Log Out</button>
        </div>
      )}
    </div>
  );
}
