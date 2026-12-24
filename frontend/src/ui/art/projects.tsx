import type { ReactNode } from 'react';

/**
 * Une illustration par projet de démonstration, dessinée comme une affiche à deux ou trois encres.
 * Ce qui n'est pas imprimé laisse voir la couleur du papier.
 */

const INK = 'var(--ink)';

export interface Artwork {
  viewBox: string;
  drawing: ReactNode;
  /** Le dessin a son propre fond : il peut être rogné pour remplir la largeur. */
  bleed?: boolean;
}

const polygon = (points: Array<[number, number]>) => points.map((point) => point.map((n) => n.toFixed(1)).join()).join(' ');
const range = (length: number) => Array.from({ length }, (_, index) => index);

/* Le bâtiment B, ouvert étage par étage : les salles pleines sont prises, les autres laissent voir le papier. */
function FreeRooms() {
  const at = (x: number, y: number, z: number): [number, number] => [200 + (x - y) * 41, 196 + (x + y) * 20.5 - z];
  const block = (x: number, y: number, w: number, d: number, z: number, h: number, [top, left, right]: string[]) => (
    <g key={`${x}-${y}-${z}`} stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <polygon fill={left} points={polygon([at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x, y + d, z + h)])} />
      <polygon fill={right} points={polygon([at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x + w, y, z + h)])} />
      <polygon fill={top} points={polygon([at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h)])} />
    </g>
  );
  const free = new Set(['0-3-1', '1-1-0', '2-2-1', '2-0-0']);
  const taken = ['#2c63b0', '#1c3f78', '#15233d'];
  return (
    <>
      {range(3).map((floor) => {
        const z = floor * 92 - 60;
        return (
          <g key={floor}>
            {block(0, 0, 4, 2.6, z - 8, 8, ['#fffdf2', INK, INK])}
            {[0, 1].flatMap((row) =>
              range(4).map((col) => {
                const y = row * 1.6;
                if (!free.has(`${floor}-${col}-${row}`)) return block(col + 0.06, y + 0.06, 0.88, 0.88, z, 26, taken);
                const [cx, cy] = at(col + 0.5, y + 0.5, z);
                return (
                  <g key={`${col}-${row}`}>
                    <polygon
                      points={polygon([at(col + 0.06, y + 0.06, z), at(col + 0.94, y + 0.06, z), at(col + 0.94, y + 0.94, z), at(col + 0.06, y + 0.94, z)])}
                      fill="#ff7f61"
                      stroke={INK}
                      strokeWidth="2"
                    />
                    <path d={`M${cx} ${cy}V${cy - 34}`} stroke={INK} strokeWidth="3" />
                    <circle cx={cx} cy={cy - 40} r="10" fill="#ff7f61" stroke={INK} strokeWidth="3" />
                    <circle cx={cx} cy={cy - 40} r="3" fill={INK} />
                  </g>
                );
              }),
            )}
          </g>
        );
      })}
    </>
  );
}

/* Une copie de TD, et le stylo rouge qui pose la bonne question. */
const SQL_LINES = ['SELECT e.nom, COUNT(c.id)', 'FROM etudiants e', 'LEFT JOIN copies c ON c.qui = e.id', 'WHERE c.rendue = true', 'GROUP BY e.nom;'];
const correctedQuery = (
  <>
    <rect x="26" y="18" width="348" height="196" fill="#fffef9" stroke={INK} strokeWidth="2.5" />
    <path d="M26 44h348" stroke={INK} strokeWidth="2.5" />
    {[0, 1, 2].map((dot) => (
      <circle key={dot} cx={42 + dot * 15} cy="31" r="4.5" fill={dot ? 'none' : INK} stroke={INK} strokeWidth="2" />
    ))}
    <g fontFamily="var(--code)" fontSize="15" fill={INK}>
      {SQL_LINES.map((line, index) => (
        <text key={line} x="46" y={75 + index * 29} textLength={line.length * 8.6} fontWeight={index === 3 ? 700 : 400}>
          {line}
        </text>
      ))}
    </g>
    <g fill="none" stroke="#c4261d" strokeWidth="4" strokeLinecap="round">
      <path d="M38 158c-6-18 40-24 104-22s112 8 110 24-60 18-122 16-92-6-88-22 34-20 60-20" />
      <path d="M254 158c26 2 40 14 48 40M294 186l9 14 9-14" />
    </g>
    <text x="166" y="244" fontFamily="var(--hand)" fontSize="23" fill="#c4261d" transform="rotate(-4 166 244)">
      et les absents ?
    </text>
  </>
);

/* La bibliothèque vue de dessus, la nuit. La lampe ne montre qu'un côté. */
const SHELVES: Array<[number, number, number, number]> = [
  [24, 24, 120, 24],
  [178, 24, 24, 118],
  [236, 24, 140, 24],
  [24, 82, 24, 120],
  [82, 82, 62, 24],
  [236, 82, 24, 92],
  [294, 82, 82, 24],
  [82, 140, 24, 128],
  [140, 176, 62, 24],
  [294, 140, 24, 96],
  [352, 140, 24, 140],
  [24, 236, 24, 100],
  [140, 312, 96, 24],
  [82, 302, 24, 60],
  [270, 270, 48, 24],
  [270, 328, 106, 24],
];
const SPINES = ['#ff7f61', '#ffd94a', '#a3dcc3', '#f4efe2', '#5b93dd', '#c93327'];
function Shelves({ lit }: { lit: boolean }) {
  return (
    <>
      {SHELVES.map(([x, y, w, h], shelf) => {
        const isWide = w > h;
        const count = Math.floor((isWide ? w : h) / 8);
        return (
          <g key={shelf}>
            <rect x={x} y={y} width={w} height={h} fill={lit ? '#5c3524' : '#22365f'} />
            {range(count).map((book) => {
              const offset = 2 + book * 8;
              const depth = 13 + ((book * 7 + shelf * 5) % 6);
              return (
                <rect
                  key={book}
                  x={isWide ? x + offset : x + 2}
                  y={isWide ? y + 2 : y + offset}
                  width={isWide ? 6 : depth}
                  height={isWide ? depth : 6}
                  fill={lit ? SPINES[(book * 3 + shelf) % SPINES.length] : '#345086'}
                />
              );
            })}
          </g>
        );
      })}
    </>
  );
}
const dungeon = (
  <>
    <defs>
      <clipPath id="lampe">
        <path d="M218 246 60 40Q130-20 262-6L380 60Z" />
      </clipPath>
      <radialGradient id="lueur" gradientUnits="userSpaceOnUse" cx="218" cy="246" r="270">
        <stop offset="0" stopColor="#ffe9a6" />
        <stop offset="0.55" stopColor="#ffc861" />
        <stop offset="1" stopColor="#c9803a" />
      </radialGradient>
    </defs>
    <path d="M0 0h400v380H0z" fill="#101d38" />
    <Shelves lit={false} />
    <g clipPath="url(#lampe)">
      <path d="M0 0h400v300H0z" fill="url(#lueur)" />
      <Shelves lit />
    </g>
    {[
      [62, 218],
      [250, 306],
      [334, 256],
      [122, 288],
      [336, 118],
    ].map(([x, y]) => (
      <g key={x} fill="#ffd94a">
        <ellipse cx={x - 5} cy={y} rx="3" ry="4" />
        <ellipse cx={x + 5} cy={y} rx="3" ry="4" />
      </g>
    ))}
    {/* La personne oubliée : épaules, tête, bras tendu vers la lampe. */}
    <g>
      <path d="M206 262l12-26 12 26z" fill="#ff7f61" />
      <ellipse cx="218" cy="268" rx="23" ry="13" fill="#ff7f61" />
      <circle cx="218" cy="264" r="11" fill="#f4efe2" />
      <path d="M207 264a11 11 0 0 1 22 0q-11-6-22 0z" fill="#0b1426" transform="rotate(180 218 264)" />
      <rect x="213" y="232" width="10" height="12" rx="2" fill="#f4efe2" />
    </g>
  </>
);

/* Une figure de tarot à deux têtes, comme toutes les autres, mais celle-ci calcule. */
const robotHalf = (
  <g>
    <path d="M138 120V96l16 14 16-26 30-14 30 14 16 26 16-14v24z" fill="#ffd94a" />
    <circle cx="200" cy="64" r="7" fill="#c93327" />
    <rect x="150" y="120" width="100" height="64" rx="8" fill="#e8eef7" />
    <path d="M138 138h12v26h-12zM250 138h12v26h-12z" fill="#c93327" />
    <circle cx="178" cy="146" r="11" fill="#fffef9" />
    <circle cx="222" cy="146" r="11" fill="#fffef9" />
    <circle cx="181" cy="147" r="4.5" fill={INK} stroke="none" />
    <circle cx="225" cy="147" r="4.5" fill={INK} stroke="none" />
    <path d="M178 169h44M186 164v10M197 164v10M208 164v10M219 164v10" fill="none" />
    <path d="M112 226c2-26 28-34 60-34h56c32 0 58 8 60 34z" fill="#c93327" />
    <path d="M172 192l28 34 28-34z" fill="#ffd94a" />
    <path d="M126 226c2-12 10-20 24-24M274 226c-2-12-10-20-24-24" fill="none" />
  </g>
);
const robotCard = (
  <>
    <g stroke={INK} strokeWidth="3">
      <rect x="92" y="28" width="216" height="372" rx="16" fill="#2c63b0" transform="rotate(-13 200 420)" />
      <rect x="92" y="28" width="216" height="372" rx="16" fill="#c93327" transform="rotate(11 200 420)" />
      <rect x="92" y="28" width="216" height="372" rx="16" fill="#fffef9" />
      <rect x="110" y="48" width="180" height="332" fill="#f6ecd2" />
      <g strokeWidth="2.5" strokeLinejoin="round">
        <svg x="110" y="48" width="180" height="166" viewBox="110 56 180 166">
          {robotHalf}
        </svg>
        <g transform="rotate(180 200 214)">
          <svg x="110" y="48" width="180" height="166" viewBox="110 56 180 166">
            {robotHalf}
          </svg>
        </g>
      </g>
      <path d="M110 214h180" />
    </g>
    <g fontFamily="var(--sans)" fontWeight="800" fontSize="21" fill={INK} textAnchor="middle">
      <text x="126" y="72">21</text>
      <text x="126" y="72" transform="rotate(180 200 214)">
        21
      </text>
    </g>
  </>
);

/* Le groupe qui part dans le petit jour. */
function Rider({ x, y, scale, colour }: { x: number; y: number; scale: number; colour: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M58-34l86-16v34z" fill="#fff3bf" opacity="0.75" />
      <g stroke={INK} strokeWidth="4">
        <circle cx="-30" cy="0" r="21" />
        <circle cx="34" cy="0" r="21" />
        <path d="M-30 0l14-32h38L2 0zM-16-32L2 0M34 0L20-42h12M-22-36h12" />
      </g>
      <path d="M-14-42 6-72" stroke={colour} strokeWidth="17" />
      <path d="M6-70l24 26" stroke={colour} strokeWidth="8" />
      <path d="M-14-40l20 12-6 26" stroke={INK} strokeWidth="9" />
      <circle cx="16" cy="-92" r="11" fill="#f4d3b5" stroke="none" />
      <path d="M3-94a13 13 0 0 1 26-1z" fill={colour} stroke="none" />
    </g>
  );
}
const morningRide = (
  <>
    <path d="M0 0h400v320H0z" fill="#ff9c86" />
    <circle cx="246" cy="176" r="112" fill="#ffd94a" />
    <path d="M0 118h118M30 134h150M286 86h114M320 102h64" stroke="#fffef9" strokeWidth="7" strokeLinecap="round" />
    {/* La gare et les toits */}
    <path d="M0 212v-54h34v-14h24v26h30v-50l16-20 16 20v50h34v18h44v-30h30v30h46v-46h28v32h40v-22h58v62z" fill="#7a3f63" />
    <circle cx="104" cy="136" r="10" fill="#ffd94a" />
    <path d="M104 130v6l4 3" fill="none" stroke="#7a3f63" strokeWidth="2.5" />
    <path d="M0 206c120-14 270-14 400 0v114H0z" fill="#234f8c" />
    <path d="M-10 262c130-16 290-16 420 0" fill="none" stroke="#fffef9" strokeWidth="5" strokeDasharray="30 22" />
    <Rider x={70} y={232} scale={0.62} colour="#a3dcc3" />
    <Rider x={168} y={246} scale={0.82} colour="#ffd94a" />
    <Rider x={294} y={272} scale={1.08} colour="#c93327" />
  </>
);

/* Planche de botanique : la chair, le noyau, et ce qu'on y a mis. */
const LAYERS: Array<[string, number, number, number, number]> = [
  ['interpréteur', 334, 64, 262, 116],
  ['ordonnanceur', 344, 118, 240, 160],
  ['mémoire', 354, 236, 232, 204],
  ['démarrage', 344, 290, 204, 200],
];
const kernelFruit = (
  <>
    <path d="M176 62c-10-22-4-40 14-52" fill="none" stroke="#5c3524" strokeWidth="8" strokeLinecap="round" />
    <path d="M186 40c26-34 70-32 96-20-20 30-60 40-96 20z" fill="#2f8f6b" />
    <path d="M190 40c30-4 54-10 84-19" fill="none" stroke={INK} strokeWidth="2" />
    <path d="M176 58C100 34 28 92 32 184s70 142 148 140 142-60 138-146S252 34 176 58z" fill="#ff7f61" />
    <path d="M178 76C110 56 50 104 52 184s60 122 126 120 122-50 120-124S246 60 178 76z" fill="#ffc46b" />
    {range(32).map((ray) => {
      const angle = (ray / 32) * Math.PI * 2;
      const far = ray % 2 ? 98 : 108;
      return (
        <path
          key={ray}
          d={`M${175 + Math.cos(angle) * 72} ${188 + Math.sin(angle) * 72}L${175 + Math.cos(angle) * far} ${188 + Math.sin(angle) * far}`}
          stroke="#ff7f61"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    })}
    <path d="M175 122c40-2 62 28 62 66s-28 68-62 68-62-30-62-68 22-64 62-66z" fill="#7b3f2b" />
    <g fill="#ffd94a">
      {[158, 175, 192].flatMap((at) => [
        <rect key={`h${at}`} x={at - 4} y="146" width="8" height="84" />,
        <rect key={`v${at}`} x="133" y={at + 9} width="84" height="8" />,
      ])}
    </g>
    <rect x="145" y="158" width="60" height="60" rx="4" fill={INK} />
    <circle cx="156" cy="169" r="4" fill="#ffd94a" />
    <path d="M160 200h30M160 190h18" stroke="#ffd94a" strokeWidth="4" />
    {LAYERS.map(([name, x, y, toX, toY]) => (
      <g key={name}>
        <path d={`M${toX} ${toY}L${x - 18} ${y}h12`} fill="none" stroke={INK} strokeWidth="2" />
        <circle cx={toX} cy={toY} r="4" fill={INK} />
        <text x={x - 2} y={y + 5} fontFamily="var(--sans)" fontSize="15" fontWeight="600" fill={INK}>
          {name}
        </text>
      </g>
    ))}
  </>
);

/* Des sujets scannés de travers, et la loupe qui tombe sur le bon exercice. */
const page = (x: number, y: number, angle: number, fill: string) => (
  <g key={x} transform={`rotate(${angle} ${x + 60} ${y + 80})`}>
    <rect x={x} y={y} width="124" height="164" fill={fill} stroke={INK} strokeWidth="2.5" />
    <path d={`M${x + 14} ${y + 22}h52`} stroke={INK} strokeWidth="7" />
    {range(8).map((line) => (
      <path key={line} d={`M${x + 14} ${y + 42 + line * 14}h${96 - ((line * 37) % 44)}`} stroke={INK} strokeWidth="3" opacity="0.6" />
    ))}
  </g>
);
const oldExams = (
  <>
    {page(26, 44, -12, '#f6ecd2')}
    {page(250, 34, 14, '#fffef9')}
    {page(130, 26, -3, '#fffef9')}
    <path d="M262 198l58 62" stroke={INK} strokeWidth="20" strokeLinecap="round" />
    <path d="M272 208l46 50" stroke="#ff7f61" strokeWidth="11" strokeLinecap="round" />
    <circle cx="212" cy="140" r="76" fill="#fffef9" stroke={INK} strokeWidth="9" />
    <path d="M152 176h120" stroke="#ffd94a" strokeWidth="26" />
    <g fill="none" stroke={INK} strokeWidth="4">
      <path d="M212 96l-34 28M212 96l34 28M178 124l-16 22M178 124l16 22" />
    </g>
    <g fill="#ff7f61" stroke={INK} strokeWidth="3">
      {[
        [212, 94],
        [178, 122],
        [246, 122],
        [161, 146],
        [195, 146],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="10" />
      ))}
    </g>
    <text x="212" y="183" textAnchor="middle" fontFamily="var(--sans)" fontWeight="750" fontSize="19" fill={INK}>
      arbre AVL
    </text>
  </>
);

/* Le pavillon, et la portée qui en sort. */
function BrassBand() {
  const line = (index: number) => {
    const spread = index - 2;
    return `M${128 + spread * 9} ${236 + spread * 15}C${210 + spread * 14} ${190 + spread * 22} ${250 + spread * 12} ${110 + spread * 26} ${420} ${70 + spread * 30}`;
  };
  const note = (x: number, y: number, tail: number, colour: string) => (
    <g key={x} fill={colour}>
      <ellipse cx={x} cy={y} rx="15" ry="11" transform={`rotate(-24 ${x} ${y})`} />
      <path d={`M${x + 11} ${y - 4}V${y - tail}`} stroke={colour} strokeWidth="5" />
    </g>
  );
  return (
    <>
      <g fill="none" stroke="#fffef9" strokeWidth="3.5">
        {range(5).map((index) => (
          <path key={index} d={line(index)} />
        ))}
      </g>
      {note(222, 178, 66, '#ffd94a')}
      {note(272, 146, 62, '#ffd94a')}
      <path d="M233 114l50-30" stroke="#ffd94a" strokeWidth="12" />
      {note(318, 128, 64, '#fffef9')}
      {note(362, 74, 56, '#a3dcc3')}
      <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
        <g fill="none">
          <path d="M96 268C60 300 36 330 34 366s34 44 62 30 30-52 4-62-60 8-86 34" strokeWidth="25" />
          <path d="M96 268C60 300 36 330 34 366s34 44 62 30 30-52 4-62-60 8-86 34" stroke="#ffd94a" strokeWidth="17" />
        </g>
        <path d="M58 322c20-34 32-56 34-112 0-8 8-10 13-4l58 72c5 6 2 13-6 13-44 4-62 18-78 50z" fill="#ffd94a" strokeWidth="4" />
        <ellipse cx="131" cy="246" rx="16" ry="54" transform="rotate(-39 131 246)" fill="#b8801c" strokeWidth="4" />
        {[0, 1, 2].map((valve) => (
          <g key={valve} transform={`translate(${72 + valve * 24} ${352 + valve * 3})`} strokeWidth="4">
            <rect x="-8" y="0" width="16" height="42" rx="3" fill="#fffef9" />
            <path d="M0 0v-14" />
            <path d="M-8-16H8" strokeWidth="7" />
          </g>
        ))}
      </g>
    </>
  );
}

export const PROJECT_ART: Record<string, Artwork> = {
  'salles-libres': { viewBox: '72 -14 312 424', drawing: <FreeRooms /> },
  'correcteur-sql': { viewBox: '14 6 372 256', drawing: correctedQuery },
  'donjon-bu': { viewBox: '0 0 400 340', drawing: dungeon, bleed: true },
  'tarot-solo': { viewBox: '40 6 320 300', drawing: robotCard },
  velobus: { viewBox: '0 20 400 300', drawing: morningRide, bleed: true },
  'mini-noyau': { viewBox: '20 0 440 336', drawing: kernelFruit },
  'annales-cherchables': { viewBox: '6 14 388 262', drawing: oldExams },
  'partitions-fanfare': { viewBox: '0 0 400 420', drawing: <BrassBand /> },
};

/** Dessin d'une affiche créée ici : des formes de papier découpé tirées de son identifiant, toujours les mêmes. */
export function cutOut(id: string): Artwork {
  let seed = [...id].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
  const next = (max: number) => {
    seed = (seed * 1_103_515_245 + 12_345) >>> 0;
    return (seed >>> 16) % max;
  };
  const colours = ['#e2553a', '#2c63b0', '#86b6ee', '#2f8f6b', INK];
  const first = next(colours.length);
  return {
    viewBox: '0 0 400 200',
    drawing: range(8).map((index) => {
      const x = (index % 4) * 100;
      const y = Math.floor(index / 4) * 100;
      const colour = colours[(first + index + next(2)) % colours.length];
      const turn = `rotate(${next(4) * 90} ${x + 50} ${y + 50})`;
      const shapes = [
        <path d={`M${x} ${y}h100v100z`} />,
        <path d={`M${x} ${y}a100 100 0 0 1 100 100H${x}z`} />,
        <circle cx={x + 50} cy={y + 50} r="44" />,
        <path d={`M${x} ${y}h50v100h-50zM${x + 50} ${y + 50}a50 50 0 0 1 50 50h-50z`} />,
        <path d={`M${x} ${y + 100}a50 50 0 0 1 100 0zM${x} ${y + 50}a50 50 0 0 1 100 0z`} />,
      ];
      return (
        <g key={index} fill={colour} transform={turn}>
          {shapes[next(shapes.length)]}
        </g>
      );
    }),
  };
}

export { INK, polygon, range };
