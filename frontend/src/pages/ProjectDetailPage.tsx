import React, { useState } from 'react';
import { Github, ExternalLink, Users, Star, Eye, Calendar, MessageSquare, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Textarea } from '../components/ui/textarea';

interface ProjectDetailPageProps {
  onNavigate: (page: string) => void;
}

export function ProjectDetailPage({ onNavigate }: ProjectDetailPageProps) {
  const [activeTab, setActiveTab] = useState('details');
  const [comment, setComment] = useState('');

  const project = {
    title: 'Chatbot IA avec GPT-4',
    description: 'Assistant conversationnel intelligent capable de répondre à des questions complexes en utilisant l\'API GPT-4 et maintenir le contexte des conversations sur plusieurs échanges.',
    image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    technologies: ['Python', 'GPT-4', 'Flask', 'React', 'PostgreSQL', 'Docker'],
    author: {
      name: 'Alexandre Dubois',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      title: 'Master 2 IA'
    },
    stats: {
      views: 324,
      stars: 48,
      members: 3
    },
    status: 'En cours',
    createdAt: '15 septembre 2024',
    lastUpdate: '20 octobre 2024'
  };

  const team = [
    {
      name: 'Alexandre Dubois',
      role: 'Chef de projet',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      name: 'Sophie Martin',
      role: 'Développeur Backend',
      avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop'
    },
    {
      name: 'Lucas Moreau',
      role: 'Développeur Frontend',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
    }
  ];

  const comments = [
    {
      author: {
        name: 'Marie Laurent',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      content: 'Excellent projet ! L\'intégration de GPT-4 est vraiment bien réalisée. Avez-vous prévu d\'ajouter un système de mémoire à long terme ?',
      timestamp: 'Il y a 2 heures',
      likes: 5
    },
    {
      author: {
        name: 'Thomas Chen',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      },
      content: 'Très intéressant ! Je serais curieux de voir le code pour comprendre comment vous gérez le contexte des conversations.',
      timestamp: 'Il y a 5 heures',
      likes: 3
    }
  ];

  const gallery = [
    'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    'https://images.unsplash.com/photo-1593442257276-1895e27c8ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600'
  ];

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" className="gap-2" onClick={() => onNavigate('projects')}>
        <ArrowLeft className="w-4 h-4" />
        Retour aux projets
      </Button>

      {/* Hero Image */}
      <div className="aspect-[21/9] rounded-2xl overflow-hidden">
        <ImageWithFallback 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title & Description */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    Par 
                    <span className="text-foreground font-medium ml-1">{project.author.name}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {project.createdAt}
                  </div>
                </div>
              </div>
              <Badge className="bg-primary text-primary-foreground">
                {project.status}
              </Badge>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech, index) => (
                <Badge key={index} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm text-muted-foreground pb-6 border-b border-border">
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{project.stats.views} vues</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4" />
                <span>{project.stats.stars} étoiles</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{project.stats.members} membres</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="details">Détails</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="team">Équipe</TabsTrigger>
              <TabsTrigger value="gallery">Galerie</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-6 mt-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Description</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ce projet utilise l'API GPT-4 d'OpenAI pour créer un assistant conversationnel capable de comprendre et de répondre à des questions complexes. Le système maintient le contexte sur plusieurs échanges, permettant des conversations naturelles et cohérentes.
                </p>
                <h4 className="font-medium mb-3">Fonctionnalités principales :</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Compréhension du langage naturel avec GPT-4</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Maintien du contexte conversationnel sur plusieurs échanges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Interface utilisateur responsive et moderne avec React</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>API REST développée avec Flask et Python</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Stockage des conversations dans PostgreSQL</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Déploiement containerisé avec Docker</span>
                  </li>
                </ul>
              </Card>

              {/* Comments Section */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Commentaires ({comments.length})
                </h3>
                
                {/* Add Comment */}
                <div className="mb-6 pb-6 border-b border-border">
                  <Textarea 
                    placeholder="Ajouter un commentaire..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mb-3"
                  />
                  <div className="flex justify-end">
                    <Button size="sm">Publier</Button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map((comment, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden flex-shrink-0">
                        <ImageWithFallback 
                          src={comment.author.avatar} 
                          alt={comment.author.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="bg-muted rounded-lg p-4">
                          <p className="font-medium text-sm mb-1">{comment.author.name}</p>
                          <p className="text-sm text-muted-foreground">{comment.content}</p>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <button className="hover:text-primary transition-colors">
                            J'aime ({comment.likes})
                          </button>
                          <button className="hover:text-primary transition-colors">Répondre</button>
                          <span>{comment.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="code" className="mt-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Structure du projet</h3>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Github className="w-4 h-4" />
                    Voir sur GitHub
                  </Button>
                </div>
                <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm">
                  <pre className="text-muted-foreground">
{`chatbot-gpt4/
├── backend/
│   ├── app.py
│   ├── models/
│   ├── routes/
│   └── utils/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.tsx
│   └── package.json
├── docker-compose.yml
└── README.md`}
                  </pre>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="mt-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Membres de l'équipe</h3>
                <div className="space-y-4">
                  {team.map((member, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition-colors">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                        <ImageWithFallback 
                          src={member.avatar} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Contacter
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="gallery" className="mt-6">
              <div className="grid md:grid-cols-2 gap-4">
                {gallery.map((image, index) => (
                  <div key={index} className="aspect-video rounded-lg overflow-hidden">
                    <ImageWithFallback 
                      src={image} 
                      alt={`Gallery image ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <Card className="p-6 space-y-3">
            <Button className="w-full gap-2">
              <Users className="w-4 h-4" />
              Rejoindre le projet
            </Button>
            <Button variant="outline" className="w-full gap-2">
              <Star className="w-4 h-4" />
              Ajouter aux favoris
            </Button>
          </Card>

          {/* Links */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Liens</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Github className="w-4 h-4" />
                GitHub Repository
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <ExternalLink className="w-4 h-4" />
                Démo en ligne
              </Button>
            </div>
          </Card>

          {/* Stats */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Statistiques</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Vues</span>
                <span className="font-semibold">{project.stats.views}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Étoiles</span>
                <span className="font-semibold">{project.stats.stars}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Membres</span>
                <span className="font-semibold">{project.stats.members}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Dernière mise à jour</span>
                <span className="font-semibold text-sm">{project.lastUpdate}</span>
              </div>
            </div>
          </Card>

          {/* Team Members */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Équipe ({team.length})</h3>
            <div className="flex -space-x-3">
              {team.map((member, index) => (
                <div 
                  key={index} 
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-card overflow-hidden"
                  title={member.name}
                >
                  <ImageWithFallback 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
