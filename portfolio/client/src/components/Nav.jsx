import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const links = [
  ['profile', 'Profile'],
  ['featured-projects', 'Featured'],
  ['virtual-tours', '360° Tours'],
  ['residential', 'Residential'],
  ['commercial', 'Commercial'],
  ['exterior', 'Exterior'],
  ['contact', 'Contact']
];

export default function Nav({ name, theme, onToggleTheme }) {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = document.querySelectorAll('.mobile-menu a, .mobile-menu button');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth > 700) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <a href="#top" className="nav__brand">{name}</a>
      <div className="nav__actions">
        <nav className="nav__desktop-links" aria-label="Sections">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => {
                if (
                  window.matchMedia('(min-width: 701px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches
                ) {
                  event.currentTarget.animate(
                    [
                      { transform: 'scale(1, 1)' },
                      { transform: 'scale(1.14, 0.86)', offset: 0.35 },
                      { transform: 'scale(0.96, 1.04)', offset: 0.68 },
                      { transform: 'scale(1, 1)' }
                    ],
                    { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' }
                  );
                }
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          aria-pressed={theme === 'dark'}
          onClick={onToggleTheme}
        >
          <span className="theme-toggle__icon" aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span>
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
        <button
          ref={menuButtonRef}
          className="nav__menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? 'mobile-navigation' : undefined}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {menuOpen && createPortal(
        <div
          className="mobile-menu"
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio sections"
        >
          <div className="mobile-menu__top">
            <span className="mobile-menu__title">Explore</span>
            <div className="mobile-menu__actions">
              <button
                className="mobile-menu__button"
                type="button"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                aria-pressed={theme === 'dark'}
                onClick={onToggleTheme}
              >
                <span aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span>
              </button>
              <button
                ref={closeButtonRef}
                className="mobile-menu__button"
                type="button"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
          <nav className="mobile-menu__nav" aria-label="Portfolio sections">
            <ul>
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={closeMenu}>
                    <span>{label}</span>
                    <span className="mobile-menu__arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>,
        document.body
      )}
    </header>
  );
}
