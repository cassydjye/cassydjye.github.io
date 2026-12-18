import { Spark } from './Icons';
import './letter.css';

export function Letter() {
  return (
    <div className="mail" aria-hidden="true">
      <div className="mail-case">
        <div className="mail-pocket" />
        <div className="mail-flap" />
        <div className="postcard">
          <div className="postcard-picture">
            <Spark size={25} />
            <span>La Réunion</span>
          </div>
        </div>
        <div className="mail-front" />
        <div className="mail-seal"><Spark size={28} /></div>
      </div>
    </div>
  );
}

export async function playLetter(art: HTMLElement, arrive: () => void) {
  const box = art.querySelector('.mail-case')!;
  const card = art.querySelector('.postcard')!;
  const layer = art.parentElement!;
  const easing = 'cubic-bezier(.42,0,.2,1)';

  // Release the seal, then hinge the triangular flap behind the card.
  box.animate([{ transform: 'rotate(-8deg)' }, { transform: 'rotate(0)' }], { duration: 230, fill: 'forwards' });
  art.querySelector('.mail-seal')!.animate([
    { transform: 'scale(1)' }, { transform: 'scale(1.3) rotate(25deg)' },
    { transform: 'scale(.9) rotate(-30deg) translateY(90%)', opacity: 0 },
  ], { duration: 340, easing, fill: 'forwards' });
  await art.querySelector('.mail-flap')!.animate([
    { transform: 'rotateX(0deg)', zIndex: 4 },
    { transform: 'rotateX(90deg)', zIndex: 4, offset: .5 },
    { transform: 'rotateX(90deg)', zIndex: 1, offset: .5 },
    { transform: 'rotateX(180deg)', zIndex: 1 },
  ], { delay: 170, duration: 380, easing, fill: 'forwards' }).finished;

  // Keep the landscape in place while the empty envelope falls away.
  const drop = box.getBoundingClientRect().height * 1.15;
  const front = art.querySelectorAll('.mail-pocket, .mail-front, .mail-flap');
  front.forEach(panel => panel.animate([
    { translate: '0px 0px', opacity: 1 },
    { translate: '0px ' + drop + 'px', opacity: 0 },
  ], { duration: 450, easing, fill: 'forwards' }));
  const photo = art.querySelector('.postcard-picture')!.getBoundingClientRect();
  const zoom = Math.max(innerWidth / photo.width, innerHeight / photo.height) * 1.05;
  // Let the inscription disappear before the landscape fills a portrait screen.
  art.querySelectorAll('.postcard-picture > *').forEach(mark => mark.animate([
    { opacity: 1 }, { opacity: 0 },
  ], { delay: 370, duration: 190, fill: 'forwards' }));
  await card.animate([
    { transform: 'translateY(0)', easing },
    { transform: 'translateY(-28%) rotate(5deg)', offset: .4 },
    { transform: 'translateY(-25%) rotate(4deg)', offset: .53, easing: 'cubic-bezier(.68,.02,.4,1)' },
    { transform: 'translateY(0) scale(' + zoom + ')' },
  ], { duration: 880, fill: 'forwards' }).finished;
  arrive();
  await layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' }).finished;
}
