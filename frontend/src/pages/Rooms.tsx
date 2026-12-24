import { useEffect, useRef, type FormEvent } from 'react';
import { Navigate, NavLink, useParams } from 'react-router-dom';
import { useAction, useMessages, useRooms } from '../campus/queries';
import { useSession } from '../campus/session';
import type { Message, Room } from '../campus/types';
import { longDate, since, time } from '../lib/format';
import { Avatar } from '../ui/Avatar';
import { MentionCard, MessageBody, useMentions, type Mention } from '../ui/MessageBody';
import { FormError, QueryState, usePageTitle } from '../ui/parts';

const sameDay = (a: Message, b: Message) => new Date(a.createdAt).toDateString() === new Date(b.createdAt).toDateString();
const QUARTER_HOUR = 900_000;

/** Une suite de messages de la même personne, à quelques minutes près, garde un seul en-tête. */
const follows = (message: Message, previous?: Message) =>
  previous !== undefined &&
  previous.author.id === message.author.id &&
  sameDay(previous, message) &&
  new Date(message.createdAt).getTime() - new Date(previous.createdAt).getTime() < QUARTER_HOUR;

const dayName = (iso: string) => {
  const name = since(iso);
  return name.startsWith('il y a') ? longDate(iso) : name;
};

function Thread({ messages }: { messages: Message[] }) {
  const me = useSession((state) => state.me)!;
  const mentionsIn = useMentions();
  return (
    <>
      {messages.map((message, index) => {
        const previous = messages[index - 1];
        const isMine = message.author.id === me.id;
        const isFollowing = follows(message, previous);
        return (
          <div key={message.id} className={isFollowing ? 'turn turn--next' : 'turn'}>
            {(!previous || !sameDay(previous, message)) && <p className="turn__day">{dayName(message.createdAt)}</p>}
            <article className={isMine ? 'message message--mine' : 'message'}>
              <span className="message__face">{!isFollowing && <Avatar person={message.author} size={36} />}</span>
              <div className="message__body">
                {!isFollowing && (
                  <p className="message__head">
                    <span className="message__name">{isMine ? 'Vous' : message.author.name}</span>
                    <span className="message__time">{time(message.createdAt)}</span>
                  </p>
                )}
                <MessageBody message={message} mentions={mentionsIn(message.content)} />
              </div>
            </article>
          </div>
        );
      })}
    </>
  );
}

/** Qui a parlé ici, et de quelles fiches. Tiré des messages, rien de plus. */
function Around({ messages }: { messages: Message[] }) {
  const mentionsIn = useMentions();
  const people = [...new Map(messages.map(({ author }) => [author.id, author])).values()];
  const mentions = [
    ...new Map(messages.flatMap(({ content }) => mentionsIn(content)).map((m): [string, Mention] => [m.href, m])).values(),
  ];
  if (people.length === 0) return null;
  return (
    <aside className="around" aria-label="Autour de ce salon">
      <h3>Dans la discussion</h3>
      <ul className="around__people">
        {people.map((person) => (
          <li key={person.id} className="around__person">
            <Avatar person={person} size={28} />
            {person.name}
          </li>
        ))}
      </ul>
      {mentions.length > 0 && (
        <>
          <h3>Fiches citées</h3>
          {mentions.map((mention) => (
            <MentionCard key={mention.href} mention={mention} />
          ))}
        </>
      )}
    </aside>
  );
}

function Talk({ room }: { room: Room }) {
  const messages = useMessages(room.id);
  const send = useAction(['messages'], (source, content: string) => source.send(room.id, content));
  const log = useRef<HTMLDivElement>(null);
  const count = messages.data?.length;

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [count, room.id]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const content = String(new FormData(form).get('content')).trim();
    if (content) send.mutate(content, { onSuccess: () => form.reset() });
  };

  return (
    <>
      <section className="talk" aria-label={`Salon ${room.name}`}>
        <header className="talk__head">
          <h2>{room.name}</h2>
          <p className="quiet">{room.description}</p>
        </header>
        <div className="talk__log" ref={log} tabIndex={0} role="log" aria-label="Messages">
          <QueryState query={messages}>
            {(all) =>
              all.length === 0 ? (
                <p className="quiet">Personne n’a encore écrit ici. Posez la première question.</p>
              ) : (
                <Thread messages={all} />
              )
            }
          </QueryState>
          <FormError error={send.error} />
        </div>
        <form className="talk__form" onSubmit={onSubmit}>
          <input
            name="content"
            aria-label={`Message dans ${room.name}`}
            placeholder="Votre message"
            required
            maxLength={2000}
            autoComplete="off"
          />
          <button type="submit" className="button" disabled={send.isPending}>
            Envoyer
          </button>
        </form>
      </section>
      <Around messages={messages.data ?? []} />
    </>
  );
}

export function Rooms() {
  const { roomId } = useParams();
  const rooms = useRooms();
  const list = useRef<HTMLElement>(null);
  const isLoaded = rooms.data !== undefined;
  usePageTitle('Salons');

  // Sur téléphone la liste défile de côté : on garde le salon ouvert en vue.
  useEffect(() => {
    const current = list.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (list.current && current) list.current.scrollLeft = current.offsetLeft - list.current.clientWidth / 2 + current.offsetWidth / 2;
  }, [roomId, isLoaded]);

  return (
    <div className="wrap wrap--rooms">
      <h1 className="sr-only">Salons</h1>
      <QueryState query={rooms}>
        {(all) => {
          const room = all.find((candidate) => candidate.id === roomId);
          if (!room) return <Navigate to={`/chat/${(all.find(({ id }) => id === 'entraide') ?? all[0]).id}`} replace />;
          return (
            <div className="rooms">
              <nav className="rooms__list" ref={list} aria-label="Salons">
                {all.map(({ id, name, description }) => (
                  <NavLink key={id} to={`/chat/${id}`} className="rooms__link">
                    <span className="rooms__name">{name}</span>
                    <span className="rooms__about">{description}</span>
                  </NavLink>
                ))}
              </nav>
              <Talk key={room.id} room={room} />
            </div>
          );
        }}
      </QueryState>
    </div>
  );
}
