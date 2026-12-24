'use client';

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Header, stops } from './Header';
import { playTransition } from './Transitions';

const storageKey = 'seedjye:portfolio:visited';
const last = stops.length - 1;
const position = (id: string | null) => stops.findIndex(stop => stop.id === id);

function focusSection(index: number, scroll = 0) {
  const section = document.getElementById(stops[index].id)!;
  section.parentElement!.scrollTop = scroll;
  section.focus({ preventScroll: true });
}

function resolveLocation(requested: number, reached: number) {
  const index = Math.min(requested, reached);
  const hash = '#' + stops[index].id;
  if (location.hash !== hash && (index !== 0 || requested > reached)) {
    history.replaceState(null, '', hash);
  }
  return index;
}

export function Journey({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const [reached, setReached] = useState(0);
  const offsets = useRef<number[]>([]);
  const previous = useRef(0);
  const journey = useRef<HTMLDivElement>(null);
  const currentTrip = useRef<AbortController | null>(null);

  useLayoutEffect(() => {
    let saved = 0;
    try {
      saved = Math.max(0, position(localStorage.getItem(storageKey)));
    } catch { /* The visit still works without browser storage. */ }

    const requested = position(location.hash.slice(1));
    // The standalone preview can also be opened directly on a first visit.
    if (requested === position('projects') && saved < requested) {
      saved = requested;
      try { localStorage.setItem(storageKey, 'projects'); } catch { /* Storage disabled. */ }
    }
    setReached(saved);
    const resume = saved === last ? 0 : saved;
    setCurrent(resolveLocation(requested < 0 ? resume : requested, saved));

    return () => currentTrip.current?.abort();
  }, []);

  useLayoutEffect(() => {
    const section = document.getElementById(stops[current].id)!;
    const scroller = section.parentElement!;
    focusSection(current, offsets.current[current]);
    if (stops[current].id === 'experience') {
      document.querySelector<HTMLImageElement>('.about-visual img')!.loading = 'eager';
    }
    const direction = Math.sign(current - previous.current);
    previous.current = current;
    const motion = direction && !journey.current?.dataset.travelling &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
      ? section.animate?.([{ translate: direction * 24 + 'px', opacity: .65 }, { translate: '0px', opacity: 1 }],
          { duration: 260, easing: 'ease-out' }) : undefined;
    const remember = () => { offsets.current[current] = scroller.scrollTop; };
    scroller.addEventListener('scroll', remember);
    return () => {
      scroller.removeEventListener('scroll', remember);
      motion?.cancel();
    };
  }, [current]);

  useEffect(() => {
    const root = journey.current!;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-visible', entry.intersectionRatio >= .65);
      }
    }, { threshold: .65 });
    root.querySelectorAll('.gondola, .next-art').forEach(node => observer.observe(node));

    const updateVisibility = () => root.toggleAttribute('data-inactive', document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.remove('waiting');
          observer.unobserve(target);
        }
      });
    }, { rootMargin: '0px 0px -5%' });
    document.querySelectorAll('[data-reveal]').forEach(node => {
      if (!node.getClientRects().length || node.getBoundingClientRect().top >= window.innerHeight) {
        node.classList.add('waiting');
        observer.observe(node);
      }
    });
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    // Native history can revisit a completed stop, but a pasted hash can't unlock one.
    function onLocationChange() {
      currentTrip.current?.abort();
      const requested = Math.max(0, position(location.hash.slice(1)));
      setCurrent(resolveLocation(requested, reached));
    }
    function onStorage(event: StorageEvent) {
      if (event.key === storageKey) setReached(value => Math.max(value, position(event.newValue)));
    }
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('storage', onStorage);
    };
  }, [reached]);

  async function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const destination = position(link.hash.slice(1));
    if (destination < 0) return;
    event.preventDefault();
    if (currentTrip.current || destination > reached + 1) return;

    if (destination === current) {
      focusSection(current);
      return;
    }
    const scene = destination > reached && link.dataset.scene === stops[destination].id;
    if (destination > reached && !scene) return;

    const trip = new AbortController();
    currentTrip.current = trip;
    const root = journey.current!;
    if (scene) root.dataset.travelling = stops[destination].id;
    let arrived = false;
    function arrive() {
      if (arrived || trip.signal.aborted) return;
      arrived = true;
      history.pushState(null, '', '#' + stops[destination].id);
      // Switch the visible section behind the transition, before its final reveal.
      flushSync(() => {
        setCurrent(destination);
        setReached(value => Math.max(value, destination));
      });
      if (destination > reached) {
        try {
          if (position(localStorage.getItem(storageKey)) < destination) {
            localStorage.setItem(storageKey, stops[destination].id);
          }
        } catch { /* Keep the progress in React state for this visit. */ }
      }
    }

    try {
      if (scene && typeof link.animate === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        await playTransition(stops[destination].id, link, arrive, trip.signal);
      }
    } catch (error) {
      if (!trip.signal.aborted) console.warn('Animation interrompue', error);
    } finally {
      // A missing animation API must not strand visitors at a locked section.
      arrive();
      delete root.dataset.travelling;
      currentTrip.current = null;
    }
  }

  return (
    <div className="journey" ref={journey} onClick={navigate}>
      <Header current={current} reached={reached} />
      <main className="portfolio" data-current={stops[current].id}>
        {children}
      </main>
    </div>
  );
}
