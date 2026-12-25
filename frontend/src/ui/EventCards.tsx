import { Link } from 'react-router-dom';
import type { CampusEvent } from '../campus/types';
import { eventPoster } from '../campus/visuals';
import { compactDate, plural, time } from '../lib/format';

export function placesLeft(event: CampusEvent): string {
  const left = event.capacity - event.registered;
  if (event.isRegistered) return 'Vous êtes inscrit';
  return left > 0 ? plural(left, 'place restante', 'places restantes') : 'Complet';
}

/** Les événements qui ont une affiche la montrent en entier ; les autres tiennent sur une ligne, dessous. */
export function UpcomingEvents({ events, onOpen }: { events: CampusEvent[]; onOpen?: () => void }) {
  const withPoster = events.filter((event) => eventPoster(event.id)).slice(0, 5);
  const last = withPoster.at(-1)?.startsAt ?? '9';
  const plain = events.filter((event) => !eventPoster(event.id) && (withPoster.length < 5 || event.startsAt <= last)).slice(0, 4);
  return (
    <>
      {withPoster.length > 0 && (
        <ul className="posters">
          {withPoster.map((event) => (
            <li key={event.id} className="affiche">
              <Link to={`/events#${event.id}`} onClick={onOpen}>
                <img src={eventPoster(event.id)!.src} srcSet={eventPoster(event.id)!.srcSet} sizes="222px" alt="" width={420} height={594} />
                <span className="affiche__title">{event.title}</span>
              </Link>
              <p>
                {compactDate(event.startsAt)}, {time(event.startsAt)}
              </p>
              <p>{event.location}</p>
              <p className={event.isRegistered ? 'affiche__in' : undefined}>{placesLeft(event)}</p>
            </li>
          ))}
        </ul>
      )}
      {plain.length > 0 && (
        <>
        <h3 className="lines__title">Et aussi</h3>
        <ul className="lines">
          {plain.map((event) => (
            <li key={event.id}>
              <span className="lines__when">
                {compactDate(event.startsAt)}, {time(event.startsAt)}
              </span>
              <Link to={`/events#${event.id}`} onClick={onOpen}>
                {event.title}
              </Link>
              <span className="lines__more">
                {event.location}, {placesLeft(event).toLowerCase()}
              </span>
            </li>
          ))}
        </ul>
        </>
      )}
    </>
  );
}
