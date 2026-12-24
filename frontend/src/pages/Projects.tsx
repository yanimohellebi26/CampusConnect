import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useProjects } from '../campus/queries';
import { PROJECT_CATEGORIES, type Project } from '../campus/types';
import { plural } from '../lib/format';
import { matchesSearch } from '../lib/search';
import { ProjectRow } from '../ui/ProjectRow';
import { Notice, QueryState, usePageTitle } from '../ui/parts';

const SORTS = { recents: 'Plus récents', places: 'Plus de places' } as const;

/** Les filtres vivent dans l'adresse : le bouton Retour et un lien partagé les retrouvent. */
function useFilters() {
  const [params, setParams] = useSearchParams();
  const set = (name: string, value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  return {
    search: params.get('q') ?? '',
    category: params.get('type') ?? '',
    technology: params.get('techno') ?? '',
    onlyOpen: params.has('places'),
    sort: params.get('tri') === 'places' ? ('places' as const) : ('recents' as const),
    set,
    clear: () => setParams({}, { replace: true, preventScrollReset: true }),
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
    <form className="filter" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="filter__search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          aria-label="Rechercher un projet"
          placeholder="Titre, techno, nom"
          value={filters.search}
          onChange={(event) => filters.set('q', event.target.value)}
        />
      </div>
      <fieldset className="filter__types">
        <legend>Domaine</legend>
        {['', ...PROJECT_CATEGORIES].map((category) => (
          <label key={category}>
            <input
              type="radio"
              name="type"
              checked={filters.category === category}
              onChange={() => filters.set('type', category)}
            />
            <span>{category || 'Tous'}</span>
            <span className="filter__count" aria-hidden="true">
              {category ? pool.filter((project) => project.category === category).length : pool.length}
            </span>
          </label>
        ))}
      </fieldset>
      <label className="filter__check">
        <input
          type="checkbox"
          checked={filters.onlyOpen}
          onChange={(event) => filters.set('places', event.target.checked ? '1' : null)}
        />
        <span>Avec des places</span>
      </label>
      <label className="filter__select">
        <span>Techno</span>
        <select value={filters.technology} onChange={(event) => filters.set('techno', event.target.value)}>
          <option value="">Toutes les technos</option>
          {technologies.map((technology) => (
            <option key={technology}>{technology}</option>
          ))}
        </select>
      </label>
    </form>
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
        <ul className="projects">
          {shown.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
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
