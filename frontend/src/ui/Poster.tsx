import type { CSSProperties, ReactNode } from 'react';
import type { EventCategory, ProjectCategory } from '../campus/types';

export type Paper = 'white' | 'yellow' | 'salmon' | 'mint' | 'red' | 'night';
/** Voix du titre : large, étroit et haut, fin, ou écrit à la main. */
export type Lettering = 'wide' | 'narrow' | 'light' | 'hand';

export interface PosterStyle {
  paper: Paper;
  lettering: Lettering;
  /** Le dessin d'abord, ou le titre d'abord. */
  order: 'art' | 'title';
}

const PROJECT_STYLES: Record<string, PosterStyle> = {
  'salles-libres': { paper: 'yellow', lettering: 'narrow', order: 'title' },
  'correcteur-sql': { paper: 'white', lettering: 'wide', order: 'art' },
  'donjon-bu': { paper: 'night', lettering: 'narrow', order: 'art' },
  'tarot-solo': { paper: 'mint', lettering: 'wide', order: 'title' },
  velobus: { paper: 'salmon', lettering: 'narrow', order: 'art' },
  'mini-noyau': { paper: 'white', lettering: 'light', order: 'art' },
  'annales-cherchables': { paper: 'mint', lettering: 'light', order: 'art' },
  'partitions-fanfare': { paper: 'red', lettering: 'narrow', order: 'art' },
};
const CATEGORY_STYLES: Record<ProjectCategory, PosterStyle> = {
  Web: { paper: 'yellow', lettering: 'wide', order: 'art' },
  IA: { paper: 'white', lettering: 'narrow', order: 'art' },
  Jeux: { paper: 'salmon', lettering: 'narrow', order: 'title' },
  Mobile: { paper: 'mint', lettering: 'wide', order: 'title' },
  Systèmes: { paper: 'white', lettering: 'light', order: 'title' },
};
export const projectStyle = ({ id, category }: { id: string; category: ProjectCategory }) =>
  PROJECT_STYLES[id] ?? CATEGORY_STYLES[category];

const EVENT_PAPERS: Record<string, Paper> = { 'jeu-48h': 'red', 'atelier-react': 'mint' };
const CATEGORY_PAPERS: Record<EventCategory, Paper> = {
  Atelier: 'white',
  Hackathon: 'night',
  Conférence: 'yellow',
  Rencontre: 'salmon',
};
export const eventPaper = ({ id, category }: { id: string; category: EventCategory }) =>
  EVENT_PAPERS[id] ?? CATEGORY_PAPERS[category];

/** Personne n'accroche droit : un angle propre à chaque affiche, toujours le même. */
function crooked(id: string): CSSProperties {
  const hash = [...id].reduce((total, char) => (total * 33 + char.charCodeAt(0)) >>> 0, 5381);
  return { '--tilt': `${((hash % 13) - 6) / 8}deg`, '--pin': `${38 + (hash % 24)}%` } as CSSProperties;
}

interface PosterProps {
  id: string;
  paper: Paper;
  children: ReactNode;
  /** Agrafes aux coins, punaise, adhésif, ou rien. */
  fixing?: 'staples' | 'pin' | 'tape' | 'none';
  /** Les languettes, sous la feuille. */
  strip?: ReactNode;
  className?: string;
}

export function Poster({ id, paper, children, strip, fixing = 'staples', className = '' }: PosterProps) {
  return (
    <article id={id} className={`poster paper--${paper} ${className}`} style={crooked(id)}>
      <div className="poster__sheet">{children}</div>
      {strip}
      {fixing !== 'none' && <span className={`fixing fixing--${fixing}`} aria-hidden="true" />}
    </article>
  );
}

/** Tampon encreur : ce qui est validé. `fresh` le fait tomber sur la feuille. */
export function Stamp({ children, fresh = false }: { children: ReactNode; fresh?: boolean }) {
  return <span className={fresh ? 'stamp stamp--fresh' : 'stamp'}>{children}</span>;
}
