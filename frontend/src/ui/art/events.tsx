import { INK, range, type Artwork } from './projects';

/* Trois branches ; celle du milieu a cassé, on l'a pansée. */
const mendedBranch = (
  <>
    <g fill="none" strokeWidth="13" strokeLinecap="round">
      <path d="M60 280V24" stroke="#2c63b0" />
      <path d="M60 236c0-44 78-30 78-74M138 162v-22M138 98V24" stroke="#ff7f61" />
      <path d="M138 208c0-34 82-26 82-66V24" stroke="#2f8f6b" />
      <path d="M60 262c60-6 78-20 78-54" stroke="#2f8f6b" />
    </g>
    <g fill="#fffef9" stroke={INK} strokeWidth="6">
      {[
        [60, 262],
        [60, 196],
        [60, 110],
        [60, 38],
        [138, 176],
        [138, 46],
        [220, 128],
        [220, 60],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="13" />
      ))}
    </g>
    <g transform="rotate(-24 138 118)">
      <rect x="80" y="98" width="116" height="40" rx="20" fill="#f2c9a5" stroke={INK} strokeWidth="4" />
      <rect x="116" y="98" width="44" height="40" fill="#fffef9" stroke={INK} strokeWidth="3" />
      {[92, 101, 176, 185].flatMap((x) => [110, 126].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill={INK} />))}
    </g>
  </>
);

/* Un immeuble éveillé, et la lune en trou de serrure. */
const safeNight = (
  <>
    <circle cx="196" cy="80" r="58" fill="#ffd94a" />
    <path d="M196 54a17 17 0 0 1 9 31l8 27h-34l8-27a17 17 0 0 1 9-31z" fill="#152546" />
    <path d="M0 300V160h56v-34h70v54h50v-22h56v40h68v102z" fill="#2c63b0" />
    <g fill="#ffd94a">
      {[
        [14, 176],
        [70, 142],
        [98, 142],
        [98, 172],
        [70, 202],
        [142, 196],
        [190, 176],
        [14, 236],
        [42, 206],
        [98, 232],
        [142, 256],
        [190, 236],
        [246, 214],
        [270, 244],
        [214, 206],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="15" height="19" />
      ))}
    </g>
    <g fill="#152546" opacity="0.55">
      {[
        [42, 176],
        [70, 172],
        [98, 202],
        [70, 232],
        [14, 206],
        [42, 236],
        [142, 226],
        [214, 176],
        [190, 206],
        [214, 236],
        [270, 214],
        [246, 244],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="15" height="19" />
      ))}
    </g>
  </>
);

/* Le livre cité n'est pas sur l'étagère. */
const missingBook = (
  <>
    {[
      [18, 38, 150, '#c93327'],
      [56, 26, 186, '#2c63b0'],
      [82, 34, 168, '#fffef9'],
      [204, 30, 178, '#2f8f6b'],
      [234, 44, 156, '#ff7f61'],
    ].map(([x, w, h, colour]) => (
      <g key={x} stroke={INK} strokeWidth="4">
        <rect x={x} y={250 - Number(h)} width={w} height={h} fill={String(colour)} />
        <path d={`M${x} ${274 - Number(h)}h${w}M${x} ${232}h${w}`} />
      </g>
    ))}
    <rect x="126" y="62" width="68" height="186" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="10 9" />
    <text x="160" y="180" textAnchor="middle" fontFamily="var(--sans)" fontWeight="850" fontSize="76" fill={INK}>
      ?
    </text>
    <path d="M4 256h292" stroke={INK} strokeWidth="13" />
  </>
);

/* Le même mot, barré jusqu'au dernier. */
const struckEffects = (
  <>
    <g fontFamily="var(--code)" fontSize="40" fontWeight="700" fill={INK}>
      {range(6).map((line) => (
        <text key={line} x="22" y={52 + line * 44} textLength="256" opacity={line === 5 ? 1 : 0.55}>
          useEffect(
        </text>
      ))}
    </g>
    <g fill="none" stroke="#c4261d" strokeWidth="11" strokeLinecap="round">
      <path d="M14 42c80-10 180 8 270-6M18 84c90 8 170-10 262 2M12 130c100-12 160 8 274-4M20 172c70 8 190-12 258 4M14 218c90-12 200 6 268-6" />
    </g>
  </>
);

/* Une tasse vue d'en haut, six cuillères : une par stage raconté. */
const sixSpoons = (
  <>
    {range(6).map((spoon) => (
      <g key={spoon} transform={`rotate(${spoon * 60 + 18} 150 150)`} stroke={INK} strokeWidth="3">
        <rect x="146" y="52" width="8" height="30" fill="#fffef9" />
        <ellipse cx="150" cy="34" rx="14" ry="20" fill="#fffef9" />
      </g>
    ))}
    <circle cx="150" cy="150" r="78" fill="#fffef9" stroke={INK} strokeWidth="4" />
    <path d="M206 128c34-10 42 34 10 38" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
    <path d="M206 128c34-10 42 34 10 38" fill="none" stroke="#fffef9" strokeWidth="9" strokeLinecap="round" />
    <circle cx="150" cy="150" r="54" fill="#fffef9" stroke={INK} strokeWidth="4" />
    <circle cx="150" cy="150" r="45" fill="#6b3a26" />
    <path d="M122 142c10-22 44-24 56-4s-10 40-30 34-14-26 2-24" fill="none" stroke="#d9a273" strokeWidth="7" strokeLinecap="round" />
  </>
);

/* « 48 » en blocs qui tombent. */
const GRID = ['#..#..####', '#..#..#..#', '####..####', '...#..#..#', '...#..####'];
const BLOCKS = ['#ffd94a', '#a3dcc3', '#fffef9'];
const fallingBlocks = (
  <g stroke={INK} strokeWidth="3">
    {GRID.flatMap((row, y) =>
      [...row].map((cell, x) =>
        cell === '#' ? (
          <rect key={`${x}-${y}`} x={10 + x * 28} y={132 + y * 28} width="28" height="28" fill={BLOCKS[(x + y * 2) % 3]} />
        ) : null,
      ),
    )}
    {[
      [66, 20],
      [94, 20],
      [94, 48],
      [122, 48],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="28" height="28" fill="#152546" stroke="#fffef9" />
    ))}
    <path d="M80 84v28M122 90v22M206 40v44M234 62v36" stroke="#fffef9" strokeWidth="5" strokeLinecap="round" />
  </g>
);

export const EVENT_ART: Record<string, Artwork> = {
  'atelier-git': { viewBox: '20 10 240 280', drawing: mendedBranch },
  'nuit-du-code-sur': { viewBox: '0 0 300 300', drawing: safeNight },
  'conference-ia': { viewBox: '0 30 300 240', drawing: missingBook },
  'atelier-react': { viewBox: '0 0 300 300', drawing: struckEffects },
  'cafe-stages': { viewBox: '10 6 280 288', drawing: sixSpoons },
  'jeu-48h': { viewBox: '0 6 300 276', drawing: fallingBlocks },
};
