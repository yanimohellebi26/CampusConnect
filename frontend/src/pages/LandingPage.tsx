import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, FolderKanban, Github, MessageSquare, Palette, Rocket, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PROJECTS } from '../data/projects';
import { useAuthStore } from '../stores/authStore';

const REPOSITORY_URL = 'https://github.com/yanimohellebi26/CampusConnect';

const features = [
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Trouver des coéquipiers pour un projet et échanger dans des salons par matière.',
  },
  {
    icon: Rocket,
    title: 'Projets étudiants',
    description: 'Présenter ses projets et parcourir ceux des autres par technologie, catégorie ou statut.',
  },
  {
    icon: BookOpen,
    title: 'Ressources académiques',
    description: "Retrouver corrections, notes de cours et retours d'expérience de stages au même endroit.",
  },
];

// Uniquement ce qui fonctionne dans la démo.
const prototypeContents = [
  {
    icon: FolderKanban,
    title: `${PROJECTS.length} projets d'exemple`,
    description: 'Recherche, filtres et page de détail pour chaque projet.',
  },
  {
    icon: Palette,
    title: '5 thèmes de portfolio',
    description: "Un générateur qui affiche vos informations dans l'aperçu.",
  },
  {
    icon: MessageSquare,
    title: 'Des discussions locales',
    description: 'Les messages envoyés restent dans votre navigateur.',
  },
];

export function LandingPage() {
  const navigate = useNavigate();
  const enterVisitorMode = useAuthStore((state) => state.enterVisitorMode);

  const explore = () => {
    enterVisitorMode();
    navigate('/dashboard');
  };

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
          <Button variant="ghost" onClick={() => navigate('/login')}>Connexion</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                <span className="text-sm font-medium">Prototype, données de démonstration</span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                La plateforme collaborative des étudiants en informatique
              </h1>
              <p className="text-xl text-muted-foreground">
                Projets d'équipe, portfolio, ressources de cours, retours de stages et événements du campus, réunis dans
                un seul espace.
              </p>
              <div className="flex items-center gap-4">
                <Button size="lg" className="gap-2" onClick={explore}>
                  Explorer en visiteur
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button asChild size="lg" variant="outline" className="gap-2">
                  <a href={REPOSITORY_URL}>
                    <Github className="w-5 h-5" />
                    Voir le code
                  </a>
                </Button>
              </div>
            </div>
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270704840-0ac001215b55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt="Étudiants travaillant ensemble"
                className="w-full h-full object-cover rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">L'idée de Campus Connect</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="p-6 space-y-4">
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

      {/* Prototype Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ce que vous pouvez essayer</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Le prototype tourne sans serveur. Les personnes, projets, avis et offres affichés sont fictifs, et rien de
              ce que vous saisissez n'est envoyé.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {prototypeContents.map((item) => (
              <Card key={item.title} className="p-6 space-y-4">
                <item.icon className="w-6 h-6 text-primary" />
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" onClick={explore}>
              Ouvrir la démonstration
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>Campus Connect, prototype sous licence MIT</p>
          <a href={REPOSITORY_URL} className="hover:text-foreground transition-colors">
            Code source sur GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
