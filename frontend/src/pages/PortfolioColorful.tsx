import { Code, Palette, Sparkles, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PortfolioAvatar } from '../components/portfolio/PortfolioAvatar';
import { PortfolioTimeline } from '../components/portfolio/PortfolioTimeline';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { contactLinks, mailUrl, webUrl } from '../lib/portfolio';
import type { PortfolioThemeProps } from '../types/portfolio';

// Couleurs et icônes attribuées à tour de rôle, quel que soit le contenu saisi.
const gradients = [
  'from-purple-500 to-pink-500',
  'from-blue-500 to-cyan-500',
  'from-orange-500 to-red-500',
  'from-green-500 to-emerald-500',
];
const skillIcons = [Code, Zap, Sparkles, Palette];

export function PortfolioColorful({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { personalInfo, projects, skills } = data;
  const mail = mailUrl(data);
  const hasTimeline = data.experiences.length + data.education.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 text-gray-900">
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
            <div className="w-40 h-40 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 p-1 mx-auto mb-8">
              <div className="w-full h-full rounded-full overflow-hidden bg-white text-purple-600 p-1">
                <PortfolioAvatar data={data} className="rounded-full" />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-lg mb-6">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">
                {personalInfo.title}
              </span>
            </div>

            <h1 className="text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>

            <p className="text-2xl text-gray-700 mb-12 max-w-3xl mx-auto whitespace-pre-line">{personalInfo.bio}</p>

            <div className="flex items-center justify-center gap-4 mb-12">
              {projects.length > 0 && (
                <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 shadow-lg">
                  <a href="#projects">Découvrir mes projets</a>
                </Button>
              )}
              {mail && (
                <Button asChild size="lg" variant="outline" className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50">
                  <a href={mail}>Me contacter</a>
                </Button>
              )}
            </div>

            <div className="flex items-center justify-center gap-4">
              {contactLinks(data).map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        {projects.length > 0 && (
          <section id="projects" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-bold mb-16 text-center">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Projets
                </span>
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project, index) => {
                  const gradient = gradients[index % gradients.length];
                  const link = webUrl(project.link);
                  return (
                    <div
                      key={project.id}
                      className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-105"
                    >
                      {project.image && (
                        <div className="aspect-video overflow-hidden">
                          <ImageWithFallback
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                      )}

                      <div className="p-6">
                        <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${gradient} text-white text-sm mb-3`}>
                          Projet #{index + 1}
                        </div>
                        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                        <p className="text-gray-600 mb-3">{project.description}</p>
                        <p className="text-sm text-purple-600">{project.technologies.join(' · ')}</p>
                        {link && (
                          <a href={link} className="inline-block mt-2 font-semibold text-purple-600 hover:underline">
                            Voir le projet
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Skills Section */}
        {skills.length > 0 && (
          <section className="py-32 px-6 bg-white/50 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-bold mb-16 text-center">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Compétences
                </span>
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {skills.map((skill, index) => {
                  const Icon = skillIcons[index % skillIcons.length];
                  return (
                    <div
                      key={skill}
                      className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                    >
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${gradients[index % gradients.length]} flex items-center justify-center mb-4`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold">{skill}</h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Experience & Education */}
        {hasTimeline && (
          <section className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
              <PortfolioTimeline
                data={data}
                headingClass="text-4xl font-bold mb-8 text-purple-600"
                itemClass="bg-white rounded-2xl p-8 shadow-lg"
                accentClass="text-purple-600"
                mutedClass="text-gray-600"
              />
            </div>
          </section>
        )}

        {/* Contact Section */}
        {mail && (
          <section className="py-32 px-6">
            <div className="max-w-4xl mx-auto">
              <div className="relative bg-white rounded-3xl p-12 shadow-2xl overflow-hidden text-center">
                <h2 className="text-5xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Créons ensemble !
                  </span>
                </h2>
                <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 shadow-lg">
                  <a href={mail}>Lancez votre projet</a>
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="py-12 px-6 bg-white/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-600">
              © {new Date().getFullYear()} {personalInfo.name}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
