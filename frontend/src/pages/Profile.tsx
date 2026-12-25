import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { useAction, useEvents, useProjects } from '../campus/queries';
import { useSession } from '../campus/session';
import type { Me, ProfileInput } from '../campus/types';
import { compactDate, plural, time } from '../lib/format';
import { Avatar } from '../ui/Avatar';
import { Address, Field, FormError, QueryState, usePageTitle } from '../ui/parts';
import { RecoveryCode } from '../ui/RecoveryCode';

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
            <input {...field} name="firstName" required maxLength={50} defaultValue={me.firstName} />
          )}
        </Field>
        <Field label="Nom">
          {(field) => (
            <input {...field} name="lastName" required maxLength={50} defaultValue={me.lastName} />
          )}
        </Field>
      </div>
      <Field label="Formation">
        {(field) => <input {...field} name="headline" maxLength={100} defaultValue={me.headline} />}
      </Field>
      <Field label="Présentation">
        {(field) => (
          <textarea {...field} name="bio" rows={5} maxLength={500} defaultValue={me.bio} />
        )}
      </Field>
      <Field label="Compétences" hint="Séparées par des virgules.">
        {(field) => (
          <input {...field} name="skills" maxLength={300} defaultValue={me.skills.join(', ')} />
        )}
      </Field>
      <FormError error={save.error} />
      <div className="form__end">
        <button type="submit" className="button" disabled={save.isPending}>
          Enregistrer
        </button>
        <button type="button" className="textbutton" onClick={onClose}>
          Annuler
        </button>
      </div>
    </form>
  );
}

const ROLE = { PENDING: 'Candidature envoyée', REJECTED: 'Candidature non retenue', ACCEPTED: 'Dans l’équipe' };

interface Line {
  id: string;
  to: string;
  title: string;
  detail: string;
}

function Lines({ title, lines, children }: { title: string; lines: Line[]; children: ReactNode }) {
  return (
    <section className="fiche__part others">
      <h2>{title}</h2>
      {lines.length > 0 ? (
        <ul>
          {lines.map(({ id, to, title: name, detail }) => (
            <li key={id}>
              <Link to={to}>{name}</Link>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="quiet">{children}</p>
      )}
    </section>
  );
}

function MyThings({ me }: { me: Me }) {
  const projects = useProjects();
  const events = useEvents();
  const query = {
    data: projects.data && events.data && { projects: projects.data, events: events.data },
    error: projects.error ?? events.error,
    refetch: () => Promise.all([projects.refetch(), events.refetch()]),
  };
  return (
    <QueryState query={query}>
      {(all) => (
        <>
          <Lines
            title="Projets"
            lines={all.projects
              .filter((p) => p.isMine || p.members.some((member) => member.id === me.id) || p.myApplication)
              .map((project) => {
                const waiting = project.applications.filter(({ status }) => status === 'PENDING').length;
                return {
                  id: project.id,
                  to: `/projects/${project.id}`,
                  title: project.title,
                  detail: !project.isMine
                    ? ROLE[project.myApplication?.status ?? 'ACCEPTED']
                    : waiting > 0
                      ? `Votre projet, ${plural(waiting, 'candidature')} à lire`
                      : 'Votre projet',
                };
              })}
          >
            Vous n’êtes dans aucun projet. <Link to="/projects">Voir ceux qui cherchent du monde</Link>
          </Lines>
          <Lines
            title="Événements"
            lines={all.events
              .filter((event) => event.isRegistered || event.isMine)
              .map((event) => ({
                id: event.id,
                to: `/events#${event.id}`,
                title: event.title,
                detail: `${compactDate(event.startsAt)}, ${time(event.startsAt)}, ${event.location}`,
              }))}
          >
            Aucune inscription en cours. <Link to="/events">Voir l’agenda</Link>
          </Lines>
        </>
      )}
    </QueryState>
  );
}

function RecoveryTool() {
  const [isOpen, setOpen] = useState(false);
  const reveal = useMutation({ mutationFn: accountApi.recoveryCode });
  if (reveal.data) {
    return (
      <div>
        <p>Notez-le : il remplace un mot de passe oublié.</p>
        <RecoveryCode code={reveal.data.recoveryCode} />
      </div>
    );
  }
  if (!isOpen) {
    return (
      <button type="button" className="textbutton" onClick={() => setOpen(true)}>
        Voir mon code de secours
      </button>
    );
  }
  return (
    <form
      className="applyform"
      onSubmit={(event) => {
        event.preventDefault();
        reveal.mutate(String(new FormData(event.currentTarget).get('password')));
      }}
    >
      <Field label="Votre mot de passe" hint="Il est demandé avant de montrer le code de secours.">
        {(field) => <input {...field} type="password" name="password" required maxLength={72} autoComplete="current-password" />}
      </Field>
      <FormError error={reveal.error} />
      <button type="submit" className="button button--quiet" disabled={reveal.isPending}>
        Voir le code
      </button>
    </form>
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
    <section className="panel">
      <h2>{mode === 'member' ? 'Votre compte' : 'Votre visite'}</h2>
      {mode === 'visitor' && <p>Quitter efface vos changements de ce navigateur.</p>}
      <button type="button" className="button button--quiet" disabled={quit.isPending} onClick={() => quit.mutate()}>
        {mode === 'member' ? 'Se déconnecter' : 'Quitter la visite'}
      </button>
      {mode === 'member' && (
        <>
          <RecoveryTool />
          <button
            type="button"
            className="textbutton textbutton--alert"
            disabled={remove.isPending}
            onClick={() =>
              confirm('Supprimer votre compte, vos projets et vos messages ? C’est définitif.') && remove.mutate()
            }
          >
            Supprimer mon compte
          </button>
        </>
      )}
      <FormError error={quit.error ?? remove.error} />
    </section>
  );
}

const joined = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });

export function Profile() {
  const me = useSession((state) => state.me)!;
  const isVisitor = useSession((state) => state.mode === 'visitor');
  const [isEditing, setEditing] = useState(false);
  const name = `${me.firstName} ${me.lastName}`;
  usePageTitle(name);
  return (
    <div className="wrap">
      <header className="whoami">
        <Avatar person={{ id: me.id, name }} size={72} />
        <div>
          <h1>{name}</h1>
          <p className="quiet whoami__line">
            {[me.headline, me.createdAt && `inscription en ${joined.format(new Date(me.createdAt))}`]
              .filter(Boolean)
              .join(', ')}
          </p>
          <p className="quiet whoami__mail"><Address value={me.email} /></p>
        </div>
        {!isEditing && (
          <button type="button" className="button button--quiet" onClick={() => setEditing(true)}>
            Modifier
          </button>
        )}
      </header>
      <div className="fiche__cols">
        <div>
          {isEditing ? (
            <section className="fiche__part">
              <h2>Modifier le profil</h2>
              <EditForm me={me} onClose={() => setEditing(false)} />
            </section>
          ) : (
            <section className="fiche__part">
              <p className="fiche__text">{me.bio || 'Pas encore de présentation.'}</p>
              {me.skills.length > 0 && (
                <dl className="facts">
                  <dt>Compétences</dt>
                  <dd>{me.skills.join(', ')}</dd>
                </dl>
              )}
            </section>
          )}
          <MyThings me={me} />
        </div>
        <aside className="aside">
          <section className="panel">
            <h2>Votre portfolio</h2>
            <p>Une page avec vos projets et votre parcours, en cinq styles.</p>
            <Link className="button button--wide" to="/portfolio/generator">
              Composer ma page
            </Link>
            {isVisitor && <Link to="/portfolio/sophie-martin">Voir un exemple</Link>}
          </section>
          <AccountTools />
        </aside>
      </div>
    </div>
  );
}
