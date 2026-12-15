import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, Rocket, BookOpen, Star, CheckCircle, Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useAuthStore } from '../stores/authStore';

interface LandingPageProps {
  onNavigate?: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const navigate = useNavigate();
  const enterVisitorMode = useAuthStore((state) => state.enterVisitorMode);
  const features = [
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Trouvez des coéquipiers pour vos projets et partagez vos connaissances avec la communauté.'
    },
    {
      icon: Rocket,
      title: 'Projets innovants',
      description: 'Créez et découvrez des projets informatiques créés par des étudiants passionnés.'
    },
    {
      icon: BookOpen,
      title: 'Ressources académiques',
      description: 'Accédez à des corrections, notes de cours et retours d\'expérience de stages.'
    }
  ];

  const testimonials = [
    {
      name: 'Alexandre Dubois',
      role: 'Master 2 IA',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      content: 'Campus Connect m\'a permis de trouver des collaborateurs pour mon projet de fin d\'études. Une plateforme indispensable !',
      rating: 5
    },
    {
      name: 'Marie Laurent',
      role: 'Licence 3 Info',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      content: 'Les ressources partagées par les autres étudiants m\'ont énormément aidée pour mes examens. Merci Campus Connect !',
      rating: 5
    },
    {
      name: 'Thomas Chen',
      role: 'Master 1 Cybersécurité',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      content: 'J\'ai trouvé mon stage grâce aux retours d\'expérience partagés sur la plateforme. Vraiment utile !',
      rating: 5
    }
  ];

  const stats = [
    { value: '2,500+', label: 'Étudiants actifs' },
    { value: '850+', label: 'Projets partagés' },
    { value: '1,200+', label: 'Ressources disponibles' },
    { value: '95%', label: 'Satisfaction' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-card/80 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold">CC</span>
            </div>
            <span className="font-semibold">Campus Connect</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/login')}>Connexion</Button>
            <Button onClick={() => navigate('/login')}>Créer mon compte</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                <span className="text-sm font-medium">🎓 Plateforme collaborative étudiante</span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                La plateforme collaborative des étudiants en informatique
              </h1>
              <p className="text-xl text-muted-foreground">
                Connectez-vous avec d'autres étudiants, partagez vos projets, accédez à des ressources académiques et trouvez des opportunités de stage.
              </p>
              <div className="flex items-center gap-4">
                <Button size="lg" className="gap-2" onClick={() => navigate('/login')}>
                  Créer mon compte gratuitement
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    enterVisitorMode();
                    navigate('/dashboard');
                  }}
                >
                  Explorer en visiteur
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index}>
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-8">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1758270704840-0ac001215b55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                  alt="Étudiants collaborant"
                  className="w-full h-full object-cover rounded-xl shadow-2xl"
                />
              </div>
              {/* Floating Cards */}
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success/10 text-success flex items-center justify-center">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold">850+ Projets</div>
                    <div className="text-xs text-muted-foreground">Partagés cette année</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Tout ce dont vous avez besoin</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Campus Connect centralise tous les outils pour réussir vos études en informatique
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 space-y-4 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ce que disent nos utilisateurs</h2>
            <p className="text-lg text-muted-foreground">
              Rejoignez des milliers d'étudiants satisfaits
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-muted-foreground">{testimonial.content}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                    <ImageWithFallback 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 bg-gradient-to-br from-primary to-secondary text-white text-center space-y-6">
            <h2 className="text-3xl font-bold">Prêt à rejoindre la communauté ?</h2>
            <p className="text-lg opacity-90">
              Créez votre compte gratuitement et commencez à collaborer avec des milliers d'étudiants
            </p>
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90"
              onClick={() => navigate('/login')}
            >
              Créer mon compte maintenant
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-bold">CC</span>
                </div>
                <span className="font-semibold">Campus Connect</span>
              </div>
              <p className="text-sm text-muted-foreground">
                La plateforme collaborative des étudiants en informatique
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Tarifs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Témoignages</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ressources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Guide de démarrage</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suivez-nous</h4>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Github className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2025 Campus Connect. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
