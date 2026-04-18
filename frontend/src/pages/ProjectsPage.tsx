import React, { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const projects = [
    {
      title: 'Chatbot IA avec GPT-4',
      description: 'Assistant conversationnel intelligent capable de répondre à des questions complexes en utilisant l\'API GPT-4 et maintenir le contexte des conversations.',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['Python', 'GPT-4', 'Flask', 'React'],
      author: {
        name: 'Alexandre Dubois',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      },
      stats: { views: 324, likes: 48, members: 3 },
      status: 'En cours' as const
    },
    {
      title: 'Plateforme E-commerce',
      description: 'Application web complète de vente en ligne avec gestion des produits, panier, paiement et tableau de bord administrateur.',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      author: {
        name: 'Marie Laurent',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      stats: { views: 289, likes: 42, members: 4 },
      status: 'Terminé' as const
    },
    {
      title: 'Application Mobile Fitness',
      description: 'Application de suivi d\'activité physique avec tracking GPS, statistiques détaillées et partage social.',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['React Native', 'Firebase', 'Maps API'],
      author: {
        name: 'Thomas Chen',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      },
      stats: { views: 412, likes: 67, members: 2 },
      status: 'Recherche collaborateurs' as const
    },
    {
      title: 'Système de Recommandation ML',
      description: 'Algorithme de recommandation basé sur le machine learning pour suggérer des contenus personnalisés.',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn'],
      author: {
        name: 'Sophie Martin',
        avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop'
      },
      stats: { views: 198, likes: 35, members: 2 },
      status: 'En cours' as const
    },
    {
      title: 'Dashboard Analytics',
      description: 'Tableau de bord interactif pour visualiser et analyser des données en temps réel avec graphiques dynamiques.',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['React', 'D3.js', 'TypeScript', 'WebSocket'],
      author: {
        name: 'Lucas Moreau',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      },
      stats: { views: 267, likes: 51, members: 3 },
      status: 'Terminé' as const
    },
    {
      title: 'Jeu Mobile 2D',
      description: 'Jeu d\'arcade mobile développé avec Unity, comprenant 20 niveaux et système de progression.',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['Unity', 'C#', 'Mobile'],
      author: {
        name: 'Emma Dubois',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      stats: { views: 534, likes: 89, members: 5 },
      status: 'Recherche collaborateurs' as const
    }
  ];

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
        <Button className="gap-2" onClick={() => onNavigate('project-detail')}>
          <Plus className="w-4 h-4" />
          Nouveau projet
        </Button>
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
            {projects.length} projets trouvés
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                {...project}
                onClick={() => onNavigate('project-detail')}
              />
            ))}
          </div>
        </div>
      </div>

      {/* FAB - Floating Action Button */}
      <Button 
        size="lg"
        className="fixed bottom-8 right-8 rounded-full w-14 h-14 p-0 shadow-lg"
        onClick={() => onNavigate('project-detail')}
      >
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
}
