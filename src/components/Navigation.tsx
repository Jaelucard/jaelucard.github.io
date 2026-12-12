import { useEffect, useRef, useState } from 'react';
import { useNavScroll, type NavSectionId } from '../hooks/useNavScroll';
import { LogoButton } from './LogoButton';

const NAV_ITEMS: readonly { id: NavSectionId; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'marina-bay', label: 'Play' },
];

export function Navigation() {
  const { activeSection } = useNavScroll();
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    first.current?.focus({ preventScroll: true });

    function closeOutside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    const desktop = matchMedia('(min-width: 761px)');
    function closeMenu() { setOpen(false); }

    document.addEventListener('pointerdown', closeOutside);
    desktop.addEventListener('change', closeMenu);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      desktop.removeEventListener('change', closeMenu);
    };
  }, [open]);

  return (
    <nav
      id="nav" className="nav" aria-label="Primary" ref={nav}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="navbar">
        <div className="identity">
          <LogoButton />
          <a className="word" href="#top" onClick={() => setOpen(false)}>JAR<span>ROD</span></a>
        </div>
        <a className="contact-link" href="#contact" onClick={() => setOpen(false)}
          aria-current={activeSection === 'contact' ? 'location' : undefined}>Contact</a>
        <button type="button" ref={toggle} aria-controls="links" aria-expanded={open}
          className="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <div id="links" className={open ? 'opened' : undefined}>
          {NAV_ITEMS.map(({ id, label }, i) => (
            <a
              key={id}
              ref={i === 0 ? first : null}
              href={'#' + id}
              onClick={() => setOpen(false)}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
