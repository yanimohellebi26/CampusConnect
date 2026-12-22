import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS, PROJECT_CATEGORIES, PROJECT_STATUSES, PROJECT_TECHNOLOGIES } from '../data/projects';
import { matchesSearch } from '../lib/search';

const COLLAPSED_TECHNOLOGIES = 6;

interface FilterGroupProps {
  title: string;
  options: readonly string[];
  selected: string[];
  onToggle: (option: string) => void;
}

function FilterGroup({ title, options, selected, onToggle }: FilterGroupProps) {
  return (
    <div>
      <h3 className="font-semibold mb-3">{title}</h3>
      <div className="space-y-2">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-2 cursor-pointer group">
            <Checkbox
              aria-label={option}
              checked={selected.includes(option)}
              onCheckedChange={() => onToggle(option)}
            />
            <span className="text-sm group-hover:text-primary transition-colors">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function ProjectsPage() {
  // La recherche vit dans l'adresse : l'en-tête l'ouvre avec /projects?q=…
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') ?? '';
  const setSearchQuery = (q: string) => setSearchParams(q ? { q } : {}, { replace: true });
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [showAllTechnologies, setShowAllTechnologies] = useState(false);

  const toggleFilter = (filter: string) =>
    setSelectedFilters((previous) =>
      previous.includes(filter) ? previous.filter((f) => f !== filter) : [...previous, filter],
    );

  // Dans un groupe, une seule valeur suffit ; les groupes se combinent.
  const matchesGroup = (options: readonly string[], values: string[]) => {
    const active = selectedFilters.filter((filter) => options.includes(filter));
    return active.length === 0 || active.some((filter) => values.includes(filter));
  };

  const visibleProjects = PROJECTS.filter(
    (project) =>
      matchesSearch(searchQuery, [
        project.title,
        project.description,
        project.team[0].name,
        ...project.technologies,
      ]) &&
      matchesGroup(PROJECT_TECHNOLOGIES, project.technologies) &&
      matchesGroup(PROJECT_CATEGORIES, project.categories) &&
      matchesGroup(PROJECT_STATUSES, [project.status]),
  );

  // Une technologie cochée reste visible quand la liste est repliée.
  const technologies = PROJECT_TECHNOLOGIES.filter(
    (technology, index) =>
      showAllTechnologies || index < COLLAPSED_TECHNOLOGIES || selectedFilters.includes(technology),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Projets</h1>
        <p className="text-muted-foreground">Parcourez les projets de démonstration</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          aria-label="Rechercher un projet"
          placeholder="Rechercher un projet..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-input-background"
        />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <Card className="p-6 h-fit lg:sticky lg:top-20 space-y-6">
          <div>
            <FilterGroup
              title="Technologies"
              options={technologies}
              selected={selectedFilters}
              onToggle={toggleFilter}
            />
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground mt-2"
              onClick={() => setShowAllTechnologies(!showAllTechnologies)}
            >
              {showAllTechnologies ? 'Voir moins' : 'Voir plus'}
            </Button>
          </div>
          <FilterGroup
            title="Catégories"
            options={PROJECT_CATEGORIES}
            selected={selectedFilters}
            onToggle={toggleFilter}
          />
          <FilterGroup title="Statut" options={PROJECT_STATUSES} selected={selectedFilters} onToggle={toggleFilter} />
        </Card>

        {/* Projects Grid */}
        <div className="lg:col-span-3">
          {/* Active Filters */}
          {selectedFilters.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedFilters.map((filter) => (
                <Badge key={filter} variant="secondary" className="gap-2">
                  {filter}
                  <button
                    aria-label={`Retirer le filtre ${filter}`}
                    onClick={() => toggleFilter(filter)}
                    className="hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              ))}
              <Button variant="ghost" size="sm" onClick={() => setSelectedFilters([])} className="text-xs">
                Tout effacer
              </Button>
            </div>
          )}

          {/* Results Count */}
          <div role="status" className="mb-4 text-sm text-muted-foreground">
            {visibleProjects.length === 0
              ? 'Aucun projet ne correspond à ces critères'
              : visibleProjects.length === 1
                ? '1 projet trouvé'
                : `${visibleProjects.length} projets trouvés`}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
