import React from 'react';
import { Github, Linkedin, Mail, ArrowRight, Code, Database, Brain } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PortfolioGlass() {
  const projects = [
    {
      title: 'Chatbot IA avec GPT-4',
      category: 'Intelligence Artificielle',
      description: 'Assistant conversationnel utilisant GPT-4 pour des réponses contextuelles',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      tech: ['Python', 'GPT-4', 'Flask']
    },
    {
      title: 'E-commerce Platform',
      category: 'Web Development',
      description: 'Plateforme complète avec paiement, gestion produits et analytics',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      tech: ['React', 'Node.js', 'Stripe']
    },
    {
      title: 'Mobile Fitness Tracker',
      category: 'Mobile Development',
      description: 'Application de suivi sportif avec GPS et statistiques avancées',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      tech: ['React Native', 'Firebase']
    }
  ];

  const skills = [
    { name: 'Frontend Development', icon: Code, level: 92 },
    { name: 'Backend & APIs', icon: Database, level: 88 },
    { name: 'AI & Machine Learning', icon: Brain, level: 85 }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="font-bold text-white text-xl">SM</div>
            <div className="flex items-center gap-8">
              <a href="#about" className="text-white/80 hover:text-white transition-colors">About</a>
              <a href="#projects" className="text-white/80 hover:text-white transition-colors">Projects</a>
              <a href="#skills" className="text-white/80 hover:text-white transition-colors">Skills</a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="about" className="min-h-screen flex items-center justify-center px-6 pt-16">
          <div className="max-w-5xl mx-auto w-full">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-white/30 shadow-xl flex-shrink-0">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=200&h=200&fit=crop"
                    alt="Sophie Martin"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-white">
                  <div className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-4">
                    <span className="text-sm">Available for opportunities</span>
                  </div>
                  <h1 className="text-5xl font-bold mb-4">Sophie Martin</h1>
                  <p className="text-2xl text-white/90 mb-6">Full-Stack Developer & AI Enthusiast</p>
                  <p className="text-lg text-white/80 mb-8 leading-relaxed">
                    Créatrice d'expériences web modernes et innovantes. Spécialisée dans React, Node.js 
                    et les technologies d'intelligence artificielle.
                  </p>
                  <div className="flex items-center gap-4">
                    <Button className="bg-white text-purple-600 hover:bg-white/90 gap-2">
                      Voir mes projets
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                    <div className="flex gap-2">
                      <button className="w-10 h-10 rounded-full backdrop-blur-sm bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center">
                        <Github className="w-5 h-5 text-white" />
                      </button>
                      <button className="w-10 h-10 rounded-full backdrop-blur-sm bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center">
                        <Linkedin className="w-5 h-5 text-white" />
                      </button>
                      <button className="w-10 h-10 rounded-full backdrop-blur-sm bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center">
                        <Mail className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-white mb-4">Featured Projects</h2>
              <p className="text-xl text-white/80">Mes réalisations récentes</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all shadow-xl hover:scale-105"
                >
                  <div className="aspect-video rounded-xl overflow-hidden mb-4 bg-white/5">
                    <ImageWithFallback 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-white/80 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-1 rounded bg-white/10 backdrop-blur-sm text-white text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl">
              <h2 className="text-4xl font-bold text-white mb-12 text-center">Compétences</h2>
              <div className="space-y-8">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-white/20 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-white font-medium">{skill.name}</span>
                        </div>
                        <span className="text-white/80 font-medium">{skill.level}%</span>
                      </div>
                      <div className="h-3 rounded-full backdrop-blur-sm bg-white/20 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-white/60 to-white/40 rounded-full transition-all"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl text-center">
              <h2 className="text-5xl font-bold text-white mb-6">Let's Work Together</h2>
              <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
                Vous avez un projet en tête ? Je serais ravie d'en discuter avec vous et de voir comment nous pourrions collaborer.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90 w-full sm:w-auto">
                  <Mail className="w-5 h-5 mr-2" />
                  Me contacter
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white/10 w-full sm:w-auto backdrop-blur-sm"
                >
                  Télécharger CV
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 backdrop-blur-xl bg-white/5 border-t border-white/10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60">© 2024 Sophie Martin. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/60 hover:text-white transition-colors">GitHub</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Email</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
