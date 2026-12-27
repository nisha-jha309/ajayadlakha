import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '@/assets/images/ajay-adlakha-logo.webp';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'About Ajay', to: '/#about', hash: 'about' },
  { label: 'Framework', to: '/#framework', hash: 'framework' },
  { label: 'Brand Manual', to: '/#manual', hash: 'manual' },
  { label: 'Book', to: '/#book', hash: 'book' },
  { label: 'Case Study', to: '/work' },
  { label: 'Blogs', to: '/blogs' },
];

export default function Navbar() {
  const { pathname, hash: currentHash } = useLocation();
  const { getWhatsAppUrl } = useSiteSettings();

  function handleSectionClick(e, targetHash) {
    if (pathname === '/' && currentHash === `#${targetHash}`) {
      e.preventDefault();
      document
        .getElementById(targetHash)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <header className="site-nav">
      <Link className="site-nav__logo" to="/">
        <img alt="Ajay Adlakha — original logo" src={logo} />
      </Link>

      <nav className="site-nav__links" aria-label="Main navigation">
        {NAV_ITEMS.map(({ label, to, hash }) =>
          hash ? (
            <Link
              key={to}
              to={to}
              className={
                pathname === '/' && currentHash === `#${hash}` ? 'active' : ''
              }
              onClick={(e) => handleSectionClick(e, hash)}
            >
              {label}
            </Link>
          ) : (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          )
        )}
      </nav>

      <a
        className="btn site-nav__cta"
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
      >
        Talk to Ajay ↗
      </a>
    </header>
  );
}

