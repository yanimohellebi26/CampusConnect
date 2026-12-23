import { useEffect, useRef, type FormEvent } from 'react';
import { Navigate, NavLink, useParams } from 'react-router-dom';
import { useAction, useMessages, useRooms } from '../campus/queries';
import type { Room } from '../campus/types';
import { since, time } from '../lib/format';
import { FormError, Loaded, PageHead } from '../ui/parts';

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
    <section className="talk" aria-label={`Salon ${room.name}`}>
      <header className="talk__head">
        <h2 className="mid">{room.name}</h2>
        <p className="muted">{room.description}</p>
      </header>
      <div className="talk__log" ref={log} tabIndex={0} role="log" aria-label="Messages">
        <Loaded query={messages}>
          {(all) =>
            all.length === 0 ? (
              <p className="muted">Personne n’a encore écrit ici. Posez la première question.</p>
            ) : (
              <>
                {all.map((message) => (
                  <article key={message.id}>
                    <p className="message__head">
                      <span className="message__name">{message.author.name}</span>
                      <span className="mono muted small">
                        {since(message.createdAt)}, {time(message.createdAt)}
                      </span>
                    </p>
                    <p className="message__text">{message.content}</p>
                  </article>
                ))}
              </>
            )
          }
        </Loaded>
        <FormError error={send.error} />
      </div>
      <form className="talk__form" onSubmit={onSubmit}>
        <input
          className="input"
          name="content"
          aria-label={`Message dans ${room.name}`}
          placeholder="Votre message"
          required
          maxLength={2000}
          autoComplete="off"
        />
        <button type="submit" className="btn" disabled={send.isPending}>
          Envoyer
        </button>
      </form>
    </section>
  );
}

export function Rooms() {
  const { roomId } = useParams();
  const rooms = useRooms();
  return (
    <>
      <PageHead title="Salons" />
      <Loaded query={rooms}>
        {(all) => {
          const room = all.find((candidate) => candidate.id === roomId);
          if (!room) return <Navigate to={`/chat/${(all.find(({ id }) => id === 'entraide') ?? all[0]).id}`} replace />;
          return (
            <div className="rooms">
              <nav className="rooms__list" aria-label="Salons">
                {all.map(({ id, name, description }) => (
                  <NavLink key={id} to={`/chat/${id}`} className="rooms__link">
                    <span className="rooms__name">{name}</span>
                    <span className="rooms__about small muted">{description}</span>
                  </NavLink>
                ))}
              </nav>
              <Talk key={room.id} room={room} />
            </div>
          );
        }}
      </Loaded>
    </>
  );
}
