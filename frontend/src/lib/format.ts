const date = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat('fr-FR', options);
  return (iso: string) => format.format(new Date(iso));
};

export const shortWeekday = date({ weekday: 'short' });
export const shortMonth = date({ month: 'short' });
export const dayNumber = date({ day: 'numeric' });
export const month = date({ month: 'long' });
export const longDate = date({ weekday: 'long', day: 'numeric', month: 'long' });
export const shortDate = date({ day: 'numeric', month: 'long' });

/** jeu. 31 déc. */
export const compactDate = date({ weekday: 'short', day: 'numeric', month: 'short' });

/** 18 h, 18 h 30 */
export function time(iso: string): string {
  const value = new Date(iso);
  const minutes = value.getMinutes();
  return `${value.getHours()}\u00a0h${minutes ? `\u00a0${String(minutes).padStart(2, '0')}` : ''}`;
}

const isSameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

/** « jeudi 7 janvier, 18 h à 20 h », ou les deux dates si l'événement en couvre plusieurs. */
export function timeSlot(startsAt: string, endsAt: string): string {
  return isSameDay(new Date(startsAt), new Date(endsAt))
    ? `${time(startsAt)} à ${time(endsAt)}`
    : `${time(startsAt)}, jusqu’au ${longDate(endsAt)} à ${time(endsAt)}`;
}

export function since(iso: string, now = new Date()): string {
  const days = Math.round(
    (new Date(now.toDateString()).getTime() - new Date(new Date(iso).toDateString()).getTime()) / 86_400_000,
  );
  if (days <= 0) return 'aujourd’hui';
  if (days === 1) return 'hier';
  if (days < 14) return `il y a ${days} jours`;
  if (days < 60) return `il y a ${Math.round(days / 7)} semaines`;
  return `il y a ${Math.round(days / 30)} mois`;
}

export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;

/** « de Malo », « d’Awa » */
export const of = (name: string) => (/^[aeiouyâàéèêîôûh]/i.test(name) ? `d’${name}` : `de ${name}`);
