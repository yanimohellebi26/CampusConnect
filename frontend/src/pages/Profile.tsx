import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { useAction, useEvents, useProjects } from '../campus/queries';
import { useSession } from '../campus/session';
import type { Me, ProfileInput } from '../campus/types';
import { longDate } from '../lib/format';
import { Field, FormError, Loaded, PageHead } from '../ui/parts';

function EditForm({ me, onClose }: { me: Me; onClose: () => void }) {
  const setMe = useSession((state) => state.setMe);
  const save = useAction(['projects', 'events'], (source, input: ProfileInput) => source.updateProfile(input));
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name)).trim();
    save.mutate(
      {
        firstName: text('firstName'),
        lastName: text('lastName'),
        headline: text('headline'),
        bio: text('bio'),
        skills: [...new Set(text('skills').split(',').map((skill) => skill.trim()).filter(Boolean))].slice(0, 20),
      },
      {
        onSuccess: (saved) => {
          setMe(saved);
          onClose();
        },
      },
    );
  };
  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__pair">
        <Field label="Prénom">
          {(field) => (
            <input {...field} className="input" name="firstName" required maxLength={50} defaultValue={me.firstName} />
          )}
        </Field>
        <Field label="Nom">
          {(field) => (
            <input {...field} className="input" name="lastName" required maxLength={50} defaultValue={me.lastName} />
          )}
        </Field>
      </div>
      <Field label="Formation">
        {(field) => <input {...field} className="input" name="headline" maxLength={100} defaultValue={me.headline} />}
      </Field>
      <Field label="Présentation">
        {(field) => (
          <textarea {...field} className="input input--area" name="bio" maxLength={500} defaultValue={me.bio} />
        )}
      </Field>
      <Field label="Compétences" hint="Séparées par des virgules.">
        {(field) => (
          <input {...field} className="input" name="skills" maxLength={300} defaultValue={me.skills.join(', ')} />
        )}
      </Field>
      <FormError error={save.error} />
      <div className="row">
        <button type="submit" className="btn" disabled={save.isPending}>
          Enregistrer
        </button>
        <button type="button" className="link" onClick={onClose}>
          Annuler
        </button>
      </div>
    </form>
  );
}

function MyThings({ me }: { me: Me }) {
  const projects = useProjects();
  const events = useEvents();
  return (
    <section className="sheet">
      <h2 className="mid" style={{ marginBottom: 8 }}>
        Au panneau
      </h2>
      <Loaded query={projects}>
        {(all) => {
          const mine = all.filter((p) => p.isMine || p.members.some((m) => m.id === me.id) || p.myApplication);
          const joined = (events.data ?? []).filter((event) => event.isRegistered || event.isMine);
          if (mine.length + joined.length === 0) {
            return <p className="muted">Ni projet ni inscription pour l’instant.</p>;
          }
          return (
            <ul>
              {mine.map((project) => (
                <li key={project.id} className="person">
                  <Link className="link" to={`/projects/${project.id}`}>
                    {project.title}
                  </Link>
                  <span className="muted">
                    {project.isMine
                      ? 'vous portez le projet'
                      : project.myApplication?.status === 'PENDING'
                        ? 'candidature envoyée'
                        : project.myApplication?.status === 'REJECTED'
                          ? 'candidature non retenue'
                          : 'dans l’équipe'}
                  </span>
                </li>
              ))}
              {joined.map((event) => (
                <li key={event.id} className="person">
                  <Link className="link" to={`/events#${event.id}`}>
                    {event.title}
                  </Link>
                  <span className="muted">{longDate(event.startsAt)}</span>
                </li>
              ))}
            </ul>
          );
        }}
      </Loaded>
    </section>
  );
}

function AccountTools() {
  const { mode, leave } = useSession();
  const navigate = useNavigate();
  const quit = useMutation({ mutationFn: leave, onSuccess: () => navigate('/') });
  const remove = useMutation({
    mutationFn: accountApi.remove,
    onSuccess: () => {
      localStorage.removeItem('campus-session');
      useSession.setState({ mode: 'anonymous', me: null });
      navigate('/');
    },
  });
  return (
    <section className="sheet stack">
      <h2 className="mid">{mode === 'member' ? 'Votre compte' : 'La visite'}</h2>
      {mode === 'visitor' && <p>En quittant, vous effacez vos changements de ce navigateur.</p>}
      <div className="row">
        <button type="button" className="btn btn--plain" disabled={quit.isPending} onClick={() => quit.mutate()}>
          {mode === 'member' ? 'Se déconnecter' : 'Quitter la visite'}
        </button>
        {mode === 'member' && (
          <button
            type="button"
            className="link link--alert"
            disabled={remove.isPending}
            onClick={() =>
              confirm('Supprimer votre compte, vos projets et vos messages ? C’est définitif.') && remove.mutate()
            }
          >
            Supprimer mon compte
          </button>
        )}
      </div>
      <FormError error={quit.error ?? remove.error} />
    </section>
  );
}

export function Profile() {
  const me = useSession((state) => state.me)!;
  const isVisitor = useSession((state) => state.mode === 'visitor');
  const [editing, setEditing] = useState(false);
  return (
    <>
      <PageHead title={`${me.firstName} ${me.lastName}`} intro={me.headline} />
      <div className="split">
        <section className="sheet stack">
          {editing ? (
            <EditForm me={me} onClose={() => setEditing(false)} />
          ) : (
            <>
              <p className="poster__text">{me.bio || 'Pas encore de présentation.'}</p>
              {me.skills.length > 0 && <p className="room">{me.skills.join(', ')}</p>}
              <p className="muted">{me.email}</p>
              <div className="row">
                <button type="button" className="btn" onClick={() => setEditing(true)}>
                  Modifier
                </button>
              </div>
            </>
          )}
        </section>
        <div>
          <MyThings me={me} />
          <section className="sheet stack">
            <h2 className="mid">Votre portfolio</h2>
            <p>Une page à montrer hors de la fac, dans cinq styles.</p>
            <div className="row">
              <Link className="btn btn--plain" to="/portfolio/generator">
                Composer le mien
              </Link>
              {isVisitor && (
                <Link className="link" to="/portfolio/sophie-martin">
                  Voir un exemple
                </Link>
              )}
            </div>
          </section>
          <AccountTools />
        </div>
      </div>
    </>
  );
}
