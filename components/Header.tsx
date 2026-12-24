'use client';

import { Spark } from './Icons';

export const stops = [
  { id: 'top', label: 'Accueil' },
  { id: 'projects', label: 'Projets' },
  { id: 'experience', label: 'Parcours' },
  { id: 'about', label: 'À propos' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({ current, reached }: { current: number; reached: number }) {
  return (
    <header className={current === 0 ? 'site-header on-home' : 'site-header'}>
      <div className="shell header-inner">
        <span className="monogram" aria-hidden="true">S<i>M</i><Spark size={14} /></span>
        {reached === stops.length - 1 ? (
          <nav id="main-navigation" aria-label="Navigation principale">
            {stops.map(({ id, label }, i) => (
              <a key={id} href={'#' + id} aria-current={i === current ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
        ) : (
          <div className="route-progress">
            {current > 0 && (
              <a className="route-back" href={'#' + stops[current - 1].id}>
                ? {stops[current - 1].label}
              </a>
            )}
            <span className="route-title">{stops[current].label}</span>
            <div className="route-line" role="navigation" aria-label="?tapes de la visite">
              {stops.map(({ id, label }, i) => i <= reached ? (
                <a key={id} href={'#' + id} title={label} aria-label={label}
                  aria-current={i === current ? 'page' : undefined} />
              ) : <span key={id} aria-label="? d?couvrir" role="img" />)}
            </div>
            <span className="route-count">0{current + 1} <span>/ 0{stops.length}</span></span>
          </div>
        )}
      </div>
    </header>
  );
}
