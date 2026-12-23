import type { ReactNode } from 'react';

/** Images de photocopieuse : noir sur papier, dessinées pour chaque projet de démonstration. */
const DRAWINGS: Record<string, ReactNode> = {
  // Le plan du bâtiment B : les salles noires sont prises, deux restent libres.
  'salles-libres': (
    <>
      <path d="M4 4h312v152H4z" fill="none" stroke="currentColor" strokeWidth="6" />
      <path d="M10 10h66v52H10zM142 10h54v52h-54zM202 10h108v52H202zM10 98h48v52H10zM64 98h92v52H64zM250 98h60v52h-60z" />
      <path d="M82 7v50M136 7v50M162 153v-50M244 153v-50" stroke="currentColor" strokeWidth="6" />
      <path d="M79 62h16M122 62h17M162 98h20M222 98h24" stroke="currentColor" strokeWidth="6" />
      <circle cx="109" cy="34" r="9" />
      <circle cx="203" cy="126" r="9" />
    </>
  ),
  // Une table, une ligne juste, une ligne fausse.
  'correcteur-sql': (
    <>
      <path d="M4 4h312v30H4z" />
      <path
        d="M4 34v122h312V34M4 64h312M4 95h312M4 126h312M94 34v122M206 34v122"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        d="M18 49h52M108 49h70M220 49h40M18 80h36M108 80h84M220 80h66M18 111h58M108 111h48M18 141h44M108 141h76M220 141h50"
        stroke="currentColor"
        strokeWidth="9"
      />
      <path d="M212 100l98 21M310 100l-98 21" stroke="currentColor" strokeWidth="5" />
    </>
  ),
  // Les rayonnages vus de dessus, et quelqu'un entre deux.
  'donjon-bu': (
    <>
      <path d="M0 0h320v160H0z" />
      <path
        d="M22 20h76v18H22zM22 56h40v18H22zM22 92h76v18H22zM22 126h112v16H22zM126 20h18v74h-18zM172 20h58v18h-58zM258 20h40v18h-40zM172 66h18v76h-18zM218 66h80v18h-80zM218 126h34v16h-34zM280 102h18v40h-18z"
        fill="var(--sheet)"
      />
      <path d="M146 112h12v12h-12zM142 126h20v6h-20z" fill="var(--sheet)" />
    </>
  ),
  // Une main de cartes.
  'tarot-solo': (
    <g stroke="var(--sheet)" strokeWidth="4">
      {[-34, -17, 0, 17, 34].map((angle, index) => (
        <g key={angle} transform={`rotate(${angle} 160 250)`}>
          <path d="M124 14h72v128h-72z" />
          {index % 2 === 0 ? (
            <circle cx="160" cy="58" r="17" fill="var(--sheet)" />
          ) : (
            <path d="M160 36l18 22-18 22-18-22z" fill="var(--sheet)" />
          )}
        </g>
      ))}
    </g>
  ),
  // Le trajet, les arrêts, et le groupe qui grossit.
  velobus: (
    <>
      <path d="M6 128h70l40-62h78l34-40h86" fill="none" stroke="currentColor" strokeWidth="9" />
      <g fill="var(--sheet)" stroke="currentColor" strokeWidth="7">
        <circle cx="14" cy="128" r="9" />
        <circle cx="116" cy="66" r="13" />
        <circle cx="194" cy="66" r="18" />
        <circle cx="290" cy="27" r="22" />
      </g>
      <path d="M144 118h170M144 132h110M144 146h150" stroke="currentColor" strokeWidth="4" strokeDasharray="4 7" />
    </>
  ),
  // Des pages de mémoire, occupées ou libres.
  'mini-noyau': (
    <>
      {[...'1101001110100110111000101101001011100110110010'].map((bit, index) => (
        <rect
          key={index}
          x={4 + (index % 12) * 26.5}
          y={4 + Math.floor(index / 12) * 39}
          width="21"
          height="33"
          fill={bit === '1' ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="4"
        />
      ))}
    </>
  ),
  // Une portée, un motif de fanfare.
  'partitions-fanfare': (
    <g transform="translate(0 28)">
      <path d="M0 40h320M0 60h320M0 80h320M0 100h320M0 120h320" stroke="currentColor" strokeWidth="3" />
      {[
        [40, 100],
        [84, 80],
        [128, 90],
        [172, 70],
        [216, 80],
        [260, 60],
      ].map(([x, y]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx="14" ry="10" transform={`rotate(-20 ${x} ${y})`} />
          <path d={`M${x + 12} ${y - 3}V${y - 62}`} stroke="currentColor" strokeWidth="5" />
        </g>
      ))}
      <path d="M94 18l46 10M182 8l46 10" stroke="currentColor" strokeWidth="12" />
      <path d="M300 38v84" stroke="currentColor" strokeWidth="7" />
    </g>
  ),
};

/** Dessin d'un projet créé ici : une trame tirée de son identifiant, toujours la même pour lui. */
function pattern(id: string): ReactNode {
  let seed = [...id].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
  return Array.from({ length: 32 }, (_, index) => {
    seed = (seed * 1_103_515_245 + 12_345) >>> 0;
    const x = (index % 8) * 40;
    const y = Math.floor(index / 8) * 40;
    const shape = (seed >>> 16) % 4;
    if (shape === 0) return null;
    if (shape === 1) return <path key={index} d={`M${x} ${y}h40v40z`} />;
    if (shape === 2) return <circle key={index} cx={x + 20} cy={y + 20} r="15" />;
    return <path key={index} d={`M${x} ${y}h40v40h-40z`} />;
  });
}

export function Motif({ id }: { id: string }) {
  return (
    <svg className="motif" viewBox="0 0 320 160" fill="currentColor" aria-hidden="true">
      {DRAWINGS[id] ?? pattern(id)}
    </svg>
  );
}
