import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { demoOffers, demoResources, demoReviews } from '../campus/demo';
import { useKeptOffers } from '../campus/kept';
import { useEvents, useProjects } from '../campus/queries';
import type { CampusEvent, Project } from '../campus/types';
import { longDate } from '../lib/format';
import { useAssistant } from '../ui/Assistant';
import { PageHead, Loaded } from '../ui/parts';
import { Poster, type Paper } from '../ui/Poster';
import { eventItem, OfferPoster, projectItem, ReviewPoster } from '../ui/posters';
import { Wall, type WallItem } from '../ui/Wall';

function Slip({ to, title, paper, children }: { to: string; title: string; paper: Paper; children: ReactNode }) {
  return (
    <Link className={`slip poster--${paper}`} to={to}>
      <span className="slip__title">{title}</span>
      <span className="small">{children}</span>
    </Link>
  );
}

/** Ce que la personne a pris au panneau, et ce qui l'attend. */
function Pocket({ projects, events }: { projects: Project[]; events: CampusEvent[] }) {
  const kept = useKeptOffers((state) => state.ids);
  const offers = demoOffers().filter((offer) => kept.includes(offer.id));
  const applied = projects.filter((project) => project.myApplication?.status === 'PENDING');
  const joined = events.filter((event) => event.isRegistered);
  const waiting = projects.flatMap((project) => {
    const count = project.applications.filter((application) => application.status === 'PENDING').length;
    return project.isMine && count > 0 ? [{ project, count }] : [];
  });
  const isEmpty = offers.length + applied.length + joined.length + waiting.length === 0;

  return (
    <section className="board__pocket" aria-labelledby="languettes">
      <h2 className="mid" id="languettes">
        Vos languettes
      </h2>
      {isEmpty && (
        <p className="muted">Aucune pour l’instant. Arrachez-en une au bas d’une affiche, elle arrivera ici.</p>
      )}
      <div className="pocket">
        {waiting.map(({ project, count }) => (
          <Slip key={project.id} to={`/projects/${project.id}`} title={project.title} paper="paper">
            {count > 1 ? `${count} candidatures à lire` : 'Une candidature à lire'}
          </Slip>
        ))}
        {joined.map((event) => (
          <Slip key={event.id} to={`/events#${event.id}`} title={event.title} paper="sky">
            {longDate(event.startsAt)}, {event.location}
          </Slip>
        ))}
        {applied.map((project) => (
          <Slip key={project.id} to={`/projects/${project.id}`} title={project.title} paper="paper">
            candidature envoyée
          </Slip>
        ))}
        {offers.map((offer) => (
          <Slip key={offer.id} to={`/annonces#${offer.id}`} title={offer.title} paper="rose">
            {offer.company}, {offer.city}
          </Slip>
        ))}
      </div>
    </section>
  );
}

function SearchPoster() {
  const open = useAssistant((state) => state.open);
  return (
    <Poster id="je-cherche" paper="paper">
      <h2 className="poster__title">Je cherche…</h2>
      <p>Une équipe, un atelier, une fiche avant l’examen : décrivez-le, on vous sort les bonnes affiches.</p>
      <button type="button" className="btn" style={{ justifySelf: 'start' }} onClick={open}>
        Décrire ce que je cherche
      </button>
    </Poster>
  );
}

function boardItems(projects: Project[], events: CampusEvent[]): WallItem[] {
  const open = projects.filter((project) => !project.isMine && !project.done && project.openPlaces > 0);
  const [firstOffer, secondOffer] = demoOffers();
  const review = demoReviews()[0];
  const sheet = demoResources()[2];
  const items: Array<WallItem | undefined> = [
    open[0] && projectItem(open[0]),
    events[0] && eventItem(events[0]),
    { key: 'je-cherche', weight: 3, node: <SearchPoster /> },
    { key: firstOffer.id, weight: 4, node: <OfferPoster offer={firstOffer} paper="rose" /> },
    open[1] && projectItem(open[1]),
    events[1] && eventItem(events[1]),
    { key: review.id, weight: 3, node: <ReviewPoster review={review} /> },
    {
      key: sheet.id,
      weight: 2,
      node: (
        <Poster id={sheet.id} paper="sky">
          <p className="room">
            {sheet.subject}, {sheet.year}
          </p>
          <h2 className="poster__title poster__title--calm">
            <Link className="poster__link" to={`/resources#${sheet.id}`}>
              {sheet.title}
            </Link>
          </h2>
          <p>{sheet.points[2]}</p>
        </Poster>
      ),
    },
    ...open.slice(2, 4).map(projectItem),
    { key: secondOffer.id, weight: 4, node: <OfferPoster offer={secondOffer} paper="paper" /> },
    events[2] && eventItem(events[2]),
  ];
  return items.filter((item): item is WallItem => Boolean(item));
}

export function Board() {
  const projects = useProjects();
  const events = useEvents();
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
            <Pocket {...data} />
            <Wall items={boardItems(data.projects, data.events)} />
          </>
        )}
      </Loaded>
    </>
  );
}
