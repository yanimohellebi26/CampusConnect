import { Link } from 'react-router-dom';
import { Calendar, Users, FolderKanban, MessageSquare, Heart, Eye } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Dashboard() {
  const feedItems = [
    {
      type: 'project',
      author: {
        name: 'Alexandre Dubois',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        title: 'Master 2 IA'
      },
      content: {
        title: 'Chatbot IA avec GPT-4',
        description: 'Je viens de terminer mon projet de chatbot utilisant l\'API GPT-4. Le bot peut répondre à des questions complexes et maintenir le contexte de la conversation.',
        image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        tags: ['Python', 'GPT-4', 'Flask', 'React']
      },
      stats: { likes: 24, comments: 8, views: 156 },
      timestamp: 'Il y a 2 heures'
    },
    {
      type: 'resource',
      author: {
        name: 'Marie Laurent',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        title: 'Licence 3 Info'
      },
      content: {
        title: 'Correction complète - Examen Algo avancée',
        description: 'J\'ai terminé la correction détaillée de l\'examen d\'algorithmique avancée. Tous les exercices sont expliqués étape par étape.',
        tags: ['Algorithmique', 'L3', 'Correction']
      },
      stats: { likes: 42, comments: 15, views: 289 },
      timestamp: 'Il y a 5 heures'
    },
    {
      type: 'event',
      author: {
        name: 'Thomas Chen',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
        title: 'Master 1 Cybersécurité'
      },
      content: {
        title: 'Hackathon Cybersécurité - 25 octobre',
        description: 'Organisation d\'un hackathon sur le thème de la cybersécurité. 24h pour créer un outil de protection des données. Inscriptions ouvertes !',
        image: 'https://images.unsplash.com/photo-1628017973088-8feb5de8dddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
        tags: ['Événement', 'Hackathon', 'Cybersécurité']
      },
      stats: { likes: 38, comments: 12, views: 234 },
      timestamp: 'Il y a 1 jour'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Hackathon Cybersécurité',
      date: '25 Oct',
      time: '09:00',
      attendees: 42
    },
    {
      title: 'Workshop React Advanced',
      date: '28 Oct',
      time: '14:00',
      attendees: 28
    },
    {
      title: 'Conférence IA & Éthique',
      date: '2 Nov',
      time: '10:00',
      attendees: 156
    }
  ];

  const recentProjects = [
    {
      title: 'Application E-commerce',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      members: 3,
      progress: 75
    },
    {
      title: 'Jeu Mobile Unity',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      members: 4,
      progress: 45
    }
  ];

  const stats = [
    {
      label: 'Projets actifs',
      value: '3',
      icon: FolderKanban,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Messages non lus',
      value: '12',
      icon: MessageSquare,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      label: 'Événements à venir',
      value: '5',
      icon: Calendar,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Bonjour Sophie 👋</h1>
          <p className="text-muted-foreground">Voici ce qui se passe sur Campus Connect aujourd'hui</p>
        </div>
        <Button asChild className="gap-2">
          <Link to="/projects">
            <FolderKanban className="w-4 h-4" />
            Voir les projets
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor} ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Feed - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Fil d'actualités</h2>
          </div>

          {feedItems.map((item, index) => (
            <Card key={index} className="overflow-hidden">
              {/* Author */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                  <ImageWithFallback 
                    src={item.author.avatar} 
                    alt={item.author.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.author.name}</p>
                  <p className="text-xs text-muted-foreground">{item.author.title} • {item.timestamp}</p>
                </div>
              </div>

              {/* Content */}
              <div className="px-4 pb-4 space-y-3">
                <div>
                  <h3 className="font-semibold mb-1">{item.content.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.content.description}</p>
                </div>

                {item.content.image && (
                  <div className="rounded-lg overflow-hidden">
                    <ImageWithFallback 
                      src={item.content.image} 
                      alt={item.content.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {item.content.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Stats & Actions */}
                <div className="flex items-center gap-4 pt-2 border-t border-border text-sm text-muted-foreground">
                  <button className="flex items-center gap-1 hover:text-primary transition-colors">
                    <Heart className="w-4 h-4" />
                    <span>{item.stats.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-primary transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    <span>{item.stats.comments}</span>
                  </button>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{item.stats.views}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Sidebar - 1 column */}
        <div className="space-y-6">
          {/* Upcoming Events */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Événements à venir</h3>
              <Calendar className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex gap-3">
                  <div className="text-center bg-primary/10 text-primary rounded-lg p-2 flex-shrink-0">
                    <div className="text-xs font-medium">{event.date.split(' ')[1]}</div>
                    <div className="text-lg font-bold">{event.date.split(' ')[0]}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <Users className="w-3 h-3" />
                      <span>{event.attendees} participants</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" size="sm" className="w-full mt-4">
              <Link to="/events">Voir tous les événements</Link>
            </Button>
          </Card>

          {/* Recent Projects */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Projets récents</h3>
              <FolderKanban className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {recentProjects.map((project, index) => (
                <div key={index} className="space-y-2">
                  <div className="aspect-video rounded-lg overflow-hidden">
                    <ImageWithFallback 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{project.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex -space-x-2">
                        {[...Array(project.members)].map((_, i) => (
                          <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-card"></div>
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{project.members} membres</span>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>Progression</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
