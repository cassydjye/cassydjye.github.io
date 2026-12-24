import { Cabin } from './Cabin';
import { Clock, playClock } from './Clock';
import { Journal, playJournal } from './Journal';
import { Letter, playLetter } from './Letter';

const scenes = {
  experience: { Artwork: Clock, cue: 'Remonter le temps', label: 'Mon parcours' },
  about: { Artwork: Journal, cue: 'Ouvrir mon carnet', label: 'À propos de moi' },
  contact: { Artwork: Letter, cue: 'Décacheter la lettre', label: 'Me contacter' },
};

function CueArrow() {
  return (
    <span className="cue-arrow" aria-hidden="true">
      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16m-7-7 7 7-7 7" />
      </svg>
    </span>
  );
}

export function NextStop({ to }: { to: keyof typeof scenes }) {
  const { Artwork, cue, label } = scenes[to];
  return (
    <div className="shell next-stop">
      <a href={'#' + to} data-scene={to}>
        <div className="next-art" aria-hidden="true"><div className="attention"><Artwork /></div></div>
        <div className="next-title">
          <span className="kicker">{cue}</span>
          <span>{label} <CueArrow /></span>
        </div>
      </a>
    </div>
  );
}

export function Cableway() {
  return (
    <div className="cableway">
      <div className="suspension">
        <span className="wire" aria-hidden="true" />
        <a className="gondola" href="#projects" data-scene="projects" aria-label="Voir mes projets en téléphérique">
          <Cabin />
          <span className="boarding"><span>Voir mes projets</span><CueArrow /></span>
        </a>
      </div>
    </div>
  );
}

async function ride(arrive: () => void, signal: AbortSignal) {
  const stage = document.querySelector<HTMLElement>('.cableway')!;
  const car = stage.querySelector<HTMLElement>('.gondola')!;
  const start = car.getBoundingClientRect();
  const fromHero = start.top > 0 && start.bottom < window.innerHeight;
  stage.dataset.riding = 'true';

  // Follow the same incline as the cable, even if the hero was partially scrolled.
  const rect = car.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const slope = Math.tan(parseFloat(getComputedStyle(stage).getPropertyValue('--incline')) * Math.PI / 180);
  const startX = fromHero ? 0 : window.innerWidth - rect.left + rect.width;
  const offset = fromHero ? start.top - rect.top : 0;
  stage.style.setProperty('--wire-offset', offset + 'px');
  const dx = window.innerWidth * .52 - x;
  const roll = fromHero ? 720 : 460;
  const duration = roll + (fromHero ? 580 : 400);

  // The door panels must fill the viewport at the cut (220-unit SVG viewBox).
  const unit = Math.max(window.innerWidth / 128, window.innerHeight / 130);
  const zoom = 220 * unit / rect.width;
  const translate = (left: number, top: number, scale: number) =>
    'translate(' + left + 'px, ' + top + 'px) scale(' + scale + ')';
  const reset = () => {
    stage.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    stage.style.removeProperty('--wire-offset');
    delete stage.dataset.riding;
  };
  signal.addEventListener('abort', reset, { once: true });
  try {
    const rolling = car.animate([
      { transform: translate(startX, offset + startX * slope, 1), easing: 'cubic-bezier(.4,0,.4,1)' },
      { transform: translate(dx, offset + dx * slope, 1.38), offset: roll / duration, easing: 'cubic-bezier(.68,.02,.4,1)' },
      { transform: translate(innerWidth / 2 - x, innerHeight / 2 - rect.top - 162 * unit, zoom) },
    ], { duration, fill: 'forwards' });
    stage.querySelectorAll('.roller').forEach(wheel => {
      wheel.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-720deg)' }], { duration: roll, easing: 'ease-in-out' });
    });
    await rolling.finished;
    stage.dataset.riding = 'opening';
    arrive();
    const open = (side: string, distance: number) => car.querySelector('.door-' + side)!.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(' + distance + 'px)' }],
      { duration: 540, easing: 'cubic-bezier(.6,0,.12,1)', fill: 'forwards' },
    ).finished;
    const distance = window.innerWidth / (2 * unit) + 4;
    await Promise.all([open('left', -distance), open('right', distance)]);
  } finally {
    signal.removeEventListener('abort', reset);
    reset();
  }
}

export async function playTransition(id: string, link: HTMLAnchorElement, arrive: () => void, signal: AbortSignal) {
  if (id === 'projects') return ride(arrive, signal);

  const source = link.querySelector<HTMLElement>('.next-art')!;
  const origin = source.getBoundingClientRect();

  // The object moves out of the document flow while its section scrolls away.
  const layer = document.createElement('div');
  layer.className = id === 'about' ? 'scene-layer notebook' : 'scene-layer';
  layer.setAttribute('aria-hidden', 'true');
  const art = source.cloneNode(true) as HTMLElement;
  layer.append(art);
  document.body.append(layer);
  source.style.visibility = 'hidden';

  const cancel = () => layer.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
  signal.addEventListener('abort', cancel, { once: true });
  const center = art.getBoundingClientRect();
  const centerOn = (from: DOMRect, scale: number) => {
    const x = center.left + center.width / 2 - (from.left + from.width / 2);
    const y = center.top + center.height / 2 - (from.top + from.height / 2);
    return 'translate(' + x * scale + 'px,' + y * scale + 'px) scale(' + scale + ')';
  };
  async function cover(element: Element) {
    const bounds = element.getBoundingClientRect();
    const scale = Math.hypot(innerWidth, innerHeight) / (bounds.width * .59);
    await art.animate([
      { transform: 'none' },
      { transform: centerOn(bounds, scale) },
    ], { duration: 470, easing: 'cubic-bezier(.68,.02,.35,1)', fill: 'forwards' }).finished;
    arrive();
    const exit = [{ opacity: 1 }, { opacity: 0 }];
    await layer.animate(exit, { duration: 410, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished;
  }

  try {
    const scale = Math.min(origin.width, origin.height) / center.width;
    const dx = origin.left + origin.width / 2 - innerWidth / 2;
    const dy = origin.top + origin.height / 2 - innerHeight / 2;
    if (id === 'about') return await playJournal(layer, art, dx, dy, scale, arrive);
    layer.animate([{ background: 'transparent' }, { background: 'rgba(32,16,8,.78)' }], 360);
    await art.animate([
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')', opacity: 1 },
      { transform: 'none', opacity: 1 },
    ], { duration: 380, easing: 'cubic-bezier(.23,.82,.22,1)' }).finished;

    if (id === 'experience') await playClock(art, cover);
    if (id === 'contact') await playLetter(art, arrive);
  } finally {
    signal.removeEventListener('abort', cancel);
    layer.remove();
    source.style.removeProperty('visibility');
  }
}
