import type { ReactNode } from 'react';

/** Un petit schéma par fiche de cours, au stylo bleu et au stylo rouge. */

const BLUE = '#1f4fa8';
const RED = '#c4261d';

const Label = ({ x, y, children, red = false, middle = false }: { x: number; y: number; children: ReactNode; red?: boolean; middle?: boolean }) => (
  <text x={x} y={y} fontFamily="var(--sans)" fontSize="14" fontWeight="600" fill={red ? RED : BLUE} stroke="none" textAnchor={middle ? 'middle' : undefined}>
    {children}
  </text>
);
const Arrow = ({ d, head, red = false }: { d: string; head: string; red?: boolean }) => (
  <g stroke={red ? RED : BLUE}>
    <path d={d} />
    <path d={head} />
  </g>
);
const Node = ({ x, y, children, red = false }: { x: number; y: number; children: ReactNode; red?: boolean }) => (
  <>
    <circle cx={x} cy={y} r="15" stroke={red ? RED : BLUE} fill="#fffef9" />
    <Label x={x} y={y + 5} red={red} middle>
      {children}
    </Label>
  </>
);

const DIAGRAMS: Record<string, { viewBox: string; title: string; drawing: ReactNode }> = {
  'complexite-tris': {
    viewBox: '0 0 260 170',
    title: 'Deux courbes : n² s’envole, n log n monte doucement.',
    drawing: (
      <>
        <Arrow d="M24 150V14" head="M18 24l6-10 6 10" />
        <Arrow d="M24 150h216" head="M230 144l10 6-10 6" />
        <path d="M24 150C70 146 112 116 142 18" stroke={RED} />
        <path d="M24 150C90 138 160 112 226 82" />
        <Label x={150} y={30} red>
          n²
        </Label>
        <Label x={190} y={76}>
          n log n
        </Label>
        <Label x={176} y={167}>
          n éléments
        </Label>
      </>
    ),
  },
  'arbres-avl': {
    viewBox: '0 0 260 170',
    title: 'Une rotation droite : trois nœuds alignés deviennent un arbre équilibré.',
    drawing: (
      <>
        <path d="M92 30 62 76 32 122M196 52l-32 52M196 52l32 52" />
        <Node x={92} y={30} red>
          9
        </Node>
        <Node x={62} y={76}>5</Node>
        <Node x={32} y={122}>2</Node>
        <Node x={196} y={52}>5</Node>
        <Node x={164} y={104}>2</Node>
        <Node x={228} y={104}>9</Node>
        <Arrow d="M104 82c12-12 26-14 40-8" head="M134 64l10 10-14 5" red />
        <Label x={92} y={154} red>
          rotation droite
        </Label>
      </>
    ),
  },
  'jointures-sql': {
    viewBox: '0 0 260 170',
    title: 'Deux ensembles qui se recoupent : LEFT JOIN garde tout celui de gauche.',
    drawing: (
      <>
        <clipPath id="gauche">
          <circle cx="98" cy="78" r="58" />
        </clipPath>
        <g clipPath="url(#gauche)" stroke={BLUE} strokeWidth="1.5" opacity="0.7">
          {Array.from({ length: 17 }, (_, index) => (
            <path key={index} d={`M${index * 14 - 50} 150 ${index * 14 + 40} 10`} />
          ))}
        </g>
        <circle cx="98" cy="78" r="58" />
        <circle cx="164" cy="78" r="58" stroke={RED} />
        <Label x={190} y={82} red middle>
          NULL
        </Label>
        <Label x={130} y={160} middle>
          LEFT JOIN
        </Label>
      </>
    ),
  },
  transactions: {
    viewBox: '0 0 260 170',
    title: 'La transaction A lit 10, B écrit 20, A relit et trouve 20.',
    drawing: (
      <>
        <Label x={8} y={52}>
          A
        </Label>
        <Label x={8} y={122} red>
          B
        </Label>
        <Arrow d="M28 47h214" head="M232 41l10 6-10 6" />
        <Arrow d="M28 117h214" head="M232 111l10 6-10 6" red />
        <path d="M66 38v18M196 38v18" />
        <path d="M130 108v18M130 108 186 60" stroke={RED} strokeDasharray="5 5" />
        <Label x={66} y={28} middle>
          lit 10
        </Label>
        <Label x={196} y={28} middle>
          lit 20 !
        </Label>
        <Label x={130} y={146} red middle>
          écrit 20
        </Label>
      </>
    ),
  },
  'tcp-poignee-de-main': {
    viewBox: '0 0 260 170',
    title: 'Trois messages entre client et serveur : SYN, SYN-ACK, ACK.',
    drawing: (
      <>
        <path d="M44 28v134M216 28v134" />
        <Label x={44} y={18} middle>
          client
        </Label>
        <Label x={216} y={18} middle>
          serveur
        </Label>
        <Arrow d="M46 42l166 22" head="M201 56l11 8-13 4" />
        <Arrow d="M214 82 48 104" head="M61 96l-13 8 12 5" red />
        <Arrow d="M46 122l166 22" head="M201 136l11 8-13 4" />
        <Label x={130} y={44} middle>
          SYN
        </Label>
        <Label x={130} y={86} red middle>
          SYN-ACK
        </Label>
        <Label x={130} y={126} middle>
          ACK
        </Label>
      </>
    ),
  },
  'processus-threads': {
    viewBox: '0 0 260 170',
    title: 'Deux threads, deux verrous : chacun tient l’un et attend l’autre.',
    drawing: (
      <>
        <Node x={130} y={26}>T1</Node>
        <Node x={130} y={140}>T2</Node>
        <rect x="30" y="68" width="34" height="30" />
        <rect x="196" y="68" width="34" height="30" />
        <Label x={47} y={88} middle>
          V1
        </Label>
        <Label x={213} y={88} middle>
          V2
        </Label>
        <Arrow d="M64 70c14-22 30-34 50-40" head="M102 28l12 2-6 11" />
        <Arrow d="M196 98c-14 22-30 34-50 40" head="M158 142l-12-4 8-10" />
        <Arrow d="M146 30c22 6 38 16 50 34" head="M196 51v13l-13-3" red />
        <Arrow d="M114 138c-22-6-38-16-50-34" head="M64 117v-13l13 3" red />
        <Label x={130} y={88} red middle>
          attend
        </Label>
      </>
    ),
  },
  'heritage-java': {
    viewBox: '0 0 260 170',
    title: 'Canard hérite d’Animal et réalise les interfaces Nage et Vole.',
    drawing: (
      <>
        <rect x="20" y="14" width="88" height="34" />
        <rect x="86" y="116" width="88" height="34" />
        <rect x="146" y="14" width="46" height="34" stroke={RED} strokeDasharray="5 4" />
        <rect x="204" y="14" width="46" height="34" stroke={RED} strokeDasharray="5 4" />
        <Label x={64} y={36} middle>
          Animal
        </Label>
        <Label x={130} y={138} middle>
          Canard
        </Label>
        <Label x={169} y={36} red middle>
          Nage
        </Label>
        <Label x={227} y={36} red middle>
          Vole
        </Label>
        <Arrow d="M116 114 72 54" head="M70 68l2-14 12 8" />
        <Arrow d="M138 114l28-60" head="M154 62l12-8 2 14" red />
        <Arrow d="M156 114l62-58" head="M204 58l14-2-3 14" red />
      </>
    ),
  },
  'evaluer-modele': {
    viewBox: '0 0 260 170',
    title: 'Matrice de confusion : la colonne donne la précision, la ligne le rappel.',
    drawing: (
      <>
        <path d="M84 40h132v96H84zM150 40v96M84 88h132" />
        <rect x="78" y="32" width="68" height="112" rx="16" stroke={RED} />
        <rect x="74" y="44" width="150" height="38" rx="16" stroke={RED} strokeDasharray="6 5" />
        <Label x={116} y={69} middle>
          VP
        </Label>
        <Label x={184} y={69} middle>
          FN
        </Label>
        <Label x={116} y={117} middle>
          FP
        </Label>
        <Label x={184} y={117} middle>
          VN
        </Label>
        <Label x={112} y={162} red middle>
          précision
        </Label>
        <Label x={8} y={69} red>
          rappel
        </Label>
      </>
    ),
  },
};

export function CourseDiagram({ id }: { id: string }) {
  const diagram = DIAGRAMS[id];
  if (!diagram) return null;
  return (
    <svg className="diagram" viewBox={diagram.viewBox} role="img" aria-label={diagram.title}>
      <g fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {diagram.drawing}
      </g>
    </svg>
  );
}
