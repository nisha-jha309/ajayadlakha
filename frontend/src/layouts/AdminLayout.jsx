import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import '@/pages/Admin/Admin.css';

const ADMIN_LINKS = [
  { label: 'Dashboard', to: '/admin', end: true },
  { label: 'Works', to: '/admin/works' },
  { label: 'Blogs', to: '/admin/blogs' },
  { label: 'Homepage', to: '/admin/homepage' },
  { label: 'Media Library', to: '/admin/media' },
  { label: 'Diagnosis Leads', to: '/admin/leads' },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar${menuOpen ? ' is-open' : ''}`}>
        <div className="admin-sidebar__brand">
          <strong>BrandShaala</strong>
          <span>Admin CMS</span>
        </div>

        <nav className="admin-sidebar__nav" aria-label="Admin navigation">
          {ADMIN_LINKS.map(({ label, to, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <Link to="/" target="_blank" rel="noopener noreferrer">
            View public site ↗
          </Link>
          <button type="button" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
          <div className="admin-topbar__meta">
            Signed in as <strong>{admin?.name || admin?.email}</strong>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
