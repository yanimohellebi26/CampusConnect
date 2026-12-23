/**
 * Les fiches que l'assistant peut citer : projets, événements, fiches de cours et annonces de démonstration.
 * Partagé par la fonction serveur (outils du modèle) et le navigateur (recherche par mots, sans modèle).
 */
import { longDate, plural, shortDate, timeSlot } from '../lib/format';
import { normalize } from '../lib/search';
import { demoEvents, demoOffers, demoProjects, demoResources } from './demo';
import type { CampusEvent, Project } from './types';

export type CardType = 'projet' | 'evenement' | 'cours' | 'annonce';

export interface CatalogCard {
  /** « projet:salles-libres » : le type évite toute confusion entre deux listes. */
  id: string;
  type: CardType;
  title: string;
  /** Une ligne utile sous le titre : places, date, matière. */
  detail: string;
  href: string;
  /** Texte complet, donné au modèle et fouillé par la recherche. */
  text: string;
  facets: { category?: string; technologies?: string[]; year?: string; recruiting?: boolean };
}

interface Lists {
  projects: Project[];
  events: CampusEvent[];
}

/** Sans listes fournies, les fiches de démonstration : les seules que connaît la fonction serveur. */
export function buildCatalog(
  now = new Date(),
  { projects, events }: Lists = { projects: demoProjects(now), events: demoEvents(now) },
): CatalogCard[] {
  return [
    ...projects.map((project): CatalogCard => {
      const places = project.done
        ? 'terminé'
        : project.openPlaces > 0
          ? `cherche ${plural(project.openPlaces, 'personne')}`
          : 'équipe complète';
      return {
        id: `projet:${project.id}`,
        type: 'projet',
        title: project.title,
        detail: `${project.category}, ${places}`,
        href: `/projects/${project.id}`,
        text: `${project.description} Technologies : ${project.technologies.join(', ')}. ${places}.`,
        facets: { category: project.category, technologies: project.technologies, recruiting: project.openPlaces > 0 },
      };
    }),
    ...events.map(
      (event): CatalogCard => ({
        id: `evenement:${event.id}`,
        type: 'evenement',
        title: event.title,
        detail: `${longDate(event.startsAt)}, ${event.location}`,
        href: `/events#${event.id}`,
        text: `${event.description} ${event.category}, ${longDate(event.startsAt)}, ${timeSlot(event.startsAt, event.endsAt)}, ${event.location}. ${plural(event.capacity - event.registered, 'place restante', 'places restantes')}.`,
        facets: { category: event.category },
      }),
    ),
    ...demoResources(now).map(
      (resource): CatalogCard => ({
        id: `cours:${resource.id}`,
        type: 'cours',
        title: resource.title,
        detail: `${resource.subject}, ${resource.year}`,
        href: `/resources#${resource.id}`,
        text: `${resource.kind} de ${resource.subject}, ${resource.year}. ${resource.points.join(' ')}`,
        facets: { category: resource.subject, year: resource.year },
      }),
    ),
    ...demoOffers(now).map(
      (offer): CatalogCard => ({
        id: `annonce:${offer.id}`,
        type: 'annonce',
        title: `${offer.kind} : ${offer.title}`,
        detail: `${offer.company}, ${offer.city}, ${offer.duration}`,
        href: `/annonces#${offer.id}`,
        text: `${offer.description} ${offer.kind} de ${offer.duration} à ${offer.city} chez ${offer.company}, ${offer.pay}. Compétences : ${offer.skills.join(', ')}. Avant le ${shortDate(offer.deadline)}.`,
        facets: { category: offer.kind, technologies: offer.skills },
      }),
    ),
  ];
}

const STOP_WORDS = new Set(
  'a ai ait alors au aucun aussi autre aux avec avoir bien bonjour ca car ce cela ces cet cette ceux chez cherche chercher comme comment connais connait dans de des dire dit dois donc du elle en encore est et etre faire fait faut fiche fiches il ils je jai la le les leur ma mais me merci mes moi mon ne nous on ou par pas peu peut peux plus pour pouvoir pourquoi pres qu quand que quel quelle quelles quels quelque qui quoi sa sais salut sans se ses si son sont sur sympa ta te tes toi ton toujours tous tout toute tres trouver tu un une vais veut veux voir vous voudrais y'.split(
    ' ',
  ),
);

const words = (text: string) =>
  normalize(text)
    .split(/[^a-z0-9+#]+/)
    .filter((word) => word.length > 1 || word === 'c' || word === 'c#');

/** Mots utiles d'une question. Le pluriel simple est retiré pour que « jeux » trouve « jeu ». */
export const keywords = (text: string) =>
  [...new Set(words(text).filter((word) => !STOP_WORDS.has(word)))].map((word) =>
    word.length > 3 ? word.replace(/[sx]$/, '') : word,
  );

const PLURAL_TYPE: Record<CardType, string> = {
  projet: 'projet',
  evenement: 'evenement agenda',
  cours: 'cours revision reviser',
  annonce: 'annonce offre stage alternance',
};

/** Classe les fiches par nombre de mots communs ; un mot du titre compte trois fois. */
export function rankCards(query: string, cards: CatalogCard[]): Array<{ card: CatalogCard; score: number }> {
  const wanted = keywords(query);
  return cards
    .map((card) => {
      const title = keywords(card.title);
      const text = keywords(`${card.detail} ${card.text} ${PLURAL_TYPE[card.type]}`);
      const score = wanted.reduce(
        (total, word) => total + (title.includes(word) ? 3 : 0) + (text.includes(word) ? 1 : 0),
        0,
      );
      return { card, score };
    })
    .sort((a, b) => b.score - a.score);
}

/** Recherche par mots : le repli quand le modèle ne répond pas, et la référence de l'évaluation. */
export function searchByWords(query: string, cards: CatalogCard[], limit = 3): CatalogCard[] {
  return rankCards(query, cards)
    .filter(({ score }) => score > 0)
    .slice(0, limit)
    .map(({ card }) => card);
}
