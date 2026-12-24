import type { Offer } from '../campus/demo';
import { plural } from '../lib/format';

type Point = [longitude: number, latitude: number];

/** Contour simplifié, relevé à la main : une soixantaine de caps, d'embouchures et de frontières. */
const MAINLAND: Point[] = [
  [2.54, 51.09], [3.2, 50.75], [3.65, 50.35], [4.2, 50.05], [4.85, 50.15], [4.9, 49.8], [5.8, 49.55], [6.4, 49.45],
  [7.0, 49.15], [8.2, 48.97], [7.8, 48.4], [7.58, 47.6], [7.0, 47.45], [6.9, 47.2], [6.1, 46.55], [6.1, 46.2],
  [6.8, 46.4], [7.04, 45.92], [6.85, 45.5], [7.1, 45.2], [6.65, 45.1], [7.0, 44.7], [6.9, 44.35], [7.65, 44.15],
  [7.5, 43.78], [6.95, 43.45], [6.6, 43.15], [5.95, 43.08], [5.35, 43.25], [4.8, 43.4], [4.2, 43.45], [3.6, 43.35],
  [3.1, 43.1], [3.05, 42.5], [2.0, 42.4], [1.4, 42.6], [0.7, 42.8], [-0.3, 42.8], [-1.4, 43.05], [-1.78, 43.37],
  [-1.45, 43.6], [-1.25, 44.6], [-1.1, 45.5], [-1.2, 46.0], [-1.8, 46.5], [-2.1, 46.9], [-2.2, 47.25], [-2.9, 47.5],
  [-4.1, 47.85], [-4.7, 48.05], [-4.3, 48.3], [-4.75, 48.45], [-3.9, 48.7], [-3.1, 48.85], [-2.6, 48.55], [-1.9, 48.7],
  [-1.45, 48.65], [-1.6, 49.2], [-1.9, 49.7], [-1.25, 49.7], [-1.1, 49.35], [0.1, 49.3], [0.2, 49.7], [1.1, 49.95],
  [1.55, 50.3], [1.6, 50.85],
];
const CORSICA: Point[] = [[9.4, 43.0], [9.55, 42.1], [9.2, 41.38], [8.7, 41.6], [8.6, 42.35], [9.3, 42.7]];
const RIVERS: Point[][] = [
  [[4.2, 44.9], [4.0, 45.8], [4.1, 46.4], [3.1, 47.0], [2.6, 47.7], [1.9, 47.9], [0.7, 47.4], [-0.6, 47.4], [-1.55, 47.22], [-2.2, 47.25]],
  [[6.2, 46.2], [5.6, 45.75], [4.84, 45.76], [4.85, 45.0], [4.75, 44.0], [4.8, 43.4]],
  [[4.7, 47.5], [4.1, 48.3], [2.9, 48.5], [2.35, 48.86], [1.5, 49.1], [1.1, 49.44], [0.2, 49.45]],
  [[0.7, 42.85], [1.44, 43.6], [0.6, 44.2], [-0.57, 44.84], [-1.1, 45.5]],
];
/** Côté du nom, pour que les villes proches ne se couvrent pas. */
const LABELS: Record<string, { x: number; y: number; anchor: 'start' | 'middle' | 'end' }> = {
  Rennes: { x: 14, y: -17, anchor: 'start' },
  Nantes: { x: 14, y: -8, anchor: 'start' },
  Lille: { x: 14, y: -17, anchor: 'start' },
};
const BELOW = { x: 0, y: 17, anchor: 'middle' as const };
const CITIES: Record<string, Point> = {
  Lyon: [4.84, 45.76],
  Rennes: [-1.68, 48.11],
  Lille: [3.06, 50.63],
  Nantes: [-1.55, 47.22],
  Toulouse: [1.44, 43.6],
};

const project = ([longitude, latitude]: Point) => [(longitude + 5.4) * 20.6, (51.5 - latitude) * 30] as const;
const path = (points: Point[]) => `M${points.map((point) => project(point).map((n) => n.toFixed(1)).join(' ')).join('L')}`;

/** Où se trouvent les offres. Chaque ville mène à la première offre qui s'y trouve. */
export function FranceMap({ offers }: { offers: Offer[] }) {
  const cities = Object.keys(CITIES).map((city) => ({ city, offers: offers.filter((offer) => offer.city === city) }));
  return (
    <svg className="map" viewBox="0 -12 330 316" role="group" aria-label="Carte des annonces">
      <path className="map__land" d={`${path(MAINLAND)}Z${path(CORSICA)}Z`} />
      {RIVERS.map((river) => (
        <path key={river[0].join()} className="map__river" d={path(river)} />
      ))}
      {cities.map(({ city, offers: here }) => {
        const [x, y] = project(CITIES[city]);
        const label = LABELS[city] ?? BELOW;
        const pin = (
          <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <circle className="map__hit" r="22" />
            <path className="map__pin" d="M0 0C-3-9-11-13-11-22a11 11 0 0 1 22 0C11-13 3-9 0 0z" />
            <circle className="map__hole" cy="-22" r="4" />
            <text className="map__city" x={label.x} y={label.y} textAnchor={label.anchor}>
              {city}
            </text>
          </g>
        );
        return here.length > 0 ? (
          <a key={city} href={`#${here[0].id}`} aria-label={`${city}, ${plural(here.length, 'annonce')}`}>
            {pin}
          </a>
        ) : (
          <g key={city} className="map__off" aria-hidden="true">
            {pin}
          </g>
        );
      })}
    </svg>
  );
}
