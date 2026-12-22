import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Brand from './Brand.jsx';

function navLinks(isHome) {
  return [
    { label: 'Our Philosophy', to: '/#philosophy' },
    { label: 'Experiences', to: isHome ? '/#experiences' : '/experiences', path: '/experiences' },
    { label: 'Membership', to: isHome ? '/#membership' : '/apply', path: '/apply' },
    { label: 'Community', to: '/#community' },
    { label: 'Contact', to: '/#contact' },
  ];
}

export default function Header({ onLogin }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = navLinks(isHome);
  const applyTo = location.pathname === '/apply' ? '/apply#application' : '/apply';

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => setMenuOpen(false), [location.key]);

  // Close the drawer if the viewport grows to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1280px)');
    const close = () => query.matches && setMenuOpen(false);
    query.addEventListener('change', close);
    return () => query.removeEventListener('change', close);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={`header${isHome ? ' header--overlay' : ''}${scrolled ? ' header--scrolled' : ''}`}>
        <div className="container header__bar">
          <Brand />
          <nav className="header__nav" aria-label="Primary">
            {links.map((link) => (
              <Link key={link.label} to={link.to} className="nav-link" aria-current={link.path === location.pathname ? 'page' : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header__actions">
            {isHome ? (
              <button type="button" className="nav-link nav-link--action" onClick={onLogin}>Member Login</button>
            ) : (
              <Link to="/" className="nav-link nav-link--action">Return to Club</Link>
            )}
            <Link to={applyTo} className="btn btn--primary btn--compact">Apply for Membership</Link>
          </div>
          <button
            type="button"
            className="icon-button header__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer" onClick={(event) => event.target === event.currentTarget && setMenuOpen(false)}>
          <nav id="mobile-menu" className="drawer__panel" aria-label="Mobile">
            <Link to="/" className="drawer__link">Home</Link>
            {links.map((link) => (
              <Link key={link.label} to={link.to} className="drawer__link">{link.label}</Link>
            ))}
            <hr />
            <button type="button" className="drawer__link" onClick={() => { setMenuOpen(false); onLogin(); }}>Member Login</button>
            <Link to={applyTo} className="btn btn--primary">Apply for Membership</Link>
          </nav>
        </div>
      )}
    </>
  );
}
