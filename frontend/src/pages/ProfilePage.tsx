import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Calendar, Award, Star, ExternalLink } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');

  const skills = [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'Docker', level: 70 },
    { name: 'AWS', level: 65 }
  ];

  const experiences = [
    {
      role: 'Développeur Full-Stack',
      company: 'Google',
      period: 'Juin 2024 - Sept 2024',
      location: 'Paris, France',
      description: 'Stage de développement sur les outils internes. Travail sur React, Node.js et Google Cloud Platform.',
      technologies: ['React', 'Node.js', 'GCP', 'TypeScript']
    },
    {
      role: 'Développeur Frontend',
      company: 'Startup.io',
      period: 'Juin 2023 - Août 2023',
      location: 'Lyon, France',
      description: 'Développement de l\'interface utilisateur d\'une application SaaS B2B avec React et TailwindCSS.',
      technologies: ['React', 'TailwindCSS', 'Redux']
    }
  ];

  const projects = [
    {
      title: 'Chatbot IA avec GPT-4',
      description: 'Assistant conversationnel intelligent utilisant GPT-4',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      technologies: ['Python', 'GPT-4', 'Flask'],
      stars: 24,
      link: '#'
    },
    {
      title: 'E-commerce Dashboard',
      description: 'Tableau de bord pour gestion de boutique en ligne',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      technologies: ['React', 'Node.js', 'MongoDB'],
      stars: 18,
      link: '#'
    },
    {
      title: 'Mobile Fitness Tracker',
      description: 'Application mobile de suivi sportif',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      technologies: ['React Native', 'Firebase'],
      stars: 32,
      link: '#'
    }
  ];

  const badges = [
    { name: 'Top Contributeur', icon: Award, color: 'text-warning' },
    { name: 'Expert React', icon: Star, color: 'text-primary' },
    { name: 'Mentor', icon: Award, color: 'text-secondary' }
  ];

  return (
    <div className="space-y-6">
      {/* Header with Banner */}
      <Card className="overflow-hidden">
        {/* Banner */}
        <div className="h-48 bg-gradient-to-r from-primary via-secondary to-accent"></div>
        
        {/* Profile Info */}
        <div className="px-8 pb-8">
          <div className="flex flex-col md:flex-row gap-6 -mt-16 relative">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-2xl bg-card border-4 border-card overflow-hidden flex-shrink-0">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1655977237812-ee6beb137203?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200"
                alt="Sophie Martin"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex-1 pt-16 md:pt-4">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold mb-1">Sophie Martin</h1>
                  <p className="text-lg text-muted-foreground mb-3">Étudiante en Master 2 Intelligence Artificielle</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>Paris, France</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Membre depuis Mars 2023</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                  <Button size="sm">
                    Modifier le profil
                  </Button>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-2 mt-4">
                <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                  <Github className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>

              {/* Bio */}
              <p className="mt-4 text-muted-foreground max-w-2xl">
                Passionnée par l'intelligence artificielle et le machine learning. 
                Je travaille actuellement sur des projets de NLP et computer vision. 
                Toujours à la recherche de nouveaux défis et opportunités de collaboration !
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mt-4">
                {badges.map((badge, index) => {
                  const Icon = badge.icon;
                  return (
                    <div key={index} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted">
                      <Icon className={`w-4 h-4 ${badge.color}`} />
                      <span className="text-sm font-medium">{badge.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="overview">Aperçu</TabsTrigger>
              <TabsTrigger value="experiences">Expériences</TabsTrigger>
              <TabsTrigger value="projects">Projets</TabsTrigger>
              <TabsTrigger value="skills">Compétences</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Recent Projects */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Projets récents</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {projects.slice(0, 2).map((project, index) => (
                    <div key={index} className="group cursor-pointer">
                      <div className="aspect-video rounded-lg overflow-hidden mb-3">
                        <ImageWithFallback 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                      <h4 className="font-medium mb-1">{project.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.slice(0, 2).map((tech, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="w-3.5 h-3.5" />
                          <span>{project.stars}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Experience */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Dernière expérience</h3>
                <div className="space-y-4">
                  {experiences[0] && (
                    <div className="border-l-2 border-primary pl-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium">{experiences[0].role}</h4>
                          <p className="text-sm text-muted-foreground">{experiences[0].company}</p>
                        </div>
                        <Badge variant="secondary">{experiences[0].period}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{experiences[0].description}</p>
                      <div className="flex flex-wrap gap-1">
                        {experiences[0].technologies.map((tech, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="experiences" className="space-y-4">
              {experiences.map((exp, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{exp.role}</h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </p>
                    </div>
                    <Badge variant="secondary">{exp.period}</Badge>
                  </div>
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <Badge key={i} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="projects" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {projects.map((project, index) => (
                  <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="aspect-video overflow-hidden">
                      <ImageWithFallback 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold">{project.title}</h3>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.map((tech, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="w-3.5 h-3.5" />
                          <span>{project.stars}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="skills" className="space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Compétences techniques</h3>
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Statistiques</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Projets</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Contributions</span>
                  <span className="font-semibold">248</span>
                </div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Followers</span>
                  <span className="font-semibold">156</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Following</span>
                  <span className="font-semibold">89</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Links */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Liens rapides</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Github className="w-4 h-4" />
                GitHub Profile
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <ExternalLink className="w-4 h-4" />
                Portfolio
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
