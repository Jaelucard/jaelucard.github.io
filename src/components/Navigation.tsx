'use client';

import { useEffect, useRef, useState } from 'react';
import { rascassePath } from '../features/contact/rascasse';
import { useNavScroll, type NavSectionId } from '../hooks/useNavScroll';
import { LogoButton } from './LogoButton';

const NAV_ITEMS: readonly { id: NavSectionId | 'rascasse'; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'rascasse', label: 'Rascasse' },
  { id: 'marina-bay', label: 'Play' },
];

export function Navigation({ studio = false }: { studio?: boolean }) {
  const { scrolled, activeSection } = useNavScroll();
  const home = studio ? '/' : '';
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function onResize() {
      if (window.innerWidth > 720) setMenuOpen(false);
    }

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <nav
      ref={navRef}
      className={`nav${scrolled ? ' scrolled' : ''}${menuOpen ? ' nav-open' : ''}`}
      id="nav"
      aria-label="Primary"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }}
    >
      <div className="nav-identity">
        <LogoButton />
        <a className="nav-brand" href={`${home}#top`} onClick={() => setMenuOpen(false)}>JAR<em>ROD</em></a>
      </div>
      <div className="nav-controls">
        <a
          className="nav-cta nav-cta-mobile"
          href="#contact"
          aria-current={!studio && activeSection === 'contact' ? 'location' : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
        <ul className="nav-links" id="nav-menu">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={id === 'rascasse' ? (studio ? '#top' : rascassePath) : `${home}#${id}`}
                aria-current={studio && id === 'rascasse' ? 'page' : activeSection === id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
          <li className="nav-cta-desktop">
            <a
              className="nav-cta"
              href="#contact"
              aria-current={!studio && activeSection === 'contact' ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
