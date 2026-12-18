'use client';

import { type PointerEvent } from 'react';
import { Cableway } from './Transitions';
import { Spark } from './Icons';

function Sky() {
  return (
    <div className="landscape" aria-hidden="true">
      <div className="mountains">
        <img src="/images/mafate.webp" width="1672" height="941" fetchPriority="high" alt="" />
      </div>
      <div className="haze" />
      <svg viewBox="0 0 230 130" className="birds" fill="currentColor">
        <path d="M92 55q12-3 23 5 7-11 24-11-15 4-21 14l-2 2q-10-9-24-10" />
        <path d="M170 11q9 0 15 7 11-2 23 6-14-6-23-3-7-8-15-10" />
        <path d="M16 91q12-7 19-4 3-7 14-10-10 6-13 13-9-4-20 1" />
        <path d="M183 108q6-1 12 3 6-6 16-6-12 3-16 8-7-5-12-5" />
        <path d="M62 36q5-1 9 2 4-3 11-3-7 1-11 5-4-3-9-4" />
      </svg>
    </div>
  );
}

export function Hero() {
  function pan(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const style = event.currentTarget.style;
    style.setProperty('--pan-x', (0.5 - event.clientX / window.innerWidth) * 22 + 'px');
    style.setProperty('--pan-y', (0.5 - event.clientY / window.innerHeight) * 14 + 'px');
  }

  return (
    <section className="hero" id="top" tabIndex={-1} aria-labelledby="name" onPointerMove={pan}>
      <Sky />
      <div className="shell hero-content">
        <div className="hero-copy">
          <p className="kicker hero-kicker"><Spark />Développeuse web &amp; mobile</p>
          <h1 id="name"><span>Seedjye</span> <em>Malbrouck</em></h1>
          <p className="subtitle">
            En 3ᵉ année à Epitech La Réunion, je cherche un <strong>stage de 4 mois</strong> d’avril à juillet 2027.
          </p>
        </div>
      </div>
      <Cableway />
    </section>
  );
}
