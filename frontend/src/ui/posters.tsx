import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Offer, Resource, Review } from '../campus/demo';
import { useKeptOffers } from '../campus/kept';
import { useAction } from '../campus/queries';
import type { CampusEvent, Project } from '../campus/types';
import { dayNumber, month, plural, shortDate, since, timeSlot, weekday, of } from '../lib/format';
import { Art } from './art/Art';
import { CompanySign } from './art/companies';
import { CourseDiagram } from './art/courses';
import { Avatar } from './Avatar';
import { afterTear } from './flight';
import { eventPaper, Poster, projectStyle, Stamp, type Lettering } from './Poster';
import { TearStrip } from './TearStrip';
import type { WallItem } from './Wall';

const firstParagraph = (text: string) => text.split('\n')[0];

export function Title({ lettering, as: Tag = 'h2', children }: { lettering: Lettering; as?: 'h1' | 'h2' | 'p'; children: ReactNode }) {
  return <Tag className={`title title--${lettering}`}>{children}</Tag>;
}

/** Dessin et titre d'un projet, dans l'ordre que veut son affiche. */
export function ProjectFace({ project, href, heading }: { project: Project; href?: string; heading?: 'h1' | 'h2' | 'p' }) {
  const { lettering, order } = projectStyle(project);
  const title = (
    <Title lettering={lettering} as={heading}>
      {href ? (
        <Link className="poster__link" to={href}>
          {project.title}
        </Link>
      ) : (
        project.title
      )}
    </Title>
  );
  return (
    <>
      {order === 'title' && title}
      <Art id={project.id} className={order === 'art' ? 'art--top' : 'art--inner'} />
      {order === 'art' && title}
    </>
  );
}

export function placesLabel(project: Project): string {
  if (project.done) return `affiché ${since(project.createdAt)}`;
  return project.openPlaces > 0 ? `cherche ${plural(project.openPlaces, 'personne')}` : 'équipe complète';
}

export function ProjectPoster({ project, brief = false }: { project: Project; brief?: boolean }) {
  const navigate = useNavigate();
  const href = `/projects/${project.id}`;
  const applied = project.myApplication?.status === 'PENDING';
  const canApply = !project.isMine && !project.done && (applied || project.myApplication === null);
  const waiting = project.applications.filter((application) => application.status === 'PENDING').length;

  return (
    <Poster
      id={project.id}
      paper={projectStyle(project).paper}
      strip={
        canApply && (
          <TearStrip
            label="je postule"
            slots={project.openPlaces}
            taken={applied}
            description={`Postuler à « ${project.title} », ${plural(project.openPlaces, 'place libre', 'places libres')}`}
            onTear={() => afterTear().then(() => navigate(href, { state: { applying: true } }))}
          />
        )
      }
    >
      <ProjectFace project={project} href={href} />
      {!brief && <p className="poster__text">{firstParagraph(project.description)}</p>}
      <p className="poster__tools">{project.technologies.join(', ')}</p>
      {project.done && <Stamp>terminé</Stamp>}
      {applied && <Stamp>candidature envoyée</Stamp>}
      {project.myApplication?.status === 'ACCEPTED' && !project.done && <Stamp>dans l’équipe</Stamp>}
      {waiting > 0 && (
        <Link className="link" to={href}>
          {waiting > 1 ? `${waiting} personnes veulent vous rejoindre` : 'Une personne veut vous rejoindre'}
        </Link>
      )}
      <div className="poster__foot">
        <span className="byline">
          <Avatar person={project.author} size={30} />
          {project.isMine ? 'Votre projet' : project.author.name}
        </span>
        <span>{placesLabel(project)}</span>
      </div>
    </Poster>
  );
}

export function EventFace({ event, heading = 'h2' }: { event: CampusEvent; heading?: 'h2' | 'p' }) {
  const Heading = heading;
  return (
    <>
      <p className="date">
        <span className="date__day">{dayNumber(event.startsAt)}</span>
        <span className="date__rest">
          {weekday(event.startsAt)}
          <br />
          {month(event.startsAt)}
        </span>
      </p>
      <Art id={event.id} className="event__art" />
      <div className="event__what">
        <Heading className="title title--wide">{event.title}</Heading>
        <p className="room">
          {event.location}
          <br />
          {timeSlot(event.startsAt, event.endsAt)}
        </p>
      </div>
    </>
  );
}

export function EventPoster({ event }: { event: CampusEvent }) {
  const [fresh, setFresh] = useState(false);
  const register = useAction(['events'], (source, id: string) => source.register(id));
  const unregister = useAction(['events'], (source, id: string) => source.unregister(id));
  const remove = useAction(['events'], (source, id: string) => source.deleteEvent(id));
  const left = event.capacity - event.registered;
  const error = register.error ?? unregister.error ?? remove.error;

  return (
    <Poster
      id={event.id}
      className="event"
      paper={eventPaper(event)}
      fixing="pin"
      strip={
        <TearStrip
          label="je viens"
          slots={event.isRegistered ? left + 1 : left}
          taken={event.isRegistered}
          description={`Venir à « ${event.title} », ${plural(left, 'place restante', 'places restantes')}`}
          onTear={() => {
            setFresh(true);
            return register.mutateAsync(event.id);
          }}
        />
      }
    >
      <EventFace event={event} />
      <div className="event__more">
        <p className="poster__text">{event.description}</p>
        {event.isRegistered && (
          <div className="row">
            <Stamp fresh={fresh}>inscrit</Stamp>
            <button
              type="button"
              className="link"
              disabled={unregister.isPending}
              onClick={() => unregister.mutate(event.id)}
            >
              Je ne viens plus
            </button>
          </div>
        )}
        {error && (
          <p className="error" role="alert">
            {error.message}
          </p>
        )}
        <div className="poster__foot">
          <span className="byline">
            <Avatar person={event.organizer} size={30} />
            {event.isMine ? 'Votre événement' : `${event.category}, par ${event.organizer.name}`}
          </span>
          <span>{left > 0 ? plural(left, 'place restante', 'places restantes') : 'complet'}</span>
        </div>
        {event.isMine && (
          <button
            type="button"
            className="link link--alert"
            onClick={() => confirm(`Retirer « ${event.title} » du panneau ?`) && remove.mutate(event.id)}
          >
            Retirer l’affiche
          </button>
        )}
      </div>
    </Poster>
  );
}

/** Une petite annonce sur papier à en-tête : l'entreprise en haut, les conditions en regard. */
export function OfferPoster({ offer }: { offer: Offer }) {
  const kept = useKeptOffers((state) => state.ids.includes(offer.id));
  const toggle = useKeptOffers((state) => state.toggle);
  return (
    <Poster
      id={offer.id}
      className="offer"
      paper="white"
      fixing="tape"
      strip={
        <TearStrip
          compact
          label="je garde"
          slots={offer.posts}
          taken={kept}
          description={`Garder l’annonce « ${offer.title} » chez ${offer.company}`}
          onTear={() => toggle(offer.id)}
        />
      }
    >
      <OfferFace offer={offer} />
      {kept && (
        <div className="row offer__kept">
          <Stamp>gardée</Stamp>
          <button type="button" className="link" onClick={() => toggle(offer.id)}>
            Remettre la languette
          </button>
        </div>
      )}
    </Poster>
  );
}

export function OfferFace({ offer }: { offer: Offer }) {
  return (
    <>
      <p className="offer__head">
        <CompanySign company={offer.company} />
        <span>
          <strong>{offer.company}</strong>
          <br />
          {offer.city}
        </span>
      </p>
      <div className="offer__main">
        <h2 className="title title--light">{offer.title}</h2>
        <p className="poster__text">{offer.description}</p>
        <p className="poster__tools">{offer.skills.join(', ')}</p>
      </div>
      <dl className="offer__terms">
        <div>
          <dt>{offer.kind}</dt>
          <dd>{offer.duration}</dd>
        </div>
        <div>
          <dt>Paie</dt>
          <dd>{offer.pay}</dd>
        </div>
        <div>
          <dt>Postes</dt>
          <dd>{offer.posts}</dd>
        </div>
        <div>
          <dt>Avant le</dt>
          <dd>{shortDate(offer.deadline)}</dd>
        </div>
      </dl>
    </>
  );
}

/** Un papillon collé par quelqu'un qui a fait le stage. */
export function ReviewNote({ review }: { review: Review }) {
  const id = review.author.toLowerCase();
  return (
    <Poster id={review.id} className="note" paper="yellow" fixing="none">
      <h2 className="note__title">{review.company}</h2>
      <p className="note__job">
        {review.position}
        <br />
        {review.period}
      </p>
      <p className="poster__text">{review.text}</p>
      <ul className="note__points">
        <li className="note__good">{review.good}</li>
        <li className="note__bad">{review.bad}</li>
      </ul>
      <p className="byline">
        <Avatar person={{ id, name: review.author }} size={30} />
        {review.author}
      </p>
    </Poster>
  );
}

/** « Fusion : O(n log n) toujours » : le terme passe au surligneur. */
function Point({ text }: { text: string }) {
  const [, term, rest] = /^([^:]{2,30})\s: (.+)$/.exec(text) ?? [];
  return term ? (
    <>
      <mark className="mark">{term}</mark>
      {'\u00a0: '}
      {rest}
    </>
  ) : (
    <>{text}</>
  );
}

export const SUBJECT_COLOURS: Record<string, string> = {
  Algorithmique: 'yellow',
  'Bases de données': 'mint',
  Réseaux: 'salmon',
  Systèmes: 'white',
  Programmation: 'red',
  'Apprentissage automatique': 'salmon',
};

/** Une copie grands carreaux, son intercalaire et son schéma. */
export function CourseSheet({ resource, extract = false }: { resource: Resource; extract?: boolean }) {
  return (
    <article id={resource.id} className="course">
      <p className={`course__tab paper--${SUBJECT_COLOURS[resource.subject] ?? 'white'}`}>
        {resource.subject}, {resource.year}
      </p>
      <div className="course__sheet">
        <h2 className="course__title">
          {extract ? (
            <Link className="poster__link" to={`/resources#${resource.id}`}>
              {resource.title}
            </Link>
          ) : (
            resource.title
          )}
        </h2>
        <CourseDiagram id={resource.id} />
        <ul className="course__points">
          {(extract ? resource.points.slice(1, 3) : resource.points).map((point) => (
            <li key={point}>
              <Point text={point} />
            </li>
          ))}
        </ul>
        <div className="poster__foot">
          <span className="byline">
            <Avatar person={{ id: resource.author.toLowerCase().replace('è', 'e'), name: resource.author }} size={30} />
            {resource.kind} {of(resource.author)}
          </span>
          <span>mise à jour {since(resource.updatedAt)}</span>
        </div>
      </div>
    </article>
  );
}

const WEIGHTS: Record<string, number> = {
  'salles-libres': 10.4,
  'donjon-bu': 5.4,
  'mini-noyau': 4.8,
  'partitions-fanfare': 7.6,
  'annales-cherchables': 4.6,
};

export const projectItem = (project: Project): WallItem => ({
  key: project.id,
  weight: WEIGHTS[project.id] ?? 6,
  node: <ProjectPoster project={project} brief={project.done} />,
});

export const eventItem = (event: CampusEvent): WallItem => ({
  key: event.id,
  weight: 7,
  node: <EventPoster event={event} />,
});
