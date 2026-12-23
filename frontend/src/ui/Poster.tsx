import type { CSSProperties, ReactNode } from 'react';
import type { EventCategory, ProjectCategory } from '../campus/types';

export type Paper = 'paper' | 'rose' | 'sky';

export const PROJECT_PAPER: Record<ProjectCategory, Paper> = {
  Web: 'sky',
  IA: 'paper',
  Jeux: 'rose',
  Mobile: 'paper',
  Systèmes: 'sky',
};

export const EVENT_PAPER: Record<EventCategory, Paper> = {
  Atelier: 'paper',
  Hackathon: 'rose',
  Conférence: 'sky',
  Rencontre: 'rose',
};

/** Personne n'agrafe droit : un angle et une agrafe propres à chaque affiche, toujours les mêmes. */
function crooked(id: string): CSSProperties {
  const hash = [...id].reduce((total, char) => (total * 33 + char.charCodeAt(0)) >>> 0, 5381);
  return { '--tilt': `${((hash % 13) - 6) / 10}deg`, '--staple': `${36 + (hash % 26)}%` } as CSSProperties;
}

interface PosterProps {
  id: string;
  paper: Paper;
  children: ReactNode;
  /** Les languettes, sous la feuille. */
  strip?: ReactNode;
  className?: string;
}

export function Poster({ id, paper, children, strip, className = '' }: PosterProps) {
  return (
    <article id={id} className={`poster poster--${paper} ${className}`} style={crooked(id)}>
      <div className="poster__body">{children}</div>
      {strip}
    </article>
  );
}

/** Tampon bleu : ce qui est validé. `fresh` le fait tomber sur la feuille. */
export function Stamp({ children, fresh = false }: { children: ReactNode; fresh?: boolean }) {
  return <span className={fresh ? 'stamp stamp--fresh' : 'stamp'}>{children}</span>;
}
