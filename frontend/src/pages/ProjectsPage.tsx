import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';

export function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const technologies = [
    'React', 'Python', 'Node.js', 'TypeScript', 'MongoDB', 
    'Firebase', 'TensorFlow', 'Unity', 'React Native', 'Docker'
  ];

  const categories = [
    'Web', 'Mobile', 'IA/ML', 'Jeux', 'DevOps', 'Cybersécurité'
  ];

  const statuses = ['En cours', 'Terminé', 'Recherche collaborateurs'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projets</h1>
          <p className="text-muted-foreground">Découvrez et rejoignez des projets innovants</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Rechercher un projet..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background"
            />
          </div>
        </div>
        <Button variant="outline" className="gap-2 lg:w-auto">
          <Filter className="w-4 h-4" />
          Filtres
        </Button>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <Card className="p-6 h-fit lg:sticky lg:top-20 space-y-6">
          {/* Technologies */}
          <div>
            <h3 className="font-semibold mb-3">Technologies</h3>
            <div className="space-y-2">
              {technologies.slice(0, 6).map((tech) => (
                <label key={tech} className="flex items-center gap-2 cursor-pointer group">
                  <Checkbox />
                  <span className="text-sm group-hover:text-primary transition-colors">{tech}</span>
                </label>
              ))}
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                Voir plus
              </Button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-3">Catégories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category} className="flex items-center gap-2 cursor-pointer group">
                  <Checkbox />
                  <span className="text-sm group-hover:text-primary transition-colors">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <h3 className="font-semibold mb-3">Statut</h3>
            <div className="space-y-2">
              {statuses.map((status) => (
                <label key={status} className="flex items-center gap-2 cursor-pointer group">
                  <Checkbox />
                  <span className="text-sm group-hover:text-primary transition-colors">{status}</span>
                </label>
              ))}
            </div>
          </div>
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
                    onClick={() => setSelectedFilters(selectedFilters.filter(f => f !== filter))}
                    className="hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              ))}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setSelectedFilters([])}
                className="text-xs"
              >
                Tout effacer
              </Button>
            </div>
          )}

          {/* Results Count */}
          <div className="mb-4 text-sm text-muted-foreground">
            {PROJECTS.length} projets trouvés
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
