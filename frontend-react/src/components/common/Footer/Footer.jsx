import { Link, useLocation } from 'react-router-dom';
import logo from '@legacy-assets/images/ajay-adlakha-logo.webp';
import { siteConfig } from '@/services/config';
import './Footer.css';

export default function Footer() {
  const { pathname, hash: currentHash } = useLocation();

  function handleSectionClick(e, targetHash) {
    if (pathname === '/' && currentHash === `#${targetHash}`) {
      e.preventDefault();
      document
        .getElementById(targetHash)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div>
            <img alt="Ajay Adlakha — original logo" src={logo} />
            <p>Ajay Adlakha · Delhi NCR</p>
          </div>
          <div>
            <a href={`tel:+${siteConfig.whatsappNumber}`}>+91 92102 99959</a>
            <a href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </div>
          <div>
            <Link
              to="/#framework"
              onClick={(e) => handleSectionClick(e, 'framework')}
            >
              Framework
            </Link>
            <Link
              to="/#manual"
              onClick={(e) => handleSectionClick(e, 'manual')}
            >
              Brand Manual
            </Link>
            <Link
              to="/#about"
              onClick={(e) => handleSectionClick(e, 'about')}
            >
              About Ajay
            </Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
        <div className="site-footer__rule">
          <span>
            © 2026 Ajay Adlakha. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}

