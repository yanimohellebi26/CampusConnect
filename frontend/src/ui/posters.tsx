import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Offer, Review } from '../campus/demo';
import { useKeptOffers } from '../campus/kept';
import { useAction } from '../campus/queries';
import type { CampusEvent, Project } from '../campus/types';
import { dayNumber, month, plural, shortDate, since, timeSlot, weekday } from '../lib/format';
import { Motif } from './Motif';
import { EVENT_PAPER, Poster, PROJECT_PAPER, Stamp } from './Poster';
import { afterTear, TearStrip } from './TearStrip';
import type { WallItem } from './Wall';

const firstParagraph = (text: string) => text.split('\n')[0];

export function ProjectPoster({ project, size = 'large' }: { project: Project; size?: 'large' | 'text' | 'small' }) {
  const navigate = useNavigate();
  const href = `/projects/${project.id}`;
  const applied = project.myApplication?.status === 'PENDING';
  const canApply = !project.isMine && !project.done && (applied || project.myApplication === null);
  const waiting = project.applications.filter((application) => application.status === 'PENDING').length;

  return (
    <Poster
      id={project.id}
      paper={PROJECT_PAPER[project.category]}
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
      {size === 'large' && <Motif id={project.id} />}
      <h2 className={size === 'large' ? 'poster__title' : 'poster__title poster__title--calm'}>
        <Link className="poster__link" to={href}>
          {project.title}
        </Link>
      </h2>
      {size !== 'small' && <p className="poster__text">{firstParagraph(project.description)}</p>}
      <p className="poster__meta">{project.technologies.join(', ')}</p>
      {project.done && <Stamp>terminé</Stamp>}
      {applied && <Stamp>candidature envoyée</Stamp>}
      {project.myApplication?.status === 'ACCEPTED' && !project.done && <Stamp>dans l’équipe</Stamp>}
      {waiting > 0 && (
        <Link className="link" to={href}>
          {waiting > 1 ? `${waiting} personnes veulent vous rejoindre` : 'Une personne veut vous rejoindre'}
        </Link>
      )}
      <p className="poster__foot">
        <span>{project.isMine ? 'Votre projet' : project.author.name}</span>
        <span>
          {project.done
            ? `affiché ${since(project.createdAt)}`
            : project.openPlaces > 0
              ? `cherche ${plural(project.openPlaces, 'personne')}`
              : 'équipe complète'}
        </span>
      </p>
    </Poster>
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
      paper={EVENT_PAPER[event.category]}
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
      <div className="date">
        <span className="date__day">{dayNumber(event.startsAt)}</span>
        <span className="date__rest">
          {weekday(event.startsAt)}
          <br />
          {month(event.startsAt)}
        </span>
      </div>
      <h2 className="poster__title poster__title--calm">{event.title}</h2>
      <p className="room">
        {event.location}
        <br />
        {timeSlot(event.startsAt, event.endsAt)}
      </p>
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
      <p className="poster__foot">
        <span>{event.isMine ? 'Votre événement' : `${event.category}, par ${event.organizer.name}`}</span>
        <span>{left > 0 ? plural(left, 'place restante', 'places restantes') : 'complet'}</span>
      </p>
      {event.isMine && (
        <button
          type="button"
          className="link link--alert"
          onClick={() => confirm(`Retirer « ${event.title} » du panneau ?`) && remove.mutate(event.id)}
        >
          Retirer l’affiche
        </button>
      )}
    </Poster>
  );
}

export function OfferPoster({ offer, paper }: { offer: Offer; paper: 'paper' | 'sky' | 'rose' }) {
  const kept = useKeptOffers((state) => state.ids.includes(offer.id));
  const toggle = useKeptOffers((state) => state.toggle);
  return (
    <Poster
      id={offer.id}
      paper={paper}
      strip={
        <TearStrip
          label="je garde"
          slots={offer.posts}
          taken={kept}
          description={`Garder l’annonce « ${offer.title} » chez ${offer.company}`}
          onTear={() => toggle(offer.id)}
        />
      }
    >
      <p className="room">
        {offer.kind}, {offer.duration}
        <br />
        {offer.city}
      </p>
      <h2 className="poster__title poster__title--calm">{offer.title}</h2>
      <p>
        <strong>{offer.company}</strong>. {offer.description}
      </p>
      <p className="poster__meta">
        {offer.skills.join(', ')}
        <br />
        {offer.pay}
      </p>
      {kept && (
        <div className="row">
          <Stamp>gardée</Stamp>
          <button type="button" className="link" onClick={() => toggle(offer.id)}>
            Remettre la languette
          </button>
        </div>
      )}
      <p className="poster__foot">
        <span>{plural(offer.posts, 'poste')}</span>
        <span>avant le {shortDate(offer.deadline)}</span>
      </p>
    </Poster>
  );
}

export function ReviewPoster({ review }: { review: Review }) {
  return (
    <Poster id={review.id} paper="paper">
      <h2 className="poster__title poster__title--calm">{review.company}</h2>
      <p className="poster__meta">
        {review.position}
        <br />
        {review.period}
      </p>
      <p className="poster__text">{review.text}</p>
      <p>
        <strong>Le mieux :</strong> {review.good.toLowerCase()}.<br />
        <strong>Le moins bien :</strong> {review.bad.toLowerCase()}.
      </p>
      <p className="poster__foot">{review.author}</p>
    </Poster>
  );
}

/** Une équipe qui cherche beaucoup de monde a droit à une grande affiche ; un projet clos, à un rappel. */
export function projectItem(project: Project): WallItem {
  const size = project.done ? 'small' : project.openPlaces === 1 ? 'text' : 'large';
  return {
    key: project.id,
    weight: { large: 6, text: 4, small: 2 }[size],
    node: <ProjectPoster project={project} size={size} />,
  };
}

export const eventItem = (event: CampusEvent): WallItem => ({
  key: event.id,
  weight: 5,
  node: <EventPoster event={event} />,
});
