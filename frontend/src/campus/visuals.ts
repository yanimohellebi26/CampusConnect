/**
 * Images des fiches de démonstration. L'API ne stocke pas d'image : un projet ou un événement
 * créé par un membre n'en a pas, et la mise en page s'en passe.
 */
import credits from '../data/credits.json';

const files = import.meta.glob<string>('../assets/{photos,affiches,petites/*}/*.webp', { eager: true, import: 'default' });

export interface Visual {
  src: string;
  alt: string;
  /** Petite version (480 px de large, 800 pour l'accueil), proposée au navigateur à côté de la grande. */
  srcSet?: string;
}

const ALT: Record<string, string> = Object.fromEntries(credits.map(({ file, alt }) => [file, alt]));

function visual(file: string): Visual | undefined {
  const src = files[`../assets/${file}`];
  if (!src) return undefined;
  const small = files[`../assets/petites/${file}`];
  const [narrow, wide] = file === 'photos/accueil.webp' ? [800, 1400] : file.startsWith('affiches/') ? [480, 640] : [480, 1200];
  return { src, alt: ALT[file] ?? '', srcSet: small && `${small} ${narrow}w, ${src} ${wide}w` };
}

export const projectPhoto = (id: string) => visual(`photos/${id}.webp`);
/** Photo du métier, pour quelques offres seulement. */
export const offerPhoto = (id: string) => visual(`photos/${id}.webp`);
export const eventPoster = (id: string) => visual(`affiches/${id}.webp`);
/** Une des fiches de crédits, avec l'image qu'elle décrit. */
export const creditedFile = (file: string) => visual(file)?.src;
export const HOME_PHOTO = visual('photos/accueil.webp');
export const LOGIN_PHOTO = visual('photos/entree.webp');
/** Fond du thème de portfolio « Verre ». */
export const GLASS_PHOTO = visual('photos/verriere.webp');
