import { useState } from 'react';
import { FileText, Download, Heart, MessageSquare, Star, Search } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { PrototypeButton } from '../components/PrototypeButton';
import { matchesSearch } from '../lib/search';

const ALL = 'Tous';

export function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(ALL);
  const [selectedType, setSelectedType] = useState(ALL);
  const [selectedYear, setSelectedYear] = useState(ALL);

  const resources = [
    {
      title: 'Correction complète - Examen Algorithmique Avancée 2024',
      type: 'Correction',
      subject: 'Algorithmique',
      year: 'L3',
      professor: 'Pr. Dubois',
      author: {
        name: 'Marie Laurent',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      rating: 4.8,
      downloads: 234,
      likes: 42,
      comments: 15,
      date: '15 Oct 2024'
    },
    {
      title: 'Notes de cours - Bases de données relationnelles',
      type: 'Notes',
      subject: 'Bases de données',
      year: 'L2',
      professor: 'Pr. Martin',
      author: {
        name: 'Thomas Chen',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      },
      rating: 4.6,
      downloads: 189,
      likes: 38,
      comments: 12,
      date: '12 Oct 2024'
    },
    {
      title: 'TD corrigés - Programmation Orientée Objet (Java)',
      type: 'TD',
      subject: 'Programmation',
      year: 'L2',
      professor: 'Pr. Lefebvre',
      author: {
        name: 'Sophie Martin',
        avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop'
      },
      rating: 4.9,
      downloads: 312,
      likes: 67,
      comments: 24,
      date: '10 Oct 2024'
    },
    {
      title: 'Sujet + Correction - Partiel Architecture des Ordinateurs',
      type: 'Examen',
      subject: 'Architecture',
      year: 'L1',
      professor: 'Pr. Rousseau',
      author: {
        name: 'Alexandre Dubois',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      },
      rating: 4.7,
      downloads: 156,
      likes: 29,
      comments: 8,
      date: '8 Oct 2024'
    },
    {
      title: 'Résumé complet - Systèmes d\'exploitation',
      type: 'Résumé',
      subject: 'Systèmes',
      year: 'L3',
      professor: 'Pr. Bernard',
      author: {
        name: 'Lucas Moreau',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      },
      rating: 4.5,
      downloads: 198,
      likes: 34,
      comments: 10,
      date: '5 Oct 2024'
    },
    {
      title: 'Fiche de révision - Réseaux et Protocoles TCP/IP',
      type: 'Fiche',
      subject: 'Réseaux',
      year: 'L3',
      professor: 'Pr. Petit',
      author: {
        name: 'Emma Dubois',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      rating: 4.8,
      downloads: 267,
      likes: 51,
      comments: 18,
      date: '3 Oct 2024'
    }
  ];

  const subjects = [ALL, 'Algorithmique', 'Bases de données', 'Programmation', 'Architecture', 'Systèmes', 'Réseaux'];
  const types = [ALL, 'Correction', 'Notes', 'TD', 'Examen', 'Résumé', 'Fiche'];
  const years = [ALL, 'L1', 'L2', 'L3', 'M1', 'M2'];

  const visibleResources = resources.filter(
    (resource) =>
      matchesSearch(searchQuery, [
        resource.title,
        resource.subject,
        resource.type,
        resource.professor,
        resource.author.name,
      ]) &&
      [ALL, resource.subject].includes(selectedSubject) &&
      [ALL, resource.type].includes(selectedType) &&
      [ALL, resource.year].includes(selectedYear),
  );

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Correction': 'bg-success/10 text-success',
      'Notes': 'bg-primary/10 text-primary',
      'TD': 'bg-secondary/10 text-secondary',
      'Examen': 'bg-warning/10 text-warning',
      'Résumé': 'bg-accent/10 text-accent',
      'Fiche': 'bg-destructive/10 text-destructive'
    };
    return colors[type] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Ressources académiques</h1>
        <p className="text-muted-foreground">Accédez aux corrections, notes de cours et supports partagés par la communauté</p>
      </div>

      {/* Search & Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                aria-label="Rechercher une ressource"
                placeholder="Rechercher une ressource..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input-background"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger aria-label="Matière" className="w-[180px]">
                <SelectValue placeholder="Matière" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {subject === ALL ? 'Toutes les matières' : subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger aria-label="Type" className="w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                {types.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === ALL ? 'Tous les types' : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger aria-label="Année" className="w-[120px]">
                <SelectValue placeholder="Année" />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year === ALL ? 'Toutes' : year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Results */}
      <div role="status" className="text-sm text-muted-foreground mb-4">
        {visibleResources.length === 0
          ? 'Aucune ressource ne correspond à ces critères'
          : visibleResources.length === 1
            ? '1 ressource disponible'
            : `${visibleResources.length} ressources disponibles`}
      </div>

      {/* Resources Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleResources.map((resource) => (
          <Card key={resource.title} className="p-6 hover:shadow-lg transition-all group">
            {/* Icon & Type */}
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${getTypeColor(resource.type)} flex items-center justify-center`}>
                <FileText className="w-6 h-6" />
              </div>
              <Badge className={getTypeColor(resource.type)}>
                {resource.type}
              </Badge>
            </div>

            {/* Title */}
            <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {resource.title}
            </h3>

            {/* Meta Info */}
            <div className="space-y-1 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>{resource.subject}</span>
                <Badge variant="outline" className="text-xs">
                  {resource.year}
                </Badge>
              </div>
              <div>{resource.professor}</div>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                <span className="font-medium">{resource.rating}</span>
                <span className="text-xs">• {resource.date}</span>
              </div>
            </div>

            {/* Author */}
            <div className="flex items-center gap-2 mb-4 pb-4 border-t border-border pt-4">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
              <span className="text-xs text-muted-foreground">Par {resource.author.name}</span>
            </div>

            {/* Stats & Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" />
                  <span>{resource.downloads}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5" />
                  <span>{resource.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{resource.comments}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* CTA Card */}
      <Card className="p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-2 border-dashed">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h3 className="text-xl font-semibold">Partagez vos ressources</h3>
          <p className="text-muted-foreground">
            Vous avez des corrections, notes de cours ou supports qui pourraient aider la communauté ? 
            Le dépôt de fichiers n'est pas encore disponible dans ce prototype.
          </p>
          <PrototypeButton size="lg" className="gap-2">
            <FileText className="w-4 h-4" />
            Ajouter une ressource
          </PrototypeButton>
        </div>
      </Card>
    </div>
  );
}
