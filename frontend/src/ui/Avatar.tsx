import type { ReactNode } from 'react';
import { initials } from '../lib/portfolio';

interface Look {
  wall: string;
  skin: string;
  hair: string;
  top: string;
  /** Derrière la tête, puis devant. */
  back?: ReactNode;
  front: ReactNode;
  extra?: ReactNode;
}

const GLASSES = (
  <g fill="none" stroke="#15233d" strokeWidth="1.6">
    <circle cx="19.5" cy="23.5" r="4" />
    <circle cx="28.5" cy="23.5" r="4" />
    <path d="M23.5 23h1" />
  </g>
);

/** Portraits de papier découpé des personnes inventées. */
const LOOKS: Record<string, Look> = {
  visiteur: {
    wall: '#ffd94a',
    skin: '#f0c19c',
    hair: '#7b3f2b',
    top: '#c93327',
    back: <path d="M12 24c0-12 5-18 12-18s12 6 12 18v12H12z" />,
    front: <path d="M14 22c0-9 4-13 10-13s10 4 10 13c-3-1-6-4-8-8-2 4-7 7-12 8z" />,
  },
  ines: {
    wall: '#a3dcc3',
    skin: '#d99f73',
    hair: '#1d1a26',
    top: '#2c63b0',
    back: (
      <>
        <circle cx="24" cy="6" r="5.5" />
        <circle cx="24" cy="19" r="12" />
      </>
    ),
    front: <path d="M13.5 22c0-8 4-12.5 10.5-12.5S34.5 14 34.5 22c-4-1-7-4-10.5-8-3.5 4-6.5 7-10.5 8z" />,
  },
  malo: {
    wall: '#ff9c86',
    skin: '#f4cfae',
    hair: '#c8702c',
    top: '#15233d',
    front: (
      <>
        <path d="M13 21c-1-9 4-14 11-14s12 5 11 14l-3-5c-5 1-11 1-16 0z" />
        <path d="M14 25c0 10 5 14 10 14s10-4 10-14c-2 5-5 6-10 6s-8-1-10-6z" />
      </>
    ),
  },
  thomas: {
    wall: '#5b93dd',
    skin: '#eec39a',
    hair: '#17161d',
    top: '#fffef9',
    front: <path d="M13 22c-2-10 4-15 11-15s13 4 11 15l-2-6-4 2-3-3-4 3-3-3-3 3z" />,
    extra: GLASSES,
  },
  awa: {
    wall: '#c93327',
    skin: '#7a4a30',
    hair: '#17120f',
    top: '#ffd94a',
    back: (
      <>
        <circle cx="24" cy="17" r="15" />
        <circle cx="12" cy="24" r="6" />
        <circle cx="36" cy="24" r="6" />
      </>
    ),
    front: <path d="M14 20c1-7 5-10 10-10s9 3 10 10c-6-4-14-4-20 0z" />,
  },
  lucas: {
    wall: '#fffef9',
    skin: '#e6b389',
    hair: '#3a2a22',
    top: '#2f8f6b',
    front: (
      <>
        <path d="M13 19c0-8 5-12 11-12s11 4 11 12z" fill="#2c63b0" />
        <path d="M11 18h27v3.5H11z" fill="#1c3f78" />
      </>
    ),
  },
  nora: {
    wall: '#b7d3f2',
    skin: '#d8a37d',
    hair: '#c93327',
    top: '#15233d',
    back: <path d="M10 25C10 12 16 6 24 6s14 6 14 19c0 8-2 14-5 17H15c-3-3-5-9-5-17z" />,
    front: <path d="M13 23c0-9 4-14 11-14s11 5 11 14c-2-5-6-8-11-8s-9 3-11 8z" />,
  },
  jules: {
    wall: '#2f8f6b',
    skin: '#f2c9a5',
    hair: '#e3b23c',
    top: '#ff7f61',
    front: (
      <>
        <circle cx="15" cy="15" r="5" />
        <circle cx="21" cy="10" r="5.5" />
        <circle cx="28" cy="10" r="5.5" />
        <circle cx="33.5" cy="15" r="5" />
        <path d="M14 15h20v3H14z" />
      </>
    ),
    extra: GLASSES,
  },
};

const DISCS = ['#ffd94a', '#a3dcc3', '#ff9c86', '#b7d3f2'];

/** Portrait d'une personne de la démonstration ; pour les autres, leurs initiales. */
export function Avatar({ person, size = 40 }: { person: { id: string; name: string }; size?: number }) {
  const look = LOOKS[person.id];
  if (!look) {
    const hash = [...person.id].reduce((total, char) => total + char.charCodeAt(0), 0);
    return (
      <span
        className="avatar"
        aria-hidden="true"
        style={{ width: size, height: size, fontSize: size * 0.38, background: DISCS[hash % DISCS.length] }}
      >
        {initials(person.name)}
      </span>
    );
  }
  return (
    <svg className="avatar" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" style={{ background: look.wall }}>
      <g fill={look.hair}>{look.back}</g>
      <path d="M6 50c0-9 8-13 18-13s18 4 18 13z" fill={look.top} />
      <path d="M20 30h8v9a4 4 0 0 1-8 0z" fill={look.skin} />
      <ellipse cx="24" cy="23" rx="9.5" ry="11" fill={look.skin} />
      <g fill={look.hair}>{look.front}</g>
      <circle cx="20" cy="23.5" r="1.3" fill="#15233d" />
      <circle cx="28" cy="23.5" r="1.3" fill="#15233d" />
      <path d="M21 28.5c2 1.6 4 1.6 6 0" fill="none" stroke="#15233d" strokeWidth="1.3" strokeLinecap="round" />
      {look.extra}
    </svg>
  );
}
