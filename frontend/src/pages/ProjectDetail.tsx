import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAction, useProject, useProjects } from '../campus/queries';
import type { Project } from '../campus/types';
import { projectPhoto } from '../campus/visuals';
import { plural, since } from '../lib/format';
import { Avatar } from '../ui/Avatar';
import { Field, FormError, Notice, QueryState, usePageTitle } from '../ui/parts';
import { teamStatus } from '../ui/ProjectRow';

const firstName = (name: string) => name.split(' ')[0];

function ApplyForm({ project, onCancel }: { project: Project; onCancel: () => void }) {
  const apply = useAction(['projects'], (source, message: string) => source.apply(project.id, message));
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    apply.mutate(String(new FormData(event.currentTarget).get('message')).trim());
  };
  return (
    <form className="applyform" onSubmit={onSubmit}>
      <Field
        label={`Message à ${firstName(project.author.name)}`}
        hint="Ce que vous savez faire et quand vous êtes libre. 500 caractères maximum."
      >
        {(field) => <textarea {...field} name="message" required minLength={10} maxLength={500} rows={5} autoFocus />}
      </Field>
      <FormError error={apply.error} />
      <button type="submit" className="button" disabled={apply.isPending}>
        Envoyer ma candidature
      </button>
      <button type="button" className="textbutton" onClick={onCancel}>
        Annuler
      </button>
    </form>
  );
}

/** Colonne de droite pour qui ne porte pas le projet : l'état des places et la candidature. */
function JoinBox({ project }: { project: Project }) {
  const [isWriting, setWriting] = useState(false);
  const withdraw = useAction(['projects'], (source, id: string) => source.withdraw(id));
  const { text, isOpen } = teamStatus(project);
  const application = project.myApplication;

  if (application?.status === 'PENDING') {
    return (
      <section className="panel">
        <h2>Candidature envoyée</h2>
        <p>{firstName(project.author.name)} peut l’accepter ou la refuser. La réponse s’affichera ici.</p>
        <button
          type="button"
          className="textbutton"
          disabled={withdraw.isPending}
          onClick={() => {
            setWriting(false);
            withdraw.mutate(application.id);
          }}
        >
          Retirer ma candidature
        </button>
        <FormError error={withdraw.error} />
      </section>
    );
  }
  return (
    <section className="panel">
      <h2>{isOpen ? `${text} dans l’équipe` : text}</h2>
      {application?.status === 'ACCEPTED' && <p>Vous faites partie de l’équipe.</p>}
      {application?.status === 'REJECTED' && <p>Votre candidature n’a pas été retenue.</p>}
      {!application && isOpen && !isWriting && (
        <>
          <p>Écrivez à {project.author.name} pour rejoindre le projet.</p>
          <button type="button" className="button button--wide" onClick={() => setWriting(true)}>
            Postuler
          </button>
        </>
      )}
      {!application && isOpen && isWriting && <ApplyForm project={project} onCancel={() => setWriting(false)} />}
      {!application && !isOpen && !project.done && <p>Il n’y a plus de place pour le moment.</p>}
    </section>
  );
}

function OwnerBox({ project }: { project: Project }) {
  const navigate = useNavigate();
  const update = useAction(['projects'], (source, done: boolean) => source.updateProject(project.id, { done }));
  const remove = useAction(['projects'], (source, _: void) => source.deleteProject(project.id));
  return (
    <section className="panel">
      <h2>Votre projet</h2>
      <p>{project.done || project.openPlaces === 0 ? teamStatus(project).text : `${teamStatus(project).text} dans l’équipe`}</p>
      <Link className="button button--quiet button--wide" to={`/projects/${project.id}/edit`}>
        Modifier
      </Link>
      <button type="button" className="textbutton" onClick={() => update.mutate(!project.done)}>
        {project.done ? 'Rouvrir le projet' : 'Marquer comme terminé'}
      </button>
      <button
        type="button"
        className="textbutton textbutton--alert"
        onClick={() =>
          confirm(`Supprimer « ${project.title} » ?`) &&
          remove.mutate(undefined, { onSuccess: () => navigate('/projects', { replace: true }) })
        }
      >
        Supprimer
      </button>
      <FormError error={update.error ?? remove.error} />
    </section>
  );
}

function Candidates({ project }: { project: Project }) {
  const decide = useAction(['projects'], (source, input: { id: string; status: 'ACCEPTED' | 'REJECTED' }) =>
    source.decide(input.id, input.status),
  );
  const pending = project.applications.filter((application) => application.status === 'PENDING');
  return (
    <section className="fiche__part">
      <h2>Candidatures</h2>
      {pending.length === 0 && <p className="quiet">Aucune candidature en attente.</p>}
      <ul className="candidates">
        {pending.map((application) => (
          <li key={application.id}>
            <Avatar person={application.applicant} size={40} />
            <div>
              <p>
                <strong>{application.applicant.name}</strong>
                <span className="quiet">, {since(application.createdAt)}</span>
              </p>
              <p>{application.message}</p>
              <div className="candidates__actions">
                <button
                  type="button"
                  className="button button--small"
                  disabled={decide.isPending || project.openPlaces === 0}
                  onClick={() => decide.mutate({ id: application.id, status: 'ACCEPTED' })}
                >
                  Accepter {firstName(application.applicant.name)}
                </button>
                <button
                  type="button"
                  className="button button--small button--quiet"
                  disabled={decide.isPending}
                  onClick={() => decide.mutate({ id: application.id, status: 'REJECTED' })}
                >
                  Refuser
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {pending.length > 0 && project.openPlaces === 0 && (
        <p className="quiet">L’équipe est complète : ajoutez une place pour accepter quelqu’un.</p>
      )}
      <FormError error={decide.error} />
    </section>
  );
}

/** Trois projets ouverts, ceux du même domaine d'abord. */
function Others({ project }: { project: Project }) {
  const all = useProjects().data ?? [];
  const others = all
    .filter(({ id, done, openPlaces, isMine }) => id !== project.id && !done && !isMine && openPlaces > 0)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, 3);
  if (others.length === 0) return null;
  return (
    <section className="others">
      <h2>Autres projets qui cherchent du monde</h2>
      <ul>
        {others.map((other) => (
          <li key={other.id}>
            <Link to={`/projects/${other.id}`}>{other.title}</Link>
            <span>
              {teamStatus(other).text}, {other.technologies.join(', ')}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Detail({ project }: { project: Project }) {
  usePageTitle(project.title);
  const photo = projectPhoto(project.id);
  return (
    <>
      <header className="fiche__head">
        <h1>{project.title}</h1>
        <p>
          {project.category}, publié {since(project.createdAt)} par {project.author.name}
        </p>
      </header>
      <div className="fiche__cols">
        <article className="fiche__body">
          {photo && <img className="fiche__photo" src={photo.src} alt={photo.alt} width={1200} height={750} />}
          {project.isMine && <Candidates project={project} />}
          <div className="fiche__text">
            {project.description.split(/\n{2,}/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="facts">
            <dt>Technologies</dt>
            <dd>{project.technologies.join(', ') || 'Pas encore décidé'}</dd>
            <dt>Équipe</dt>
            <dd>
              <ul className="team">
                {project.members.map((member) => (
                  <li key={member.id}>
                    <Avatar person={member} size={36} />
                    <span>
                      {member.name}
                      <span className="quiet">{member.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </dl>
        </article>
        <aside className="fiche__side">{project.isMine ? <OwnerBox project={project} /> : <JoinBox project={project} />}</aside>
      </div>
      <Others project={project} />
    </>
  );
}

export function ProjectDetail() {
  const { projectId = '' } = useParams();
  const project = useProject(projectId);
  const isMissing = (project.error as { status?: number } | null)?.status === 404;
  return (
    <div className="wrap">
      <Link className="backlink" to="/projects">
        <ArrowLeft size={18} aria-hidden="true" />
        Projets
      </Link>
      {isMissing ? (
        <Notice title="Ce projet n’existe plus">
          <p>Il a été supprimé, ou l’adresse est incomplète.</p>
          <Link className="button" to="/projects">
            Voir les projets
          </Link>
        </Notice>
      ) : (
        <QueryState query={project}>{(data) => <Detail key={data.id} project={data} />}</QueryState>
      )}
    </div>
  );
}
