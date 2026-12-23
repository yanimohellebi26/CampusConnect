import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAction, useEvents } from '../campus/queries';
import { EVENT_CATEGORIES, type EventCategory, type EventInput } from '../campus/types';
import { matchesSearch } from '../lib/search';
import { Empty, Field, Filters, FormError, Loaded, PageHead } from '../ui/parts';
import { eventItem } from '../ui/posters';
import { Wall } from '../ui/Wall';

export function Events() {
  const events = useEvents();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<EventCategory | null>(null);

  return (
    <>
      <PageHead title="Agenda" intro="Du plus proche au plus lointain. Une languette, une place.">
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
          if (shown.length > 0) return <Wall items={shown.map(eventItem)} widths={[4, 5, 4]} inOrder />;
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

export function NewEvent() {
  const navigate = useNavigate();
  const create = useAction(['events'], (source, input: EventInput) => source.createEvent(input));
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    create.mutate(readForm(event.currentTarget), {
      onSuccess: (created) => navigate(`/events#${created.id}`, { replace: true }),
    });
  };
  return (
    <div className="page--narrow">
      <PageHead title="Annoncer un événement" />
      <form className="sheet form" onSubmit={onSubmit}>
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
    </div>
  );
}
