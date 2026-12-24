import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAction, useProject } from '../campus/queries';
import { useSession } from '../campus/session';
import { PROJECT_CATEGORIES, type Project, type ProjectCategory, type ProjectInput } from '../campus/types';
import { Field, FormError, PageTitle, Preview, QueryState } from '../ui/parts';
import { ProjectRow } from '../ui/ProjectRow';

function readForm(form: HTMLFormElement): ProjectInput {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name)).trim();
  return {
    title: text('title'),
    description: text('description'),
    category: text('category') as ProjectCategory,
    technologies: [...new Set(text('technologies').split(',').map((item) => item.trim()).filter(Boolean))].slice(0, 10),
    openPlaces: Number(data.get('openPlaces')),
  };
}

function Form({ project }: { project?: Project }) {
  const navigate = useNavigate();
  const me = useSession((state) => state.me)!;
  const save = useAction(['projects'], (source, input: ProjectInput) =>
    project ? source.updateProject(project.id, input) : source.createProject(input),
  );
  const [input, setInput] = useState<ProjectInput>(
    project ?? { title: '', description: '', category: PROJECT_CATEGORIES[0], technologies: [], openPlaces: 2 },
  );
  const draft: Project = {
    id: 'brouillon',
    done: false,
    createdAt: new Date().toISOString(),
    author: { id: me.id, name: `${me.firstName} ${me.lastName}` },
    members: [],
    isMine: false,
    myApplication: null,
    ...project,
    ...input,
    applications: [],
    title: input.title || 'Le titre de votre projet',
    description: input.description || 'Votre texte s’affichera ici.',
  };
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    save.mutate(readForm(event.currentTarget), {
      onSuccess: (saved) => navigate(`/projects/${saved.id}`, { replace: true }),
    });
  };
  return (
    <div className="compose">
      <form className="form" onSubmit={onSubmit} onInput={(event) => setInput(readForm(event.currentTarget))}>
        <Field label="Titre">
          {(field) => (
            <input {...field} name="title" required minLength={3} maxLength={80} defaultValue={project?.title} />
          )}
        </Field>
        <Field label="Description" hint="Ce qui existe déjà, puis qui vous cherchez.">
          {(field) => (
            <textarea
              {...field}
              name="description"
              required
              minLength={10}
              maxLength={2000}
              rows={8}
              defaultValue={project?.description}
            />
          )}
        </Field>
        <div className="form__pair">
          <Field label="Domaine">
            {(field) => (
              <select {...field} name="category" defaultValue={project?.category}>
                {PROJECT_CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Places libres" hint="8 au maximum.">
            {(field) => (
              <input
                {...field}
                type="number"
                name="openPlaces"
                required
                min={0}
                max={8}
                defaultValue={project?.openPlaces ?? 2}
              />
            )}
          </Field>
        </div>
        <Field label="Technologies" hint="Séparées par des virgules.">
          {(field) => (
            <input {...field} name="technologies" maxLength={200} defaultValue={project?.technologies.join(', ')} />
          )}
        </Field>
        <FormError error={save.error} />
        <div className="form__end">
          <button type="submit" className="button" disabled={save.isPending}>
            {project ? 'Enregistrer' : 'Publier le projet'}
          </button>
          <button type="button" className="textbutton" onClick={() => navigate(-1)}>
            Annuler
          </button>
        </div>
      </form>
      <Preview>
        <ProjectRow project={draft} />
      </Preview>
    </div>
  );
}

export function NewProject() {
  return (
    <div className="wrap">
      <Link className="backlink" to="/projects">
        <ArrowLeft size={18} aria-hidden="true" />
        Projets
      </Link>
      <PageTitle title="Proposer un projet" />
      <Form />
    </div>
  );
}

export function EditProject() {
  const { projectId = '' } = useParams();
  const project = useProject(projectId);
  return (
    <div className="wrap">
      <Link className="backlink" to={`/projects/${projectId}`}>
        <ArrowLeft size={18} aria-hidden="true" />
        Retour au projet
      </Link>
      <PageTitle title="Modifier le projet" />
      <QueryState query={project}>
        {(data) => (data.isMine ? <Form project={data} /> : <Navigate to={`/projects/${data.id}`} replace />)}
      </QueryState>
    </div>
  );
}
