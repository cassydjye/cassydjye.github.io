'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Spark } from './Icons';

export const stops = [
  { id: 'top', label: 'Accueil' },
  { id: 'projects', label: 'Projets' },
  { id: 'experience', label: 'Parcours' },
  { id: 'about', label: 'À propos' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({ current, reached }: { current: number; reached: number }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const visibleStops = stops.slice(0, reached + 1);
  const menu = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const nav = menu.current!;
    const links = Array.from(nav.querySelectorAll('a'));
    const last = links.at(-1)!;
    if (links.length < 2) return;

    // Keep the existing links at their former centre until the scene clears.
    const gap = parseFloat(getComputedStyle(nav).columnGap);
    const shift = (last.offsetWidth + gap) / 2;
    nav.style.setProperty('--shift', shift + 'px');
  }, [reached]);

  return (
    <header className={current === 0 ? 'site-header on-home' : 'site-header'}>
      <div className="shell header-inner" data-count={visibleStops.length}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={event => {
          if (open && event.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <span className="monogram" aria-hidden="true">S<i>M</i><Spark size={14} /></span>
        <button ref={toggle} type="button" className="menu-toggle" aria-label="Menu"
          aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <path d={open ? 'M5 5L21 21M21 5L5 21' : 'M2 9H24M2 17H24'} stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <nav onClick={() => setOpen(false)} key={reached} ref={menu} id="main-navigation" aria-label="Navigation principale">
          {visibleStops.map(({ id, label }, i) => (
            <a key={id} href={'#' + id} aria-current={i === current ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
