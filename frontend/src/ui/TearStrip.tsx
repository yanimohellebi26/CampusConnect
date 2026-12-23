import { useRef, useState, type MouseEvent } from 'react';

/** Au-delà, les languettes ne tiennent plus sur la plus large des affiches. */
const MAX_TABS = 14;
/** Souches des places déjà prises, à gauche quand il reste peu de languettes. */
const STUBS_BEFORE = 1;

/** Durée de la chute, à attendre avant de changer de page. */
const TEAR_MS = 480;

/** Laisse voir la languette se détacher, sauf si l'on a demandé moins d'animations. */
export const afterTear = () =>
  new Promise<void>((resolve) =>
    setTimeout(resolve, window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : TEAR_MS),
  );

interface TearStripProps {
  /** Texte de chaque languette : « je viens ». */
  label: string;
  /** Une languette par place, celle qu'on a prise comprise. */
  slots: number;
  taken: boolean;
  /** Ce que fait le bouton, places comprises, pour les lecteurs d'écran. */
  description: string;
  onTear: () => unknown;
}

/** Les languettes à détacher au bas d'une affiche : un seul bouton, une languette par place restante. */
export function TearStrip({ label, slots, taken, description, onTear }: TearStripProps) {
  const [torn, setTorn] = useState<{ index: number; left: number; width: number } | null>(null);
  const [pending, setPending] = useState(false);
  const strip = useRef<HTMLButtonElement>(null);

  if (slots < 1) return null;
  const count = Math.min(slots, MAX_TABS);
  const first = slots < 4 ? STUBS_BEFORE : 0;
  const isTorn = taken || pending;
  const gap = torn?.index ?? first + Math.min(1, count - 1);
  const isGone = (index: number) => index < first || index >= first + count || (isTorn && index === gap);

  async function tear(event: MouseEvent) {
    if (isTorn) return;
    const tabs = [...(strip.current?.querySelectorAll<HTMLElement>('.tab') ?? [])];
    // Au clavier ou sur une souche, aucune languette n'est visée : on prend la première.
    const aimed = tabs.indexOf((event.target as HTMLElement).closest<HTMLElement>('.tab')!);
    const index = aimed === -1 || isGone(aimed) ? first : aimed;
    setTorn({ index, left: tabs[index].offsetLeft, width: tabs[index].offsetWidth });
    setPending(true);
    try {
      await onTear();
    } catch {
      // L'affiche montre l'erreur ; la languette reprend sa place.
    }
    setPending(false);
  }

  return (
    <button
      ref={strip}
      type="button"
      className="strip"
      // aria-disabled garde le focus ; on annule depuis l'affiche, pas depuis la bande.
      aria-disabled={taken}
      aria-label={taken ? `${label} : languette prise` : description}
      onClick={tear}
    >
      <span className="strip__tabs" aria-hidden="true">
        {Array.from({ length: MAX_TABS }, (_, index) => (
          <span key={index} className={isGone(index) ? 'tab tab--gone' : 'tab'}>
            <span className="tab__text">{label}</span>
          </span>
        ))}
      </span>
      {isTorn && torn && (
        <span className="tab tab--falling" aria-hidden="true" style={{ left: torn.left, width: torn.width }}>
          <span className="tab__text">{label}</span>
        </span>
      )}
    </button>
  );
}
