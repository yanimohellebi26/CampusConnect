import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProjects } from '../campus/queries';
import { PROJECT_CATEGORIES, type ProjectCategory } from '../campus/types';
import { matchesSearch } from '../lib/search';
import { Empty, Filters, Loaded, PageHead } from '../ui/parts';
import { projectItem } from '../ui/posters';
import { Wall } from '../ui/Wall';

export function Projects() {
  const projects = useProjects();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProjectCategory | null>(null);

  return (
    <>
      <PageHead title="Projets" intro="Une languette au bas de l’affiche, c’est une place dans l’équipe.">
        <Link className="btn" to="/projects/new">
          Afficher un projet
        </Link>
      </PageHead>
      <Filters
        search={search}
        onSearch={setSearch}
        searchLabel="Titre, technologie, personne"
        choices={PROJECT_CATEGORIES}
        choice={category}
        onChoice={setCategory}
        allLabel="Tous"
      />
      <Loaded query={projects}>
        {(all) => {
          const shown = all.filter(
            (project) =>
              (!category || project.category === category) &&
              matchesSearch(search, [
                project.title,
                project.description,
                project.author.name,
                ...project.technologies,
              ]),
          );
          if (shown.length > 0) return <Wall items={shown.map(projectItem)} />;
          return all.length === 0 ? (
            <Empty title="Le mur est nu">
              <p>Personne n’a encore affiché de projet. Le vôtre serait le premier.</p>
              <Link className="btn" to="/projects/new">
                Afficher un projet
              </Link>
            </Empty>
          ) : (
            <Empty title="Aucune affiche ne correspond">
              <p>Essayez un autre mot, ou revoyez tout le mur.</p>
              <button
                type="button"
                className="btn btn--plain"
                onClick={() => {
                  setSearch('');
                  setCategory(null);
                }}
              >
                Tout revoir
              </button>
            </Empty>
          );
        }}
      </Loaded>
    </>
  );
}
