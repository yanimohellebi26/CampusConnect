import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAction, useEvents } from '../campus/queries';
import { EVENT_CATEGORIES, type CampusEvent, type EventCategory, type EventInput } from '../campus/types';
import { matchesSearch } from '../lib/search';
import { Empty, Field, Filters, FormError, Loaded, PageHead } from '../ui/parts';
import { Calendar, mondayOf } from '../ui/Calendar';
import { eventPaper, Poster } from '../ui/Poster';
import { EventFace, EventPoster } from '../ui/posters';
import { TabsPreview } from '../ui/TearStrip';

const WEEK = 604_800_000;

/** Range les événements par éloignement, en gardant l'ordre des dates. */
function byWeek(events: CampusEvent[], now = new Date()): Array<[string, CampusEvent[]]> {
  const monday = mondayOf(now).getTime();
  const groups = new Map<string, CampusEvent[]>();
  for (const event of events) {
    const weeks = Math.round((mondayOf(new Date(event.startsAt)).getTime() - monday) / WEEK);
    const name = weeks <= 0 ? 'Cette semaine' : weeks === 1 ? 'La semaine prochaine' : 'Plus tard';
    groups.set(name, [...(groups.get(name) ?? []), event]);
  }
  return [...groups];
}

export function Events() {
  const events = useEvents();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<EventCategory | null>(null);

  return (
    <>
      <PageHead title="Agenda" intro="Du plus proche au plus lointain. Une languette, c’est une place.">
        <Link className="btn" to="/events/new">
          Annoncer un événement
        </Link>
      </PageHead>
      <Filters
        search={search}
        onSearch={setSearch}
        searchLabel="Sujet, salle, personne"
        choices={EVENT_CATEGORIES}
        choice={category}
        onChoice={setCategory}
        allLabel="Tout"
      />
      <Loaded query={events}>
        {(all) => {
          const shown = all.filter(
            (event) =>
              (!category || event.category === category) &&
              matchesSearch(search, [event.title, event.description, event.location, event.organizer.name]),
          );
          if (shown.length > 0) {
            return (
              <div className="agenda">
                <div className="agenda__side">
                  <Calendar events={shown} />
                </div>
                <div className="agenda__list">
                  {byWeek(shown).map(([name, group]) => (
                    <section key={name} className="agenda__week">
                      <h2 className="mid">{name}</h2>
                      {group.map((event) => (
                        <EventPoster key={event.id} event={event} />
                      ))}
                    </section>
                  ))}
                </div>
              </div>
            );
          }
          return all.length === 0 ? (
            <Empty title="Rien à l’agenda">
              <p>Aucun événement à venir. Une salle, une heure, un sujet suffisent pour en annoncer un.</p>
              <Link className="btn" to="/events/new">
                Annoncer un événement
              </Link>
            </Empty>
          ) : (
            <Empty title="Aucun événement ne correspond">
              <p>Essayez un autre mot, ou revoyez tout l’agenda.</p>
              <button
                type="button"
                className="btn btn--plain"
                onClick={() => {
                  setSearch('');
                  setCategory(null);
                }}
              >
                Tout revoir
              </button>
            </Empty>
          );
        }}
      </Loaded>
    </>
  );
}

/** « 2027-01-15 » : la date du jour dans le fuseau du navigateur. */
const today = () => new Date().toLocaleDateString('sv-SE');

function readForm(form: HTMLFormElement): EventInput {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name)).trim();
  const startsAt = new Date(`${text('date')}T${text('from')}`);
  const endsAt = new Date(`${text('date')}T${text('to')}`);
  // Une fin avant le début, c'est une soirée qui passe minuit.
  if (endsAt <= startsAt) endsAt.setDate(endsAt.getDate() + 1);
  return {
    title: text('title'),
    description: text('description'),
    category: text('category') as EventCategory,
    location: text('location'),
    startsAt: startsAt.toISOString(),
    endsAt: endsAt.toISOString(),
    capacity: Number(data.get('capacity')),
  };
}

/** L'affiche telle qu'elle sera, à partir d'un formulaire encore incomplet. */
function draftFrom(form: HTMLFormElement): CampusEvent {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? '').trim();
  const day = text('date') || today();
  const at = (time: string) => new Date(`${day}T${time || '18:00'}`).toISOString();
  return {
    id: 'brouillon',
    title: text('title') || 'Le titre de votre événement',
    description: text('description'),
    category: text('category') as EventCategory,
    location: text('location') || 'La salle',
    startsAt: at(text('from')),
    endsAt: at(text('to')),
    capacity: Number(data.get('capacity')),
    registered: 0,
    organizer: { id: '', name: '' },
    isMine: true,
    isRegistered: false,
  };
}

export function NewEvent() {
  const navigate = useNavigate();
  const [draft, setDraft] = useState<CampusEvent | null>(null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => setDraft(draftFrom(form.current!)), []);
  const create = useAction(['events'], (source, input: EventInput) => source.createEvent(input));
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    create.mutate(readForm(event.currentTarget), {
      onSuccess: (created) => navigate(`/events#${created.id}`, { replace: true }),
    });
  };
  return (
    <>
      <PageHead title="Annoncer un événement" />
      <div className="compose">
      <form
        ref={form}
        className="sheet form"
        onSubmit={onSubmit}
        onInput={(event) => setDraft(draftFrom(event.currentTarget))}
      >
        <Field label="Titre">
          {(field) => <input {...field} className="input" name="title" required minLength={3} maxLength={80} />}
        </Field>
        <Field label="Ce qui s’y passe">
          {(field) => (
            <textarea
              {...field}
              className="input input--area"
              name="description"
              required
              minLength={10}
              maxLength={2000}
            />
          )}
        </Field>
        <div className="form__pair">
          <Field label="Type">
            {(field) => (
              <select {...field} className="input" name="category" defaultValue="Atelier">
                {EVENT_CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Salle ou lieu">
            {(field) => <input {...field} className="input mono" name="location" required minLength={2} maxLength={80} />}
          </Field>
        </div>
        <div className="form__pair">
          <Field label="Date">
            {(field) => <input {...field} className="input mono" type="date" name="date" required min={today()} />}
          </Field>
          <Field label="Début">
            {(field) => (
              <input {...field} className="input mono" type="time" name="from" required defaultValue="18:00" />
            )}
          </Field>
          <Field label="Fin">
            {(field) => <input {...field} className="input mono" type="time" name="to" required defaultValue="20:00" />}
          </Field>
        </div>
        <Field label="Places">
          {(field) => (
            <input
              {...field}
              className="input"
              type="number"
              name="capacity"
              required
              min={1}
              max={500}
              defaultValue={20}
            />
          )}
        </Field>
        <FormError error={create.error} />
        <div className="row">
          <button type="submit" className="btn" disabled={create.isPending}>
            Accrocher l’affiche
          </button>
          <button type="button" className="link" onClick={() => navigate(-1)}>
            Annuler
          </button>
        </div>
      </form>
      {draft && (
        <div className="compose__preview" aria-hidden="true">
          <Poster
            id="brouillon"
            className="event event--tall"
            paper={eventPaper(draft)}
            fixing="pin"
            strip={<TabsPreview label="je viens" slots={draft.capacity} />}
          >
            <EventFace event={draft} heading="p" />
            <div className="event__more">
              <p className="poster__text">{draft.description || 'Votre texte s’affichera ici.'}</p>
            </div>
          </Poster>
        </div>
      )}
      </div>
    </>
  );
}
