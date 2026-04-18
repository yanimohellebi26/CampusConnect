import React from 'react';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PortfolioDark() {
  const projects = [
    {
      title: 'Chatbot IA avec GPT-4',
      category: 'Intelligence Artificielle',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      tech: ['Python', 'GPT-4', 'Flask']
    },
    {
      title: 'E-commerce Platform',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'Mobile Fitness Tracker',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      tech: ['React Native', 'Firebase']
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-magenta-500/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-block mb-6 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm">
            Disponible pour des projets
          </div>
          <h1 className="text-7xl font-bold mb-6 leading-tight">
            Sophie Martin
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent">
              Full-Stack Developer
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl">
            Je crée des expériences web modernes et performantes avec React, Node.js et les technologies d'IA.
          </p>
          <div className="flex items-center gap-4">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-magenta-500 hover:opacity-90">
              Voir mes projets
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-gray-700 hover:bg-gray-900">
              Contactez-moi
            </Button>
          </div>
          <div className="flex items-center gap-6 mt-12">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <Mail className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Projets récents</h2>
          <p className="text-gray-400 mb-16">Découvrez mes dernières réalisations</p>
          
          <div className="space-y-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group relative rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all"
              >
                <div className="grid md:grid-cols-2 gap-8 p-8">
                  <div className="space-y-4">
                    <span className="text-sm text-cyan-400">{project.category}</span>
                    <h3 className="text-3xl font-bold">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1 rounded-full bg-gray-900 border border-gray-800 text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300 mt-4 p-0">
                      Voir le projet <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                  <div className="aspect-video rounded-xl overflow-hidden bg-gray-900">
                    <ImageWithFallback 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent to-gray-900/50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16">Compétences</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Frontend', skills: ['React', 'TypeScript', 'TailwindCSS', 'Next.js'] },
              { title: 'Backend', skills: ['Node.js', 'Python', 'PostgreSQL', 'Docker'] },
              { title: 'AI/ML', skills: ['TensorFlow', 'PyTorch', 'GPT-4', 'Scikit-learn'] }
            ].map((category, index) => (
              <div key={index} className="p-8 rounded-2xl border border-gray-800 bg-gray-900/50">
                <h3 className="text-xl font-bold mb-4 text-cyan-400">{category.title}</h3>
                <ul className="space-y-2 text-gray-400">
                  {category.skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Créons quelque chose
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent">
              d'extraordinaire
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Je suis ouverte aux opportunités de collaboration et aux nouveaux défis
          </p>
          <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-magenta-500 hover:opacity-90">
            Discutons de votre projet
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <p className="text-gray-600">© 2024 Sophie Martin</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-600 hover:text-white transition-colors">GitHub</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
