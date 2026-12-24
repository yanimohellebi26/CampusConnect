import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAction, useProject } from '../campus/queries';
import type { Project } from '../campus/types';
import { plural, since } from '../lib/format';
import { Avatar } from '../ui/Avatar';
import { flyToPocket } from '../ui/flight';
import { Empty, Field, FormError, Loaded, usePageTitle } from '../ui/parts';
import { Poster, projectStyle, Stamp } from '../ui/Poster';
import { placesLabel, ProjectFace } from '../ui/posters';
import { TearStrip } from '../ui/TearStrip';

function ApplyForm({ project, onSent, onCancel }: { project: Project; onSent: () => void; onCancel: () => void }) {
  const apply = useAction(['projects'], (source, message: string) => source.apply(project.id, message));
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = String(new FormData(event.currentTarget).get('message')).trim();
    const slip = event.currentTarget.querySelector('.held');
    apply.mutate(message, {
      onSuccess: () => {
        if (slip) {
          const { backgroundColor, color } = getComputedStyle(slip);
          flyToPocket({ from: slip.getBoundingClientRect(), label: 'je postule', sheet: backgroundColor, ink: color });
        }
        onSent();
      },
    });
  };
  return (
    <form className="sheet form apply" onSubmit={onSubmit}>
      <span className={`held paper--${projectStyle(project).paper}`} aria-hidden="true">
        <span className="tab__text">je postule</span>
      </span>
      <h2 className="mid">Votre mot pour {project.author.name}</h2>
      <Field label="Message" hint="Ce que vous savez faire, et quand vous êtes libre. 500 caractères au plus.">
        {(field) => (
          <textarea
            {...field}
            className="input input--area"
            name="message"
            required
            minLength={10}
            maxLength={500}
            autoFocus
          />
        )}
      </Field>
      <FormError error={apply.error} />
      <div className="row">
        <button type="submit" className="btn" disabled={apply.isPending}>
          Envoyer ma candidature
        </button>
        <button type="button" className="link" onClick={onCancel}>
          Remettre la languette
        </button>
      </div>
    </form>
  );
}

function Candidates({ project }: { project: Project }) {
  const decide = useAction(['projects'], (source, input: { id: string; status: 'ACCEPTED' | 'REJECTED' }) =>
    source.decide(input.id, input.status),
  );
  const pending = project.applications.filter((application) => application.status === 'PENDING');
  return (
    <section className="sheet">
      <h2 className="mid" style={{ marginBottom: 14 }}>
        Candidatures
      </h2>
      {pending.length === 0 && <p className="muted">Aucune candidature en attente.</p>}
      {pending.map((application) => (
        <div key={application.id} className="candidate">
          <p className="byline">
            <Avatar person={application.applicant} size={40} />
            <strong>{application.applicant.name}</strong>
            <span className="muted small">{since(application.createdAt)}</span>
          </p>
          <p className="candidate__message">{application.message}</p>
          <div className="row">
            <button
              type="button"
              className="btn"
              disabled={decide.isPending || project.openPlaces === 0}
              onClick={() => decide.mutate({ id: application.id, status: 'ACCEPTED' })}
            >
              Accepter {application.applicant.name.split(' ')[0]}
            </button>
            <button
              type="button"
              className="link"
              disabled={decide.isPending}
              onClick={() => decide.mutate({ id: application.id, status: 'REJECTED' })}
            >
              Refuser
            </button>
          </div>
        </div>
      ))}
      {pending.length > 0 && project.openPlaces === 0 && (
        <p className="muted">L’équipe est complète : ajoutez une place pour accepter quelqu’un.</p>
      )}
      <FormError error={decide.error} />
    </section>
  );
}

function OwnerTools({ project }: { project: Project }) {
  const navigate = useNavigate();
  const update = useAction(['projects'], (source, done: boolean) => source.updateProject(project.id, { done }));
  const remove = useAction(['projects'], (source, _: void) => source.deleteProject(project.id));
  return (
    <section className="sheet stack">
      <h2 className="mid">Votre affiche</h2>
      <div className="row">
        <Link className="btn btn--plain" to={`/projects/${project.id}/edit`}>
          Modifier
        </Link>
        <button type="button" className="btn btn--plain" onClick={() => update.mutate(!project.done)}>
          {project.done ? 'Rouvrir le projet' : 'Marquer comme terminé'}
        </button>
        <button
          type="button"
          className="link link--alert"
          onClick={() =>
            confirm(`Retirer « ${project.title} » du panneau ?`) &&
            remove.mutate(undefined, { onSuccess: () => navigate('/projects', { replace: true }) })
          }
        >
          Retirer l’affiche
        </button>
      </div>
      <FormError error={update.error ?? remove.error} />
    </section>
  );
}

function Detail({ project }: { project: Project }) {
  usePageTitle(project.title);
  const location = useLocation();
  const [applying, setApplying] = useState(Boolean((location.state as { applying?: boolean } | null)?.applying));
  const [fresh, setFresh] = useState(false);
  const withdraw = useAction(['projects'], (source, id: string) => source.withdraw(id));
  const status = project.myApplication?.status;
  const canApply = !project.isMine && !project.done && !status && project.openPlaces > 0;
  const isApplying = canApply && applying;

  return (
    <div className="split">
      <Poster
        id={project.id}
        className="poster--full"
        paper={projectStyle(project).paper}
        strip={
          !project.isMine &&
          !project.done &&
          (canApply || status === 'PENDING') && (
            <TearStrip
              label="je postule"
              slots={project.openPlaces}
              taken={isApplying || status === 'PENDING'}
              description={`Postuler, ${plural(project.openPlaces, 'place libre', 'places libres')}`}
              onTear={() => setApplying(true)}
            />
          )
        }
      >
        <ProjectFace project={project} heading="h1" />
        {project.description.split(/\n{2,}/).map((paragraph) => (
          <p key={paragraph} className="poster__text">
            {paragraph}
          </p>
        ))}
        <p className="poster__tools">{project.technologies.join(', ')}</p>
        {project.done && <Stamp>terminé</Stamp>}
        {status === 'PENDING' && (
          <div className="row">
            <Stamp fresh={fresh}>candidature envoyée</Stamp>
            <button
              type="button"
              className="link"
              disabled={withdraw.isPending}
              onClick={() => {
                setApplying(false);
                withdraw.mutate(project.myApplication!.id);
              }}
            >
              Retirer ma candidature
            </button>
          </div>
        )}
        {status === 'ACCEPTED' && !project.done && <Stamp>dans l’équipe</Stamp>}
        {status === 'REJECTED' && <p>Votre candidature n’a pas été retenue.</p>}
        <FormError error={withdraw.error} />
        <p className="poster__foot">
          <span>{project.done ? project.category : `${project.category}, affiché ${since(project.createdAt)}`}</span>
          <span>{placesLabel(project)}</span>
        </p>
      </Poster>
      <div>
        {isApplying && (
          <ApplyForm project={project} onSent={() => setFresh(true)} onCancel={() => setApplying(false)} />
        )}
        {canApply && !applying && (
          <section className="sheet places">
            <h2 className="mid">
              {project.openPlaces > 1 ? `Il reste ${project.openPlaces} places` : 'Il reste une place'}
            </h2>
            <p>Arrachez une languette au bas de l’affiche, puis laissez un mot à {project.author.name}.</p>
            <button type="button" className="btn" onClick={() => setApplying(true)}>
              Écrire mon mot
            </button>
          </section>
        )}
        {project.isMine && <Candidates project={project} />}
        <section className="sheet">
          <h2 className="mid" style={{ marginBottom: 8 }}>
            L’équipe
          </h2>
          <ul>
            {project.members.map((member) => (
              <li key={member.id} className="person">
                <Avatar person={member} size={44} />
                <span>
                  <strong>{member.name}</strong>
                  <br />
                  <span className="muted">{member.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
        {project.isMine && <OwnerTools project={project} />}
      </div>
    </div>
  );
}

export function ProjectDetail() {
  const { projectId = '' } = useParams();
  const project = useProject(projectId);
  const isMissing = (project.error as { status?: number } | null)?.status === 404;
  return (
    <>
      <Link className="back" to="/projects">
        <ArrowLeft size={18} aria-hidden="true" />
        Tous les projets
      </Link>
      {isMissing ? (
        <Empty title="Cette affiche n’est plus là">
          <p>Elle a été retirée, ou l’adresse est incomplète.</p>
          <Link className="btn" to="/projects">
            Voir les projets
          </Link>
        </Empty>
      ) : (
        <Loaded query={project}>{(data) => <Detail key={data.id} project={data} />}</Loaded>
      )}
    </>
  );
}
