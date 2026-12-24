import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAction, useEvents } from '../campus/queries';
import { EVENT_CATEGORIES, type CampusEvent, type EventCategory, type EventInput } from '../campus/types';
import { plural } from '../lib/format';
import { matchesSearch } from '../lib/search';
import { useUrlFilters } from '../lib/urlFilters';
import { Calendar, mondayOf } from '../ui/Calendar';
import { EventRow } from '../ui/EventRow';
import { Choices, FilterForm, SearchBox } from '../ui/Filter';
import { Field, FormError, Notice, PageTitle, Preview, QueryState } from '../ui/parts';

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

function Agenda({ all }: { all: CampusEvent[] }) {
  const { get, set, clear } = useUrlFilters();
  const category = get('type');
  const pool = all.filter((event) =>
    matchesSearch(get('q'), [event.title, event.description, event.location, event.organizer.name]),
  );
  const shown = pool.filter((event) => !category || event.category === category);

  if (all.length === 0) {
    return (
      <Notice title="Rien à l’agenda pour l’instant">
        <p>Vous organisez quelque chose ? Il suffit d’un titre, d’une date et d’un lieu.</p>
        <Link className="button" to="/events/new">
          Proposer un événement
        </Link>
      </Notice>
    );
  }
  return (
    <div className="results">
      <div className="agenda__side">
        <FilterForm>
          <SearchBox
            label="Rechercher un événement"
            placeholder="Sujet, salle, nom"
            value={get('q')}
            onChange={(value) => set('q', value)}
          />
          <Choices
            legend="Type"
            name="type"
            all="Tous"
            options={EVENT_CATEGORIES}
            value={category}
            onChange={(value) => set('type', value)}
            count={(option) => pool.filter((event) => !option || event.category === option).length}
          />
        </FilterForm>
        <Calendar events={shown} />
      </div>
      <div>
        <div className="results__head">
          <p role="status">{plural(shown.length, 'événement')}</p>
        </div>
        {byWeek(shown).map(([name, group]) => (
          <section key={name} className="week">
            <h2>{name}</h2>
            <ul>
              {group.map((event) => (
                <EventRow key={event.id} event={event} />
              ))}
            </ul>
          </section>
        ))}
        {shown.length === 0 && (
          <Notice title="Aucun événement ne correspond">
            <p>Essayez un autre mot, ou enlevez un filtre.</p>
            <button type="button" className="button button--quiet" onClick={clear}>
              Effacer les filtres
            </button>
          </Notice>
        )}
      </div>
    </div>
  );
}

export function Events() {
  const events = useEvents();
  return (
    <div className="wrap">
      <PageTitle title="Agenda">
        <Link className="button" to="/events/new">
          Proposer un événement
        </Link>
      </PageTitle>
      <QueryState query={events}>{(all) => <Agenda all={all} />}</QueryState>
    </div>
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

/** L'événement tel qu'il sera, à partir d'un formulaire encore incomplet. */
function draftFrom(form: HTMLFormElement): CampusEvent {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? '').trim();
  const day = text('date') || today();
  const at = (time: string) => new Date(`${day}T${time || '18:00'}`).toISOString();
  return {
    id: 'brouillon',
    title: text('title') || 'Le titre de votre événement',
    description: text('description') || 'Votre texte s’affichera ici.',
    category: text('category') as EventCategory,
    location: text('location') || 'le lieu',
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
    <div className="wrap">
      <Link className="backlink" to="/events">
        <ArrowLeft size={18} aria-hidden="true" />
        Agenda
      </Link>
      <PageTitle title="Proposer un événement" />
      <div className="compose">
        <form
          ref={form}
          className="form"
          onSubmit={onSubmit}
          onInput={(event) => setDraft(draftFrom(event.currentTarget))}
        >
          <Field label="Titre">
            {(field) => <input {...field} name="title" required minLength={3} maxLength={80} />}
          </Field>
          <Field label="Description">
            {(field) => <textarea {...field} name="description" required minLength={10} maxLength={2000} rows={6} />}
          </Field>
          <div className="form__pair">
            <Field label="Type">
              {(field) => (
                <select {...field} name="category" defaultValue="Atelier">
                  {EVENT_CATEGORIES.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Lieu">
              {(field) => <input {...field} name="location" required minLength={2} maxLength={80} />}
            </Field>
          </div>
          <div className="form__pair form__pair--3">
            <Field label="Date">
              {(field) => <input {...field} type="date" name="date" required min={today()} />}
            </Field>
            <Field label="Début">
              {(field) => <input {...field} type="time" name="from" required defaultValue="18:00" />}
            </Field>
            <Field label="Fin">
              {(field) => <input {...field} type="time" name="to" required defaultValue="20:00" />}
            </Field>
          </div>
          <Field label="Nombre de places">
            {(field) => (
              <input
                {...field}
                className="form__short"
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
          <div className="form__end">
            <button type="submit" className="button" disabled={create.isPending}>
              Publier l’événement
            </button>
            <button type="button" className="textbutton" onClick={() => navigate(-1)}>
              Annuler
            </button>
          </div>
        </form>
        {draft && (
          <Preview>
            <EventRow event={draft} isDraft />
          </Preview>
        )}
      </div>
    </div>
  );
}
