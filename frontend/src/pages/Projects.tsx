import { Link } from 'react-router-dom';
import { useProjects } from '../campus/queries';
import { PROJECT_CATEGORIES, type Project } from '../campus/types';
import { plural } from '../lib/format';
import { matchesSearch } from '../lib/search';
import { useUrlFilters } from '../lib/urlFilters';
import { Choices, FilterForm, SearchBox, SelectFilter } from '../ui/Filter';
import { ProjectRow } from '../ui/ProjectRow';
import { Notice, QueryState, usePageTitle } from '../ui/parts';

const SORTS = { recents: 'Plus récents', places: 'Plus de places' } as const;

function useFilters() {
  const { get, set, clear } = useUrlFilters();
  return {
    search: get('q'),
    category: get('type'),
    technology: get('techno'),
    onlyOpen: get('places') !== '',
    sort: get('tri') === 'places' ? ('places' as const) : ('recents' as const),
    set,
    clear,
  };
}

type Filters = ReturnType<typeof useFilters>;

const matches = (project: Project, { search, technology, onlyOpen }: Filters) =>
  (!technology || project.technologies.includes(technology)) &&
  (!onlyOpen || (!project.done && project.openPlaces > 0)) &&
  matchesSearch(search, [project.title, project.description, project.author.name, ...project.technologies]);

function FilterPanel({ filters, projects }: { filters: Filters; projects: Project[] }) {
  // Le nombre annoncé tient compte des autres filtres : zéro prévient avant de cliquer.
  const pool = projects.filter((project) => matches(project, filters));
  const technologies = [...new Set(projects.flatMap((project) => project.technologies))].sort((a, b) =>
    a.localeCompare(b, 'fr'),
  );
  return (
    <FilterForm>
      <SearchBox
        label="Rechercher un projet"
        placeholder="Titre, techno, nom"
        value={filters.search}
        onChange={(value) => filters.set('q', value)}
      />
      <Choices
        legend="Domaine"
        name="type"
        all="Tous"
        options={PROJECT_CATEGORIES}
        value={filters.category}
        onChange={(value) => filters.set('type', value)}
        count={(category) => pool.filter((project) => !category || project.category === category).length}
      />
      <label className="filter__check">
        <input
          type="checkbox"
          checked={filters.onlyOpen}
          onChange={(event) => filters.set('places', event.target.checked ? '1' : null)}
        />
        <span>Avec des places</span>
      </label>
      <SelectFilter
        label="Techno"
        all="Toutes les technos"
        options={technologies}
        value={filters.technology}
        onChange={(value) => filters.set('techno', value)}
      />
    </FilterForm>
  );
}

function Results({ filters, projects }: { filters: Filters; projects: Project[] }) {
  const shown = projects.filter(
    (project) => (!filters.category || project.category === filters.category) && matches(project, filters),
  );
  if (filters.sort === 'places') shown.sort((a, b) => b.openPlaces - a.openPlaces);

  if (projects.length === 0) {
    return (
      <Notice title="Aucun projet pour l’instant">
        <p>Vous avez une idée ? Publiez-la et dites de qui vous avez besoin.</p>
        <Link className="button" to="/projects/new">
          Proposer un projet
        </Link>
      </Notice>
    );
  }
  return (
    <>
      <div className="results__head">
        <p role="status">{plural(shown.length, 'projet')}</p>
        <label className="filter__select">
          <span>Trier par</span>
          <select
            value={filters.sort}
            onChange={(event) => filters.set('tri', event.target.value === 'places' ? 'places' : null)}
          >
            {Object.entries(SORTS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {shown.length > 0 ? (
        <>
          <h2 className="sr-only">Résultats</h2>
          <ul className="projects">
            {shown.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </ul>
        </>
      ) : (
        <Notice title="Aucun projet ne correspond">
          <p>Essayez un autre mot, ou enlevez un filtre.</p>
          <button type="button" className="button button--quiet" onClick={filters.clear}>
            Effacer les filtres
          </button>
        </Notice>
      )}
    </>
  );
}

export function Projects() {
  usePageTitle('Projets');
  const projects = useProjects();
  const filters = useFilters();
  return (
    <div className="wrap">
      <header className="pagetitle">
        <h1>Projets</h1>
        <Link className="button" to="/projects/new">
          Proposer un projet
        </Link>
      </header>
      <QueryState query={projects}>
        {(all) => (
          <div className="results">
            <FilterPanel filters={filters} projects={all} />
            <div>
              <Results filters={filters} projects={all} />
            </div>
          </div>
        )}
      </QueryState>
    </div>
  );
}
