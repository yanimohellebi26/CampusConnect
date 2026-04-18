import React from 'react';
import { Briefcase, MapPin, Clock, Euro, TrendingUp, Star } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function OpportunitiesPage() {
  const opportunities = [
    {
      company: 'Google',
      logo: '🔵',
      position: 'Stage Développeur Backend - Cloud',
      type: 'Stage',
      location: 'Paris, France',
      duration: '6 mois',
      salary: '1400€/mois',
      tags: ['Python', 'Go', 'Kubernetes', 'GCP'],
      matchScore: 95,
      postedDate: 'Il y a 2 jours',
      applicants: 24,
      description: 'Rejoignez l\'équipe Google Cloud pour travailler sur des systèmes distribués à grande échelle.'
    },
    {
      company: 'Meta',
      logo: '🔷',
      position: 'Alternance Data Scientist',
      type: 'Alternance',
      location: 'Paris, France',
      duration: '12-24 mois',
      salary: '1350€/mois',
      tags: ['Python', 'ML', 'TensorFlow', 'PyTorch'],
      matchScore: 88,
      postedDate: 'Il y a 3 jours',
      applicants: 18,
      description: 'Développez des modèles de machine learning pour améliorer l\'expérience utilisateur.'
    },
    {
      company: 'Microsoft',
      logo: '🟦',
      position: 'Stage Développeur Full-Stack',
      type: 'Stage',
      location: 'Lyon, France',
      duration: '4-6 mois',
      salary: '1300€/mois',
      tags: ['React', 'Node.js', 'Azure', 'TypeScript'],
      matchScore: 92,
      postedDate: 'Il y a 5 jours',
      applicants: 32,
      description: 'Participez au développement d\'applications cloud natives sur Azure.'
    },
    {
      company: 'Airbus',
      logo: '✈️',
      position: 'Stage Développeur Systèmes Embarqués',
      type: 'Stage',
      location: 'Toulouse, France',
      duration: '5-6 mois',
      salary: '1100€/mois',
      tags: ['C++', 'Embedded', 'RTOS', 'Linux'],
      matchScore: 75,
      postedDate: 'Il y a 1 semaine',
      applicants: 15,
      description: 'Travaillez sur des systèmes critiques pour l\'aéronautique.'
    },
    {
      company: 'Criteo',
      logo: '🎯',
      position: 'Alternance Machine Learning Engineer',
      type: 'Alternance',
      location: 'Paris, France',
      duration: '12-24 mois',
      salary: '1200€/mois',
      tags: ['Python', 'Scala', 'Spark', 'ML'],
      matchScore: 90,
      postedDate: 'Il y a 1 semaine',
      applicants: 21,
      description: 'Optimisez les algorithmes de recommandation publicitaire à grande échelle.'
    },
    {
      company: 'BlaBlaCar',
      logo: '🚗',
      position: 'Stage Développeur Mobile',
      type: 'Stage',
      location: 'Paris, France',
      duration: '4-6 mois',
      salary: '1150€/mois',
      tags: ['React Native', 'iOS', 'Android', 'GraphQL'],
      matchScore: 82,
      postedDate: 'Il y a 2 semaines',
      applicants: 28,
      description: 'Améliorez l\'application mobile utilisée par des millions d\'utilisateurs.'
    }
  ];

  const getMatchColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-muted-foreground';
  };

  const getTypeColor = (type: string) => {
    return type === 'Stage' 
      ? 'bg-primary/10 text-primary' 
      : 'bg-secondary/10 text-secondary';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Opportunités</h1>
          <p className="text-muted-foreground">Découvrez les stages et alternances qui correspondent à votre profil</p>
        </div>
        <Button className="gap-2">
          <TrendingUp className="w-4 h-4" />
          Mes candidatures
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-2xl font-bold text-primary">{opportunities.length}</div>
          <div className="text-sm text-muted-foreground">Offres disponibles</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-secondary">12</div>
          <div className="text-sm text-muted-foreground">Candidatures en cours</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-accent">5</div>
          <div className="text-sm text-muted-foreground">Entretiens planifiés</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-success">92%</div>
          <div className="text-sm text-muted-foreground">Match moyen</div>
        </Card>
      </div>

      {/* Opportunities List */}
      <div className="space-y-4">
        {opportunities.map((opp, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-all group cursor-pointer">
            <div className="flex gap-6">
              {/* Company Logo */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-3xl">
                  {opp.logo}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {opp.position}
                      </h3>
                      <Badge className={getTypeColor(opp.type)}>
                        {opp.type}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-2">{opp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getMatchColor(opp.matchScore)}`}>
                      {opp.matchScore}%
                    </div>
                    <div className="text-xs text-muted-foreground">Match</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4">
                  {opp.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {opp.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Footer Info */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{opp.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{opp.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-success font-medium">
                    <Euro className="w-4 h-4" />
                    <span>{opp.salary}</span>
                  </div>
                  <div className="ml-auto flex items-center gap-4">
                    <span className="text-xs">{opp.applicants} candidats</span>
                    <span className="text-xs">{opp.postedDate}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                  <Button className="flex-1">
                    Postuler maintenant
                  </Button>
                  <Button variant="outline">
                    <Star className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" size="lg">
          Charger plus d'offres
        </Button>
      </div>
    </div>
  );
}
