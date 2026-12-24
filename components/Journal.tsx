import './journal.css';

function Compass() {
  return (
    <svg className="journal-compass" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="2.5" strokeDasharray="1 3.4" />
      {[0, 90, 180, 270].map(angle => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path d="M50 50 27 27 45 38 50 5 56 41Z" fill="#ad7136" />
          <path d="M50 50 50 5 42 39 27 27 38 46Z" fill="currentColor" />
          <circle cx="23" cy="23" r="2" fill="currentColor" />
        </g>
      ))}
      <circle cx="50" cy="50" r="5" fill="#612f16" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Sketch() {
  return (
    <svg className="journal-sketch" viewBox="0 0 128 92" fill="none" stroke="currentColor" strokeLinejoin="round">
      <circle cx="82" cy="28" r="16" stroke="none" fill="#c47f42" />
      <path d="M4 62 25 46 32 48 52 21 75 55 95 36 123 61M52 21 47 44 31 63M47 44 59 35M61 69 75 55 84 54 95 36" />
      <path d="M6 69Q35 41 61 69Q89 46 122 67M12 73Q25 57 41 69T80 70Q108 54 118 72M20 78H108" />
      <path d="M15 22q6 -1 8 3 2 -6 9 -7M27 33q4 -1 6 2 2 -5 7 -5" />
    </svg>
  );
}

export function Journal() {
  return (
    <span className="journal" aria-hidden="true">
      <span className="journal-book">
        <span className="journal-ribbon" />
        <span className="journal-edges" />
        <span className="journal-page journal-end"><Sketch /></span>
        {[0, 1, 2].map(index => (
          <span key={index} className="journal-turn journal-leaf">
            <span className="journal-page journal-recto">{index === 1 && <Sketch />}</span>
            <span className="journal-page journal-verso">{index === 0 && <Sketch />}</span>
          </span>
        ))}
        <span className="journal-turn journal-cover">
          <span className="journal-leather journal-recto"><Compass /></span>
          <span className="journal-leather journal-verso" />
        </span>
      </span>
    </span>
  );
}

export async function playJournal(
  layer: HTMLElement, art: HTMLElement, x: number, y: number, scale: number, arrive: () => void,
) {
  const easing = 'cubic-bezier(.35,0,.2,1)';
  layer.animate([{ backgroundColor: 'transparent' }, { backgroundColor: '#f5ecdd' }], 400);
  art.animate([
    { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')' },
    { transform: 'none' },
  ], { duration: 410, easing });
  const book = art.querySelector('.journal-book')!;
  const turns = Array.from(book.querySelectorAll('.journal-turn')).reverse();
  // As the cover lifts, move the spine to the centre of the square.
  const unfold = book.animate([
    { transform: 'translateX(0) scale(1) rotate(-7deg)' },
    { transform: 'translateX(44%) scale(.88) rotate(0deg)' },
  ], { duration: 420, easing: 'cubic-bezier(.34,0,.18,1)', fill: 'forwards' });

  const flips = turns.map((sheet, i) => {
    // Switch stacking order edge-on. The last leaf lands on top of the left stack.
    const front = turns.length - i;
    const back = i + 1;
    const bend = i === 0 ? 1 : .86;
    return sheet.animate([
      { transform: 'rotateY(0deg) scaleX(1)', zIndex: front },
      { transform: `rotateY(-90deg) scaleX(${bend})`, zIndex: front, offset: .5 },
      { transform: `rotateY(-90deg) scaleX(${bend})`, zIndex: back, offset: .5 },
      { transform: 'rotateY(-180deg) scaleX(1)', zIndex: back },
    ], { duration: 390, delay: 110 + i * 176, easing: 'cubic-bezier(.38,0,.3,1)', fill: 'both' }).finished;
  });
  await Promise.all([unfold.finished, ...flips]);
  arrive();
  // Fold the cream overlay away while the real section stays at its final size.
  const timing = { duration: 620, easing, fill: 'forwards' } as const;
  const edge = document.createElement('div');
  edge.className = 'paper-edge';
  layer.append(edge);
  edge.animate([{ translate: '8% 0' }, { translate: '-100% 0' }], timing);
  art.animate([{ opacity: 1 }, { opacity: 0, translate: '-5% 0' }], { ...timing, duration: 440 });
  await layer.animate([
    { clipPath: 'polygon(0 0,108% 0,100% 100%,0 100%)' },
    { clipPath: 'polygon(0 0,0 0,-8% 100%,0 100%)' },
  ], timing).finished;
  const content = document.querySelector('#about .section-inner')!;
  const entrance = content.getAnimations({ subtree: true }).filter(animation =>
    animation instanceof CSSAnimation && ['chapter', 'portrait', 'star-in'].includes(animation.animationName)
  );
  await Promise.allSettled(entrance.map(animation => animation.finished));
}
