'use client';

import { useLayoutEffect, useRef } from 'react';
import { Spark } from './Icons';

export const stops = [
  { id: 'top', label: 'Accueil' },
  { id: 'projects', label: 'Projets' },
  { id: 'experience', label: 'Parcours' },
  { id: 'about', label: 'À propos' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({ current, reached }: { current: number; reached: number }) {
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
      <div className="shell header-inner">
        <span className="monogram" aria-hidden="true">S<i>M</i><Spark size={14} /></span>
        <nav key={reached} ref={menu} id="main-navigation" aria-label="Navigation principale">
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
