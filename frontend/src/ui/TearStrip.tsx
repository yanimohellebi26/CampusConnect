import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { flyToPocket } from './flight';

/** Au-delà, les languettes ne tiennent plus sur la plus large des affiches. */
const MAX_TABS = 14;
/** Souches des places déjà prises, à gauche quand il reste peu de languettes. */
const STUBS_BEFORE = 1;
/** Distance à tirer avant que le papier cède. */
const BREAK_PX = 58;

interface TearStripProps {
  /** Texte de chaque languette : « je viens ». */
  label: string;
  /** Une languette par place, celle qu'on a prise comprise. */
  slots: number;
  taken: boolean;
  /** Ce que fait le bouton, places comprises, pour les lecteurs d'écran. */
  description: string;
  onTear: () => unknown;
  /** Deux ou trois languettes seulement, serrées à droite d'une petite annonce. */
  compact?: boolean;
}

/**
 * Les languettes à détacher au bas d'une affiche : un seul bouton, une languette par place restante.
 * Un clic ou la touche Entrée suffisent ; à la souris, on peut aussi tirer dessus jusqu'à ce qu'elle cède.
 */
export function TearStrip({ label, slots, taken, description, onTear, compact = false }: TearStripProps) {
  const [tornIndex, setTornIndex] = useState<number | null>(null);
  const [pending, setPending] = useState(false);
  const strip = useRef<HTMLButtonElement>(null);
  const pull = useRef<{ tab: HTMLElement; index: number; x: number; y: number } | null>(null);
  const wasDragged = useRef(false);
  /** Languette sous la souris à l'appui : la capture du pointeur la masque ensuite au clic. */
  const pressed = useRef(-1);

  if (slots < 1) return null;
  const count = Math.min(slots, MAX_TABS);
  const first = slots < 4 ? STUBS_BEFORE : 0;
  const total = compact ? count + 2 : MAX_TABS;
  const isTorn = taken || pending;
  const gap = tornIndex ?? first + Math.min(1, count - 1);
  const isGone = (index: number) => index < first || index >= first + count || (isTorn && index === gap);
  const allTabs = () => [...(strip.current?.querySelectorAll<HTMLElement>('.tab') ?? [])];
  const aimedAt = (target: EventTarget) => allTabs().indexOf((target as HTMLElement).closest<HTMLElement>('.tab')!);

  async function tear(index: number, offset?: { x: number; y: number }) {
    const tab = allTabs()[index];
    // La languette suit la main : on mesure sa place d'origine, sans le déplacement en cours.
    tab.style.transform = '';
    const { backgroundColor, color } = getComputedStyle(tab);
    flyToPocket({ from: tab.getBoundingClientRect(), label, sheet: backgroundColor, ink: color, offset });
    setTornIndex(index);
    setPending(true);
    try {
      await onTear();
    } catch {
      // L'affiche montre l'erreur ; la languette reprend sa place.
    }
    setPending(false);
  }

  function onClick(event: MouseEvent) {
    if (wasDragged.current) {
      wasDragged.current = false;
      return;
    }
    if (isTorn) return;
    // Au clavier ou sur une souche, aucune languette n'est visée : on prend la première.
    const aimed = pressed.current === -1 ? aimedAt(event.target) : pressed.current;
    pressed.current = -1;
    void tear(aimed === -1 || isGone(aimed) ? first : aimed);
  }

  function onPointerDown(event: PointerEvent) {
    wasDragged.current = false;
    pressed.current = -1;
    // Au doigt, tirer vers le bas fait défiler la page : là, un appui suffit.
    if (isTorn || event.pointerType === 'touch' || event.button !== 0) return;
    const index = aimedAt(event.target);
    if (index === -1 || isGone(index)) return;
    pressed.current = index;
    pull.current = { tab: allTabs()[index], index, x: event.clientX, y: event.clientY };
    strip.current?.setPointerCapture?.(event.pointerId);
  }

  function onPointerMove(event: PointerEvent) {
    if (!pull.current) return;
    const { tab, index, x, y } = pull.current;
    const dx = event.clientX - x;
    const dy = Math.max(0, event.clientY - y);
    if (Math.hypot(dx, dy) > 5) wasDragged.current = true;
    if (Math.hypot(dx, dy) > BREAK_PX) {
      pull.current = null;
      void tear(index, { x: dx, y: dy });
      return;
    }
    // Le papier résiste : il suit la main à moitié et pivote autour du coin qui tient encore.
    tab.style.transformOrigin = dx > 0 ? '100% 0' : '0 0';
    tab.style.transition = 'none';
    tab.style.transform = `translateY(${dy * 0.22}px) rotate(${-dx * 0.32}deg) scaleY(${1 + dy * 0.0012})`;
  }

  function release() {
    if (!pull.current) return;
    const { tab } = pull.current;
    tab.style.transition = '';
    tab.style.transform = '';
    pull.current = null;
  }

  return (
    <button
      ref={strip}
      type="button"
      className={compact ? 'strip strip--compact' : 'strip'}
      // aria-disabled garde le focus ; on annule depuis l'affiche, pas depuis la bande.
      aria-disabled={taken}
      aria-label={taken ? `${label} : languette prise` : description}
      onClick={onClick}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <span className="strip__tabs" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={isGone(index) ? 'tab tab--gone' : 'tab'}>
            <span className="tab__text">{label}</span>
          </span>
        ))}
      </span>
    </button>
  );
}

/** Les mêmes languettes, sans bouton : l'aperçu d'une affiche en cours d'écriture. */
export function TabsPreview({ label, slots }: { label: string; slots: number }) {
  if (slots < 1) return null;
  const count = Math.min(slots, MAX_TABS);
  const first = slots < 4 ? STUBS_BEFORE : 0;
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip__tabs">
        {Array.from({ length: MAX_TABS }, (_, index) => (
          <span key={index} className={index < first || index >= first + count ? 'tab tab--gone' : 'tab'}>
            <span className="tab__text">{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
