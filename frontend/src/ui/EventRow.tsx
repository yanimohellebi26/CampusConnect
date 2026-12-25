import { useAction } from '../campus/queries';
import type { CampusEvent } from '../campus/types';
import { eventPoster } from '../campus/visuals';
import { dayNumber, shortMonth, shortWeekday, timeSlot } from '../lib/format';
import { placesLeft } from './EventCards';
import { FormError } from './parts';

function Actions({ event }: { event: CampusEvent }) {
  const register = useAction(['events'], (source, id: string) => source.register(id));
  const unregister = useAction(['events'], (source, id: string) => source.unregister(id));
  const remove = useAction(['events'], (source, id: string) => source.deleteEvent(id));
  const isFull = event.registered >= event.capacity;
  const about = <span className="sr-only"> : {event.title}</span>;
  return (
    <>
      <div className="event__actions">
        {event.isRegistered ? (
          <button
            type="button"
            className="textbutton"
            disabled={unregister.isPending}
            onClick={() => unregister.mutate(event.id)}
          >
            Annuler mon inscription{about}
          </button>
        ) : (
          !isFull && (
            <button
              type="button"
              className="button button--small button--quiet"
              disabled={register.isPending}
              onClick={() => register.mutate(event.id)}
            >
              S’inscrire{about}
            </button>
          )
        )}
        {event.isMine && (
          <button
            type="button"
            className="textbutton textbutton--alert"
            disabled={remove.isPending}
            onClick={() => confirm(`Supprimer « ${event.title} » de l’agenda ?`) && remove.mutate(event.id)}
          >
            Supprimer{about}
          </button>
        )}
      </div>
      <FormError error={register.error ?? unregister.error ?? remove.error} />
    </>
  );
}

/** Un événement dans l'agenda : la date à gauche, l'affiche à droite quand il y en a une. */
export function EventRow({ event, isDraft = false }: { event: CampusEvent; isDraft?: boolean }) {
  const poster = eventPoster(event.id);
  return (
    <li className="event" id={event.id}>
      <p className="event__date">
        {shortWeekday(event.startsAt)}
        <strong>{dayNumber(event.startsAt)}</strong>
        {shortMonth(event.startsAt)}
      </p>
      <div className="event__main">
        <h3 className="event__title">{event.title}</h3>
        <p className="event__where">
          {timeSlot(event.startsAt, event.endsAt)}, {event.location}
        </p>
        <p className="event__text">{event.description}</p>
        <p className="event__foot">
          <span className={event.isRegistered || event.registered < event.capacity ? 'event__places' : undefined}>
            {placesLeft(event)}
          </span>
          <span>
            {event.category}, {event.isMine ? 'votre événement' : `par ${event.organizer.name}`}
          </span>
        </p>
        {!isDraft && <Actions event={event} />}
      </div>
      {poster && <img className="event__poster" src={poster.src} srcSet={poster.srcSet} sizes="220px" alt="" width={420} height={594} loading="lazy" />}
    </li>
  );
}
