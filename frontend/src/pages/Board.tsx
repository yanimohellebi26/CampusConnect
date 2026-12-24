import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { demoOffers, demoResources, demoReviews } from '../campus/demo';
import { usePocket, type Pocket as PocketContent } from '../campus/pocket';
import { useEvents, useProjects } from '../campus/queries';
import type { CampusEvent, Project } from '../campus/types';
import { longDate } from '../lib/format';
import { useAssistant } from '../ui/Assistant';
import { PageHead, Loaded } from '../ui/parts';
import { eventPaper, projectStyle, type Paper } from '../ui/Poster';
import { CourseSheet, eventItem, OfferPoster, projectItem, ReviewNote } from '../ui/posters';
import { Wall, type WallItem } from '../ui/Wall';

function Slip({ to, title, paper, children }: { to: string; title: string; paper: Paper; children: ReactNode }) {
  return (
    <li>
      <Link className={`slip paper--${paper}`} to={to}>
        <span className="slip__title">{title}</span>
        <span className="small">{children}</span>
      </Link>
    </li>
  );
}

function Pocket({ waiting, joined, applied, offers, taken }: PocketContent) {
  return (
    <section className="pocket" id="languettes" aria-labelledby="languettes-titre">
      <h2 className="mid" id="languettes-titre">
        Vos languettes
      </h2>
      {taken === 0 && (
        <p className="pocket__hint">Arrachez une languette au bas d’une affiche : d’un clic, ou en tirant dessus.</p>
      )}
      <ul className="pocket__slips">
        {waiting.map(({ project, count }) => (
          <Slip
            key={project.id}
            to={`/projects/${project.id}`}
            title={project.title}
            paper={projectStyle(project).paper}
          >
            {count > 1 ? `${count} candidatures à lire` : 'Une candidature à lire'}
          </Slip>
        ))}
        {joined.map((event) => (
          <Slip key={event.id} to={`/events#${event.id}`} title={event.title} paper={eventPaper(event)}>
            {longDate(event.startsAt)}, {event.location}
          </Slip>
        ))}
        {applied.map((project) => (
          <Slip
            key={project.id}
            to={`/projects/${project.id}`}
            title={project.title}
            paper={projectStyle(project).paper}
          >
            candidature envoyée
          </Slip>
        ))}
        {offers.map((offer) => (
          <Slip key={offer.id} to={`/annonces#${offer.id}`} title={offer.title} paper="white">
            {offer.company}, {offer.city}
          </Slip>
        ))}
      </ul>
    </section>
  );
}

function SearchNote() {
  const open = useAssistant((state) => state.open);
  return (
    <button type="button" className="wanted" onClick={open}>
      <span className="wanted__title">Je cherche…</span>
      <span>une équipe, un atelier, une fiche avant l’examen. Décrivez-le, on vous sort les bonnes affiches.</span>
    </button>
  );
}

function boardItems(projects: Project[], events: CampusEvent[]): WallItem[] {
  const open = projects.filter((project) => !project.isMine && !project.done && project.openPlaces > 0);
  const firstOffer = demoOffers()[0];
  const review = demoReviews()[1];
  const sheet = demoResources()[2];
  const items: Array<WallItem | undefined> = [
    open[0] && projectItem(open[0]),
    events[0] && eventItem(events[0]),
    { key: 'je-cherche', weight: 1.5, node: <SearchNote /> },
    open[1] && projectItem(open[1]),
    events[1] && eventItem(events[1]),
    { key: sheet.id, weight: 6, node: <CourseSheet resource={sheet} extract /> },
    open[2] && projectItem(open[2]),
    { key: firstOffer.id, weight: 5.4, node: <OfferPoster offer={firstOffer} /> },
    { key: review.id, weight: 2.5, node: <ReviewNote review={review} /> },
    ...open.slice(3, 5).map(projectItem),
  ];
  return items.filter((item): item is WallItem => Boolean(item));
}

export function Board() {
  const projects = useProjects();
  const events = useEvents();
  const pocket = usePocket();
  const query = {
    data: projects.data && events.data && { projects: projects.data, events: events.data },
    error: projects.error ?? events.error,
    refetch: () => Promise.all([projects.refetch(), events.refetch()]),
  };
  return (
    <>
      <PageHead title="Au panneau" />
      <Loaded query={query}>
        {(data) => (
          <>
            <Pocket {...pocket} />
            <Wall items={boardItems(data.projects, data.events)} />
          </>
        )}
      </Loaded>
    </>
  );
}
