import type { CampusEvent } from '../campus/types';
import { longDate, month } from '../lib/format';

const DAY_NAMES = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];

export function mondayOf(date: Date): Date {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
}

const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** Au plus deux mois de semaines : un événement lointain reste dans la liste. */
const MAX_WEEKS = 9;

/** Le calendrier punaisé à côté des affiches : chaque jour occupé mène à son événement. */
export function Calendar({ events, now = new Date() }: { events: CampusEvent[]; now?: Date }) {
  const start = mondayOf(now);
  const last = events.at(-1);
  const weeks = last ? Math.round((mondayOf(new Date(last.startsAt)).getTime() - start.getTime()) / 604_800_000) + 1 : 4;
  const days = Array.from({ length: Math.min(MAX_WEEKS, Math.max(4, weeks)) * 7 }, (_, index) => addDays(start, index));
  const today = now.toDateString();
  const names = [...new Set(days.map((day) => month(day.toISOString())))];

  return (
    <section className="calendar" aria-label="Calendrier">
      <h2 className="calendar__title">{names.slice(0, 3).join(', ')}</h2>
      <div className="calendar__grid">
        {DAY_NAMES.map((name) => (
          <span key={name} className="calendar__name" aria-hidden="true">
            {name}
          </span>
        ))}
        {days.map((day) => {
          const here = events.filter((event) => new Date(event.startsAt).toDateString() === day.toDateString());
          const isToday = day.toDateString() === today;
          const className = `calendar__day ${day < addDays(now, 0) ? 'calendar__day--past' : ''} ${isToday ? 'calendar__day--today' : ''} ${day.getMonth() % 2 ? 'calendar__day--odd' : ''}`;
          return here.length > 0 ? (
            <a
              key={day.getTime()}
              className={`${className} calendar__day--busy ${here.some((event) => event.isRegistered) ? 'calendar__day--mine' : ''}`}
              href={`#${here[0].id}`}
              aria-label={`${longDate(here[0].startsAt)} : ${here.map((event) => event.title).join(', ')}`}
            >
              {day.getDate()}
            </a>
          ) : (
            <span key={day.getTime()} className={className} aria-hidden="true">
              {day.getDate()}
            </span>
          );
        })}
      </div>
    </section>
  );
}
