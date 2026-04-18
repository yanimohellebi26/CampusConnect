import React from 'react';
import { Github, Linkedin, Mail, Sparkles, Code, Palette, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PortfolioColorful() {
  const projects = [
    {
      title: 'Chatbot IA',
      description: 'Assistant intelligent avec GPT-4 et analyse sémantique',
      image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'E-commerce Platform',
      description: 'Solution complète de vente en ligne avec paiement intégré',
      image: 'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Fitness Mobile App',
      description: 'Application de tracking sportif avec gamification',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Visualisation de données en temps réel avec D3.js',
      image: 'https://images.unsplash.com/photo-1593442257276-1895e27c8ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const skills = [
    { name: 'React', color: 'bg-gradient-to-r from-blue-500 to-cyan-500', icon: Code },
    { name: 'TypeScript', color: 'bg-gradient-to-r from-blue-600 to-blue-400', icon: Code },
    { name: 'Node.js', color: 'bg-gradient-to-r from-green-600 to-green-400', icon: Zap },
    { name: 'Python', color: 'bg-gradient-to-r from-yellow-500 to-blue-500', icon: Code },
    { name: 'AI/ML', color: 'bg-gradient-to-r from-purple-500 to-pink-500', icon: Sparkles },
    { name: 'UI/UX', color: 'bg-gradient-to-r from-pink-500 to-rose-500', icon: Palette }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-5xl mx-auto text-center">
            <div className="w-40 h-40 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 p-1 mx-auto mb-8 animate-pulse">
              <div className="w-full h-full rounded-full overflow-hidden bg-white p-1">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=200&h=200&fit=crop"
                  alt="Sophie Martin"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-lg mb-6">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">
                Créative Developer
              </span>
            </div>
            
            <h1 className="text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Sophie Martin
              </span>
            </h1>
            
            <p className="text-2xl text-gray-700 mb-12 max-w-3xl mx-auto">
              Je transforme des idées créatives en expériences digitales colorées et engageantes ✨
            </p>
            
            <div className="flex items-center justify-center gap-4 mb-12">
              <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 shadow-lg">
                Découvrir mes projets
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50">
                Me contacter
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-4">
              {[
                { icon: Github, color: 'from-gray-600 to-gray-800' },
                { icon: Linkedin, color: 'from-blue-600 to-blue-800' },
                { icon: Mail, color: 'from-pink-600 to-pink-800' }
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <button
                    key={index}
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${social.color} text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg`}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Projets Créatifs
                </span>
              </h2>
              <p className="text-xl text-gray-600">Chaque projet est une nouvelle aventure colorée</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                  
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${project.gradient} text-white text-sm mb-3`}>
                      Projet #{index + 1}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-600">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-32 px-6 bg-white/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Compétences
                </span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={index}
                    className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                  >
                    <div className={`w-16 h-16 rounded-2xl ${skill.color} flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">{skill.name}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-white rounded-3xl p-12 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-10"></div>
              <div className="relative z-10 text-center">
                <h2 className="text-5xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Créons ensemble !
                  </span>
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Prêt à donner vie à vos idées les plus colorées ? Discutons-en autour d'un café virtuel ☕
                </p>
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 shadow-lg">
                  Lancez votre projet
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 bg-white/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-600">
              Fait avec{' '}
              <span className="text-red-500 animate-pulse inline-block">❤️</span>
              {' '}par Sophie Martin © 2024
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
