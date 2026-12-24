import { EVENT_ART } from './events';
import { cutOut, PROJECT_ART, type Artwork } from './projects';

const artwork = (id: string): Artwork => PROJECT_ART[id] ?? EVENT_ART[id] ?? cutOut(id);

/** L'illustration d'une affiche. Celles créées ici reçoivent un découpage tiré de leur identifiant. */
export function Art({ id, className = '' }: { id: string; className?: string }) {
  const { viewBox, drawing, bleed } = artwork(id);
  return (
    <svg
      className={`art ${className}`}
      viewBox={viewBox}
      preserveAspectRatio={bleed ? 'xMidYMid slice' : undefined}
      aria-hidden="true"
      focusable="false"
    >
      {drawing}
    </svg>
  );
}
