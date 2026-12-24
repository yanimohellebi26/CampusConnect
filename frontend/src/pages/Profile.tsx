import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { useAction, useEvents, useProjects } from '../campus/queries';
import { useSession } from '../campus/session';
import type { Me, ProfileInput } from '../campus/types';
import { longDate } from '../lib/format';
import { Art } from '../ui/art/Art';
import { Avatar } from '../ui/Avatar';
import { Field, FormError, Loaded, usePageTitle } from '../ui/parts';
import { eventPaper, projectStyle } from '../ui/Poster';
import { THEME_IDS, ThemeThumb } from '../ui/ThemeThumb';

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

const ROLE = { PENDING: 'candidature envoyée', REJECTED: 'candidature non retenue', ACCEPTED: 'dans l’équipe' };

/** Les affiches de la personne, en petit : ses projets, puis ses rendez-vous. */
function MyThings({ me }: { me: Me }) {
  const projects = useProjects();
  const events = useEvents();
  return (
    <section aria-labelledby="mes-affiches">
      <h2 className="mid" id="mes-affiches">
        Vos affiches
      </h2>
      <Loaded query={projects}>
        {(all) => {
          const mine = all.filter((p) => p.isMine || p.members.some((m) => m.id === me.id) || p.myApplication);
          const joined = (events.data ?? []).filter((event) => event.isRegistered || event.isMine);
          return (
            <ul className="minis">
              {mine.map((project) => (
                <li key={project.id}>
                  <Link className={`mini paper--${projectStyle(project).paper}`} to={`/projects/${project.id}`}>
                    <Art id={project.id} />
                    <span className="mini__title">{project.title}</span>
                    <span className="small">
                      {project.isMine ? 'vous portez le projet' : ROLE[project.myApplication?.status ?? 'ACCEPTED']}
                    </span>
                  </Link>
                </li>
              ))}
              {joined.map((event) => (
                <li key={event.id}>
                  <Link className={`mini paper--${eventPaper(event)}`} to={`/events#${event.id}`}>
                    <Art id={event.id} />
                    <span className="mini__title">{event.title}</span>
                    <span className="small">{longDate(event.startsAt)}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link className="mini mini--new" to="/projects/new">
                  <span className="mini__title">Afficher un projet</span>
                  <span className="small">Un titre, trois phrases, des languettes.</span>
                </Link>
              </li>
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
    <section className="leave">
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

const since = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });

function StudentCard({ me, onEdit }: { me: Me; onEdit: () => void }) {
  const name = `${me.firstName} ${me.lastName}`;
  return (
    <section className="idcard">
      <div className="idcard__top">
        <Avatar person={{ id: me.id, name }} size={132} />
        <div>
          <h1 className="title title--wide">{name}</h1>
          <p>{me.headline}</p>
          <p className="idcard__fine">
            {me.email}
            {me.createdAt && (
              <>
                <br />
                Au panneau depuis {since.format(new Date(me.createdAt))}
              </>
            )}
          </p>
        </div>
      </div>
      <div className="idcard__rest">
        <p className="poster__text">{me.bio || 'Pas encore de présentation.'}</p>
        {me.skills.length > 0 && (
          <ul className="stickers" aria-label="Compétences">
            {me.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        )}
        <button type="button" className="btn" onClick={onEdit}>
          Modifier
        </button>
      </div>
    </section>
  );
}

export function Profile() {
  const me = useSession((state) => state.me)!;
  const isVisitor = useSession((state) => state.mode === 'visitor');
  const [editing, setEditing] = useState(false);
  usePageTitle(`${me.firstName} ${me.lastName}`);
  return (
    <div className="profile">
      <div className="profile__me">
      {editing ? (
        <section className="sheet">
          <h1 className="mid" style={{ marginBottom: 20 }}>
            Modifier votre carte
          </h1>
          <EditForm me={me} onClose={() => setEditing(false)} />
        </section>
      ) : (
        <StudentCard me={me} onEdit={() => setEditing(true)} />
      )}
        <AccountTools />
      </div>
      <div className="profile__side">
        <MyThings me={me} />
        <section className="showcase" aria-labelledby="mon-portfolio">
          <h2 className="mid" id="mon-portfolio">
            Votre portfolio
          </h2>
          <p>Une page à montrer hors de la fac, dans cinq styles.</p>
          <div className="showcase__themes" aria-hidden="true">
            {THEME_IDS.map((id) => (
              <ThemeThumb key={id} id={id} />
            ))}
          </div>
          <div className="row">
            <Link className="btn" to="/portfolio/generator">
              Composer le mien
            </Link>
            {isVisitor && (
              <Link className="link" to="/portfolio/sophie-martin">
                Voir un exemple
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
