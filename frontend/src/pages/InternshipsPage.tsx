import React from 'react';
import { Building2, Star, TrendingUp, MapPin, Euro, Users } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

export function InternshipsPage() {
  const companies = [
    {
      name: 'Google',
      logo: '🔵',
      rating: 4.8,
      reviews: 42,
      salary: '1400€/mois',
      location: 'Paris',
      sectors: ['Cloud', 'IA', 'Mobile'],
      stats: {
        ambiance: 95,
        apprentissage: 92,
        management: 88,
        integration: 90,
        remuneration: 98
      }
    },
    {
      name: 'Meta',
      logo: '🔷',
      rating: 4.6,
      reviews: 28,
      salary: '1350€/mois',
      location: 'Paris',
      sectors: ['Web', 'AR/VR', 'Data'],
      stats: {
        ambiance: 88,
        apprentissage: 90,
        management: 85,
        integration: 87,
        remuneration: 95
      }
    },
    {
      name: 'Microsoft',
      logo: '🟦',
      rating: 4.7,
      reviews: 35,
      salary: '1300€/mois',
      location: 'Lyon',
      sectors: ['Cloud', 'DevOps', 'IA'],
      stats: {
        ambiance: 90,
        apprentissage: 94,
        management: 89,
        integration: 92,
        remuneration: 92
      }
    },
    {
      name: 'Airbus',
      logo: '✈️',
      rating: 4.5,
      reviews: 31,
      salary: '1100€/mois',
      location: 'Toulouse',
      sectors: ['Embarqué', 'Sécurité', 'IA'],
      stats: {
        ambiance: 85,
        apprentissage: 88,
        management: 82,
        integration: 86,
        remuneration: 80
      }
    },
    {
      name: 'Amazon',
      logo: '📦',
      rating: 4.4,
      reviews: 38,
      salary: '1250€/mois',
      location: 'Paris',
      sectors: ['Cloud', 'E-commerce', 'Logistique'],
      stats: {
        ambiance: 80,
        apprentissage: 90,
        management: 78,
        integration: 82,
        remuneration: 90
      }
    },
    {
      name: 'Criteo',
      logo: '🎯',
      rating: 4.6,
      reviews: 24,
      salary: '1200€/mois',
      location: 'Paris',
      sectors: ['AdTech', 'Big Data', 'ML'],
      stats: {
        ambiance: 92,
        apprentissage: 89,
        management: 87,
        integration: 91,
        remuneration: 88
      }
    }
  ];

  const recentReviews = [
    {
      company: 'Google',
      author: {
        name: 'Alexandre Dubois',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      },
      position: 'Stage Développeur Backend',
      period: 'Juin - Août 2024',
      rating: 5,
      review: 'Excellente expérience ! L\'équipe était très accueillante et les projets vraiment intéressants. J\'ai beaucoup appris sur le développement à grande échelle.',
      helpful: 12
    },
    {
      company: 'Microsoft',
      author: {
        name: 'Sophie Martin',
        avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop'
      },
      position: 'Stage Data Scientist',
      period: 'Avril - Juillet 2024',
      rating: 5,
      review: 'Superbe opportunité d\'apprendre les technologies cloud et l\'IA. Mentorat de qualité et projets challengeants.',
      helpful: 8
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Retours de stages</h1>
        <p className="text-muted-foreground">Découvrez les expériences des étudiants en entreprise</p>
      </div>

      {/* Stats Banner */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-2xl font-bold text-primary">156</div>
          <div className="text-sm text-muted-foreground">Entreprises</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-secondary">428</div>
          <div className="text-sm text-muted-foreground">Retours</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-accent">4.6</div>
          <div className="text-sm text-muted-foreground">Note moyenne</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-success">1,250€</div>
          <div className="text-sm text-muted-foreground">Salaire moyen</div>
        </Card>
      </div>

      {/* Companies Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Entreprises populaires</h2>
          <Button variant="ghost" size="sm">Voir tout</Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all cursor-pointer group">
              {/* Company Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{company.logo}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                    {company.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      <span className="font-semibold">{company.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({company.reviews} avis)
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {company.sectors.map((sector, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {sector}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-2 mb-4">
                {Object.entries(company.stats).slice(0, 3).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-muted-foreground capitalize">
                        {key === 'apprentissage' ? 'Apprentissage' : 
                         key === 'ambiance' ? 'Ambiance' :
                         key === 'management' ? 'Management' :
                         key === 'integration' ? 'Intégration' : 'Rémunération'}
                      </span>
                      <span className="font-medium">{value}%</span>
                    </div>
                    <Progress value={value} className="h-1.5" />
                  </div>
                ))}
              </div>

              {/* Info Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-border text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{company.location}</span>
                </div>
                <div className="flex items-center gap-1 font-medium text-success">
                  <Euro className="w-3.5 h-3.5" />
                  <span>{company.salary}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Reviews */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Retours récents</h2>
          <Button variant="ghost" size="sm">Voir tout</Button>
        </div>
        <div className="space-y-4">
          {recentReviews.map((review, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden flex-shrink-0">
                  {/* Avatar */}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold">{review.author.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {review.position} chez {review.company}
                      </p>
                      <p className="text-xs text-muted-foreground">{review.period}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-3">{review.review}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      👍 Utile ({review.helpful})
                    </button>
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      Répondre
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Card className="p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-2 border-dashed">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h3 className="text-xl font-semibold">Partagez votre expérience</h3>
          <p className="text-muted-foreground">
            Vous avez effectué un stage ? Aidez les futurs stagiaires en partageant votre retour d'expérience !
          </p>
          <Button size="lg" className="gap-2">
            <Building2 className="w-4 h-4" />
            Ajouter un retour de stage
          </Button>
        </div>
      </Card>
    </div>
  );
}
