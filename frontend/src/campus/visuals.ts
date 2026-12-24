/**
 * Images des fiches de démonstration. L'API ne stocke pas d'image : un projet ou un événement
 * créé par un membre n'en a pas, et la mise en page s'en passe.
 */
import credits from '../data/credits.json';

const files = import.meta.glob<string>('../assets/{photos,affiches}/*.webp', { eager: true, import: 'default' });

export interface Visual {
  src: string;
  alt: string;
}

const ALT: Record<string, string> = Object.fromEntries(credits.map(({ file, alt }) => [file, alt]));

function visual(file: string): Visual | undefined {
  const src = files[`../assets/${file}`];
  return src ? { src, alt: ALT[file] ?? '' } : undefined;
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
