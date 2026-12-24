import type { ReactNode } from 'react';
import { INK } from './projects';

/** Enseignes des entreprises inventées de la démonstration. */
const SIGNS: Record<string, ReactNode> = {
  'Fluvéo Suivi': (
    <>
      <path d="M8 44h48l-8 12H16z" fill="#2c63b0" />
      <path d="M30 44V10h4v34" fill={INK} />
      <path d="M34 14h14v16H34z" fill="#ffd94a" stroke={INK} strokeWidth="3" />
      <path d="M4 62c8-6 14 0 20-3s12-3 18 0 12 2 18-2" fill="none" stroke={INK} strokeWidth="3" />
    </>
  ),
  'Agriserre Ouest': (
    <>
      <path d="M16 34a12 12 0 0 1 2-24 16 16 0 0 1 29 4 10 10 0 0 1 1 20z" fill="#5b93dd" />
      <path d="M32 60V38" stroke={INK} strokeWidth="4" />
      <path d="M32 52c-14 2-18-6-18-12 10-1 17 3 18 12zM32 48c12 0 17-6 17-11-9-1-16 2-17 11z" fill="#2f8f6b" />
    </>
  ),
  'Kubelin Meubles': (
    <>
      <path d="M6 14h30v13H6zM40 14h18v13H40zM6 31h14v13H6zM24 31h34v13H24zM6 48h30v13H6z" fill="#c93327" />
      <path d="M40 54c8 8 18 4 16-6s-20-18-10-30 14-8 12-14" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  'Quai 47 Logiciels': (
    <>
      <path d="M4 6h56v40H4z" fill={INK} />
      <text x="32" y="38" textAnchor="middle" fontFamily="var(--sans)" fontWeight="850" fontSize="31" fill="#ffd94a">
        47
      </text>
      <path d="M12 46v16M52 46v16" stroke={INK} strokeWidth="6" />
    </>
  ),
  'Atelier Héliotrope': (
    <>
      <path d="M8 60a24 24 0 0 1 48 0z" fill="#ff7f61" />
      <path d="M32 28V8M12 38 0 24M52 38l12-14" stroke="#ff7f61" strokeWidth="6" strokeLinecap="round" />
      <path d="M4 60h56M12 50h40M20 41h24" stroke={INK} strokeWidth="4" />
    </>
  ),
};

export function CompanySign({ company }: { company: string }) {
  return (
    <svg className="sign" viewBox="0 0 64 66" aria-hidden="true">
      {SIGNS[company]}
    </svg>
  );
}
