import './clock.css';

const hours = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export function Clock() {
  return (
    <div className="timepiece" aria-hidden="true">
      <svg viewBox="-150 -150 300 300" fill="none">
        <circle r="133" stroke="#35190d" strokeWidth="1.5" />
        <circle r="128" stroke="#572c18" strokeWidth="2" pathLength="120" strokeDasharray=".01 .99" strokeLinecap="round" />
        <circle r="123" stroke="#412312" strokeWidth="2" />
        <circle r="120" stroke="#fff0c1" />
        <circle r="117" stroke="#492714" strokeWidth="2" />
        <circle r="111" stroke="#87502e" />
        <circle r="108" stroke="#5b301c" strokeWidth="5" pathLength="60" strokeDasharray=".1 .9" strokeDashoffset=".05" />
        <circle r="104" stroke="#87502e" />
        {hours.map((label, i) => (
          <g key={label} transform={`rotate(${i * 30})`}>
            <path d="M-1.6-112h3.2v9H-1.6Z" fill="#402012" />
            <text transform={`translate(0 -86) rotate(${-i * 30})`} y="8">{label}</text>
          </g>
        ))}
        <g stroke="#ad7443" opacity=".8">
          <circle r="61" />
          <circle r="58" strokeWidth=".6" />
          <path d="M-19 38H-8M8 38H19" />
        </g>
        <path d="M0 29Q1 37 7 38Q1 39 0 47Q-1 39-7 38Q-1 37 0 29Z" fill="#9e6133" />
        <text y="-29" className="clock-signature">SM</text>

        <g className="clock-hour">
          <path fill="#341d11" d="M0-67C-4-55-11-50-8-42L-5-35-4 9H4L5-35 8-42C11-50 4-55 0-67Z" />
          <path fill="#c68c50" d="M0-59V-37Q10-44 0-59M0-34V-9H2Z" />
        </g>
        <g className="clock-minute">
          <g className="clock-trail" opacity="0" stroke="#cc803b" strokeLinecap="round">
            <path d="M-89-32A95 95 0 0 1 0-95" strokeWidth="3" />
            <path d="M-99 0A99 99 0 0 1-51-85" />
            <path d="M-52-71A88 88 0 0 1 0-88" />
          </g>
          <path fill="#301b0f" d="M0-101-6-64-3-54-3 15 0 23 3 15 3-54 6-64Z" />
          <path fill="#deac6f" d="M0-88V-58L3-65ZM0-53V-9H1.5Z" />
        </g>
        <circle r="10" fill="#321b0d" stroke="#a36537" />
        <circle r="6.5" fill="#b57239" stroke="#f4cb82" strokeWidth="1.7" />
        <circle r="3" fill="#ffefc6" />
        <g className="clock-aperture" opacity="0">
          <circle r="111" stroke="#eac289" />
          <circle r="100" stroke="#eac289" strokeWidth="4" />
          <circle r="92" fill="var(--paper, #f5ecdd)" stroke="#ffedc8" strokeWidth="6" />
        </g>
      </svg>
    </div>
  );
}

export async function playClock(art: HTMLElement, cover: (element: Element) => Promise<void>) {
  // Wind the clock back from 10:08 to nine.
  const sweep = { duration: 760, easing: 'cubic-bezier(.44,-.055,.27,1.04)', fill: 'forwards' } as const;
  const moveHand = (hand: string, from: number, to: number) => art.querySelector(hand)!.animate(
    [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], sweep,
  ).finished;

  art.querySelector('.clock-trail')!.animate(
    [{ opacity: 0 }, { opacity: .78, offset: .36 }, { opacity: 0, offset: .78 }], sweep.duration,
  );
  await Promise.all([moveHand('.clock-hour', -56, -90), moveHand('.clock-minute', 48, -360)]);
  art.querySelector('.clock-aperture')!.animate([
    { opacity: 1, transform: 'scale(.03)' },
    { opacity: 1, transform: 'scale(1)' },
  ], { duration: 400, easing: 'cubic-bezier(.5,0,.24,1)', fill: 'forwards' });
  await cover(art);
}
