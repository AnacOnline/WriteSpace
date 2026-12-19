import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#desk', label: 'The desk' },
  { href: '#how', label: 'How it works' },
  { href: '#modes', label: 'Showcase vs live' },
  { href: '#details', label: 'Details' },
];

function LogoMark() {
  return (
    <span className="ws-logo-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none">
        <rect x="2" y="2" width="32" height="32" rx="10" fill="#211c16" />
        <g transform="rotate(-7 18 18)">
          <rect x="9" y="8.5" width="18" height="20" rx="3.6" fill="#fffdf7" stroke="#e3a008" strokeWidth="2.2" />
          <path
            d="M13 15.4l2.5 6.2 2.5-3.9 2.5 3.9 2.5-6.2"
            fill="none"
            stroke="#211c16"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="13.4" cy="11.9" r="1.2" fill="#ea6042" />
          <rect x="16.4" y="10.9" width="6.4" height="2" rx="1" fill="#128f84" />
        </g>
        <circle cx="27" cy="27.5" r="3.9" fill="#c6ee5b" stroke="#211c16" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export default function SiteHeader({ onEnterLive }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 920) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleLive = () => {
    setMenuOpen(false);
    onEnterLive?.();
  };

  return (
    <header className={`ws-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="ws-container ws-header-inner">
        <a href="#top" className="ws-logo" onClick={closeMenu}>
          <LogoMark />
          <span className="ws-logo-text">
            Write<span>Space</span>
          </span>
        </a>

        <nav className="ws-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ws-header-actions">
          <button type="button" className="ws-live-btn" onClick={handleLive}>
            <span className="ws-live-dot" aria-hidden="true" />
            Live mode
            <ArrowIcon />
          </button>

          <button
            type="button"
            className="ws-burger"
            aria-expanded={menuOpen}
            aria-controls="ws-mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <button
            type="button"
            className="ws-menu-scrim"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={closeMenu}
          />
          <div className="ws-mobile-menu" id="ws-mobile-menu">
            <nav aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu}>
                  {link.label}
                  <span aria-hidden="true">↘</span>
                </a>
              ))}
              <button type="button" className="ws-mobile-live" onClick={handleLive}>
                <span className="ws-live-dot" aria-hidden="true" />
                Enter live mode
                <ArrowIcon />
              </button>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
