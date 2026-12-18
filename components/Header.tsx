'use client';

import { Spark } from './Icons';

export const stops = [
  { id: 'top', label: 'Accueil' },
  { id: 'projects', label: 'Projets' },
  { id: 'experience', label: 'Parcours' },
  { id: 'about', label: 'À propos' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({ current, complete }: { current: number; complete: boolean }) {
  return (
    <header className={current === 0 ? 'site-header on-home' : 'site-header'}>
      <div className="shell header-inner">
        <span className="monogram" aria-hidden="true">S<i>M</i><Spark size={14} /></span>
        {complete ? (
          <nav id="main-navigation" aria-label="Navigation principale">
            {stops.map(({ id, label }, i) => (
              <a key={id} href={'#' + id} aria-current={i === current ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
        ) : (
          <div className="route-progress" role="progressbar" aria-label="Étapes de la visite"
            aria-valuemin={1} aria-valuemax={stops.length} aria-valuenow={current + 1}
            aria-valuetext={stops[current].label + ', étape ' + (current + 1) + ' sur ' + stops.length}>
            <span className="route-title">{stops[current].label}</span>
            <span className="route-line" aria-hidden="true">
              {stops.map(({ id }, i) => <i key={id} className={i <= current ? 'passed' : ''} />)}
            </span>
            <span className="route-count">0{current + 1} <span>/ 0{stops.length}</span></span>
          </div>
        )}
      </div>
    </header>
  );
}
