/** Le trajet d'une languette arrachée : elle se décolle, tombe un peu, puis file dans la pochette de la barre. */

const prefersStillness = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** Durée du décollement, à attendre avant de changer de page. */
const PEEL_MS = 420;

/** Laisse voir la languette se détacher, sauf si l'on a demandé moins d'animations. */
export const afterTear = () => new Promise<void>((resolve) => setTimeout(resolve, prefersStillness() ? 0 : PEEL_MS));

interface Flight {
  from: DOMRect;
  label: string;
  /** Couleur du papier de l'affiche. */
  sheet: string;
  ink: string;
  /** Position de la main au moment où le papier cède. */
  offset?: { x: number; y: number };
}

/** Sans pochette à l'écran (page d'accueil), la languette tombe simplement au bas de la page. */
export function flyToPocket({ from, label, sheet, ink, offset = { x: 0, y: 0 } }: Flight) {
  if (prefersStillness() || !Element.prototype.animate) return;
  const slip = document.createElement('span');
  slip.className = 'flying';
  slip.setAttribute('aria-hidden', 'true');
  slip.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;--sheet:${sheet};--on-sheet:${ink}`;
  // L'ombre est portée par l'enveloppe : sur la languette, la découpe du papier la couperait aussi.
  const tab = document.createElement('span');
  tab.className = 'tab';
  const text = document.createElement('span');
  text.className = 'tab__text';
  text.textContent = label;
  tab.append(text);
  slip.append(tab);
  document.body.append(slip);

  const pocket = document.querySelector<HTMLElement>('[data-pocket]');
  const target = pocket?.getBoundingClientRect();
  const dx = target ? target.left + target.width / 2 - (from.left + from.width / 2) : 40;
  const dy = target ? target.top + target.height / 2 - (from.top + from.height / 2) : window.innerHeight - from.top + 40;
  const held = offset.x !== 0 || offset.y !== 0;

  const animation = slip.animate(
    [
      { transform: `translate(${offset.x}px, ${offset.y}px) rotate(${held ? offset.x / 6 : 0}deg)`, offset: 0 },
      // Le coin gauche cède d'abord.
      ...(held ? [] : [{ transform: 'translate(0, 5px) rotate(-13deg)', offset: 0.24, easing: 'ease-in' }]),
      { transform: `translate(${offset.x - 14}px, ${offset.y + 46}px) rotate(16deg)`, offset: 0.46, easing: 'ease-in-out' },
      target
        ? { transform: `translate(${dx}px, ${dy}px) rotate(-90deg) scale(0.3)`, offset: 1 }
        : { transform: `translate(${dx}px, ${dy}px) rotate(70deg)`, offset: 1 },
    ],
    { duration: target ? 980 : 760, fill: 'forwards' },
  );
  animation.onfinish = () => {
    slip.remove();
    document
      .querySelector('[data-pocket]')
      ?.animate([{ transform: 'none' }, { transform: 'translateY(4px) scale(1.08, 0.94)' }, { transform: 'none' }], {
        duration: 260,
        easing: 'ease-out',
      });
  };
}
