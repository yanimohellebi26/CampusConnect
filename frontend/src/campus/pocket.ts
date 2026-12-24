import { demoOffers, type Offer } from './demo';
import { useKeptOffers } from './kept';
import { useEvents, useProjects } from './queries';
import type { CampusEvent, Project } from './types';

export interface Pocket {
  /** Projets de la personne qui ont des candidatures à lire. */
  waiting: Array<{ project: Project; count: number }>;
  joined: CampusEvent[];
  applied: Project[];
  offers: Offer[];
  /** Nombre de languettes prises : inscriptions, candidatures, annonces gardées. */
  taken: number;
}

/** Ce que la personne a pris au panneau, et ce qui l'attend. */
export function usePocket(): Pocket {
  const projects = useProjects().data ?? [];
  const events = useEvents().data ?? [];
  const kept = useKeptOffers((state) => state.ids);
  const offers = demoOffers().filter((offer) => kept.includes(offer.id));
  const applied = projects.filter((project) => project.myApplication?.status === 'PENDING');
  const joined = events.filter((event) => event.isRegistered);
  const waiting = projects.flatMap((project) => {
    const count = project.applications.filter((application) => application.status === 'PENDING').length;
    return project.isMine && count > 0 ? [{ project, count }] : [];
  });
  return { waiting, joined, applied, offers, taken: joined.length + applied.length + offers.length };
}
