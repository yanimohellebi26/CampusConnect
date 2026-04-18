import React from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PortfolioMinimal() {
  const projects = [
    {
      title: 'Chatbot IA',
      description: 'Assistant intelligent avec GPT-4',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      link: '#'
    },
    {
      title: 'E-commerce Platform',
      description: 'Application de vente en ligne complète',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      link: '#'
    },
    {
      title: 'Mobile Fitness App',
      description: 'Tracking d\'activité physique',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      link: '#'
    },
    {
      title: 'Dashboard Analytics',
      description: 'Visualisation de données en temps réel',
      image: 'https://images.unsplash.com/photo-1593442257276-1895e27c8ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      link: '#'
    }
  ];

  const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'Machine Learning', 'Docker', 'AWS', 'PostgreSQL'];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-black/10 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-center gap-12">
          <a href="#about" className="hover:opacity-60 transition-opacity">About</a>
          <a href="#projects" className="hover:opacity-60 transition-opacity">Projects</a>
          <a href="#skills" className="hover:opacity-60 transition-opacity">Skills</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-32 h-32 rounded-full bg-black mx-auto mb-8 overflow-hidden">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=200&h=200&fit=crop"
              alt="Sophie Martin"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-5xl mb-4">Sophie Martin</h1>
          <p className="text-2xl text-gray-600 mb-8">Développeuse Full-Stack & Data Scientist</p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Étudiante en Master 2 Intelligence Artificielle, passionnée par le développement web 
            et les technologies d'IA. J'aime créer des applications qui ont un impact réel.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full">
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full">
              <Mail className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl text-center mb-16">Projets sélectionnés</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div key={index} className="group">
                <div className="aspect-video rounded overflow-hidden mb-4 bg-gray-200">
                  <ImageWithFallback 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-3">{project.description}</p>
                <a href={project.link} className="inline-flex items-center gap-2 text-sm hover:opacity-60 transition-opacity">
                  Voir le projet <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl mb-12">Compétences</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <span 
                key={index} 
                className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl mb-6">Travaillons ensemble</h2>
          <p className="text-lg text-gray-600 mb-8">
            Je suis toujours ouverte aux opportunités de collaboration et aux nouveaux projets.
          </p>
          <Button size="lg" className="bg-black text-white hover:bg-gray-800">
            Contactez-moi
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-black/10">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-600">
          © 2024 Sophie Martin. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}
