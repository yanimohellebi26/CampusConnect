import React from 'react';
import { Calendar as CalendarIcon, MapPin, Users, Clock, Tag, Plus } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Calendar } from '../components/ui/calendar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function EventsPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const upcomingEvents = [
    {
      title: 'Hackathon Cybersécurité 2024',
      description: '24h pour créer un outil de protection des données. Prizes: 3000€ à gagner !',
      image: 'https://images.unsplash.com/photo-1700936655767-7049129f1995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      date: '25 Octobre 2024',
      time: '09:00 - 26 Oct 09:00',
      location: 'Campus Jussieu, Paris',
      category: 'Hackathon',
      attendees: 48,
      maxAttendees: 50,
      organizer: {
        name: 'Thomas Chen',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      },
      tags: ['Cybersécurité', 'Compétition', 'Prize']
    },
    {
      title: 'Workshop React Advanced Patterns',
      description: 'Apprenez les patterns avancés de React: Hooks personnalisés, Context, Performance.',
      image: 'https://images.unsplash.com/photo-1593442257276-1895e27c8ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      date: '28 Octobre 2024',
      time: '14:00 - 18:00',
      location: 'Salle B203, Campus',
      category: 'Workshop',
      attendees: 28,
      maxAttendees: 30,
      organizer: {
        name: 'Sophie Martin',
        avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop'
      },
      tags: ['React', 'Frontend', 'Workshop']
    },
    {
      title: 'Conférence IA & Éthique',
      description: 'Table ronde sur les enjeux éthiques de l\'intelligence artificielle avec des experts du domaine.',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      date: '2 Novembre 2024',
      time: '10:00 - 13:00',
      location: 'Amphithéâtre Turing',
      category: 'Conférence',
      attendees: 156,
      maxAttendees: 200,
      organizer: {
        name: 'Alexandre Dubois',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      },
      tags: ['IA', 'Éthique', 'Conférence']
    },
    {
      title: 'Meetup DevOps - CI/CD Best Practices',
      description: 'Découvrez les meilleures pratiques CI/CD avec GitLab, Docker et Kubernetes.',
      image: 'https://images.unsplash.com/photo-1628017973088-8feb5de8dddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      date: '5 Novembre 2024',
      time: '18:30 - 21:00',
      location: 'Station F, Paris',
      category: 'Meetup',
      attendees: 42,
      maxAttendees: 60,
      organizer: {
        name: 'Marie Laurent',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      tags: ['DevOps', 'Docker', 'Kubernetes']
    },
    {
      title: 'Game Jam 48h - Theme: "Connection"',
      description: 'Créez un jeu vidéo en 48h sur le thème de la connection. Tous niveaux bienvenus !',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      date: '8 Novembre 2024',
      time: '09:00 - 10 Nov 17:00',
      location: 'FabLab Campus',
      category: 'Game Jam',
      attendees: 35,
      maxAttendees: 40,
      organizer: {
        name: 'Lucas Moreau',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      },
      tags: ['Jeux', 'Créativité', 'Compétition']
    }
  ];

  const categories = [
    { name: 'Tous', count: upcomingEvents.length, color: 'bg-muted' },
    { name: 'Hackathon', count: 1, color: 'bg-destructive/10 text-destructive' },
    { name: 'Workshop', count: 1, color: 'bg-primary/10 text-primary' },
    { name: 'Conférence', count: 1, color: 'bg-secondary/10 text-secondary' },
    { name: 'Meetup', count: 1, color: 'bg-accent/10 text-accent' },
    { name: 'Game Jam', count: 1, color: 'bg-warning/10 text-warning' }
  ];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Hackathon': 'bg-destructive/10 text-destructive',
      'Workshop': 'bg-primary/10 text-primary',
      'Conférence': 'bg-secondary/10 text-secondary',
      'Meetup': 'bg-accent/10 text-accent',
      'Game Jam': 'bg-warning/10 text-warning'
    };
    return colors[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Événements</h1>
          <p className="text-muted-foreground">Participez aux événements de la communauté étudiante</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Créer un événement
        </Button>
      </div>

      {/* Categories Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat, index) => (
          <Button
            key={index}
            variant={cat.name === 'Tous' ? 'default' : 'outline'}
            size="sm"
            className="flex-shrink-0"
          >
            {cat.name} ({cat.count})
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Events List */}
        <div className="lg:col-span-2 space-y-4">
          {upcomingEvents.map((event, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
              <div className="flex flex-col md:flex-row">
                {/* Event Image */}
                <div className="md:w-48 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                  <ImageWithFallback 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>

                {/* Event Details */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getCategoryColor(event.category)}>
                          {event.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="w-3.5 h-3.5" />
                          <span>{event.attendees}/{event.maxAttendees}</span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {event.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                        <ImageWithFallback 
                          src={event.organizer.avatar} 
                          alt={event.organizer.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Par {event.organizer.name}
                      </span>
                    </div>
                    <Button size="sm">
                      S'inscrire
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Calendar */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4">Calendrier</h3>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md"
            />
          </Card>

          {/* Quick Stats */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Statistiques</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Événements ce mois</span>
                <span className="font-semibold">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Mes inscriptions</span>
                <span className="font-semibold">5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Événements créés</span>
                <span className="font-semibold">2</span>
              </div>
            </div>
          </Card>

          {/* Popular Tags */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Tags populaires</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'Python', 'IA', 'DevOps', 'Cybersécurité', 'ML', 'Web', 'Mobile'].map((tag, index) => (
                <Badge key={index} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
