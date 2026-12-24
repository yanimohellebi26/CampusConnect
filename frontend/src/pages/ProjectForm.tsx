import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAction, useProject } from '../campus/queries';
import { PROJECT_CATEGORIES, type Project, type ProjectCategory, type ProjectInput } from '../campus/types';
import { Field, FormError, Loaded, PageHead } from '../ui/parts';
import { Poster, projectStyle } from '../ui/Poster';
import { ProjectFace } from '../ui/posters';
import { TabsPreview } from '../ui/TearStrip';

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
  const save = useAction(['projects'], (source, input: ProjectInput) =>
    project ? source.updateProject(project.id, input) : source.createProject(input),
  );
  const [draft, setDraft] = useState<ProjectInput>(
    project ?? { title: '', description: '', category: PROJECT_CATEGORIES[0], technologies: [], openPlaces: 2 },
  );
  const face = { ...draft, id: project?.id ?? 'brouillon', title: draft.title || 'Le titre de votre projet' } as Project;
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    save.mutate(readForm(event.currentTarget), {
      onSuccess: (saved) => navigate(`/projects/${saved.id}`, { replace: true }),
    });
  };
  return (
    <div className="compose">
    <form
      className="sheet form"
      onSubmit={onSubmit}
      onInput={(event) => setDraft(readForm(event.currentTarget))}
    >
      <Field label="Titre">
        {(field) => (
          <input
            {...field}
            className="input"
            name="title"
            required
            minLength={3}
            maxLength={80}
            defaultValue={project?.title}
          />
        )}
      </Field>
      <Field label="Le projet" hint="Ce qui existe déjà, puis qui vous cherchez.">
        {(field) => (
          <textarea
            {...field}
            className="input input--area"
            name="description"
            required
            minLength={10}
            maxLength={2000}
            defaultValue={project?.description}
          />
        )}
      </Field>
      <div className="form__pair">
        <Field label="Catégorie">
          {(field) => (
            <select {...field} className="input" name="category" defaultValue={project?.category}>
              {PROJECT_CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Places libres" hint="Autant de languettes, 8 au plus.">
          {(field) => (
            <input
              {...field}
              className="input"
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
          <input
            {...field}
            className="input"
            name="technologies"
            maxLength={200}
            defaultValue={project?.technologies.join(', ')}
          />
        )}
      </Field>
      <FormError error={save.error} />
      <div className="row">
        <button type="submit" className="btn" disabled={save.isPending}>
          {project ? 'Enregistrer' : 'Accrocher l’affiche'}
        </button>
        <button type="button" className="link" onClick={() => navigate(-1)}>
          Annuler
        </button>
      </div>
    </form>
      <div className="compose__preview" aria-hidden="true">
        <Poster
          id="affiche-brouillon"
          paper={projectStyle(face).paper}
          strip={<TabsPreview label="je postule" slots={draft.openPlaces} />}
        >
          <ProjectFace project={face} heading="p" />
          <p className="poster__text">{draft.description.split('\n')[0] || 'Votre texte s’affichera ici.'}</p>
          <p className="poster__tools">{draft.technologies.join(', ')}</p>
        </Poster>
      </div>
    </div>
  );
}

export function NewProject() {
  return (
    <>
      <PageHead title="Afficher un projet" />
      <Form />
    </>
  );
}

export function EditProject() {
  const { projectId = '' } = useParams();
  const project = useProject(projectId);
  return (
    <>
      <PageHead title="Modifier l’affiche" />
      <Loaded query={project}>
        {(data) => (data.isMine ? <Form project={data} /> : <Navigate to={`/projects/${data.id}`} replace />)}
      </Loaded>
    </>
  );
}
