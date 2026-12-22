import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PortfolioTimeline } from '../components/portfolio/PortfolioTimeline';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { contactLinks, mailUrl, webUrl } from '../lib/portfolio';
import type { PortfolioThemeProps } from '../types/portfolio';

export function PortfolioDark({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { personalInfo, projects, skills } = data;
  const mail = mailUrl(data);
  const links = contactLinks(data);
  const hasTimeline = data.experiences.length + data.education.length > 0;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto relative z-10">
          <h1 className="text-7xl font-bold mb-6 leading-tight">
            {personalInfo.name}
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              {personalInfo.title}
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl whitespace-pre-line">{personalInfo.bio}</p>
          <div className="flex items-center gap-4">
            {projects.length > 0 && (
              <Button asChild size="lg" className="bg-gradient-to-r from-cyan-500 to-pink-500 hover:opacity-90">
                <a href="#projects">
                  Voir mes projets
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            )}
            {mail && (
              <Button asChild size="lg" variant="outline" className="border-gray-700 bg-gray-900 text-white">
                <a href={mail}>Contactez-moi</a>
              </Button>
            )}
          </div>
          <div className="flex items-center gap-6 mt-12">
            {links.map(({ label, href, icon: Icon }) => (
              <Button key={label} asChild variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <a href={href} aria-label={label}>
                  <Icon className="w-5 h-5" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {projects.length > 0 && (
        <section id="projects" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-16">Projets récents</h2>

            <div className="space-y-8">
              {projects.map((project) => {
                const link = webUrl(project.link);
                return (
                  <div
                    key={project.id}
                    className="group relative rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all"
                  >
                    <div className="grid md:grid-cols-2 gap-8 p-8">
                      <div className="space-y-4">
                        {project.category && <span className="text-sm text-cyan-400">{project.category}</span>}
                        <h3 className="text-3xl font-bold">{project.title}</h3>
                        <p className="text-gray-400">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-gray-900 border border-gray-800 text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        {link && (
                          <a href={link} className="inline-flex items-center text-cyan-400 hover:text-cyan-300 mt-4">
                            Voir le projet <ArrowRight className="w-4 h-4 ml-2" />
                          </a>
                        )}
                      </div>
                      {project.image && (
                        <div className="aspect-video rounded-xl overflow-hidden bg-gray-900">
                          <ImageWithFallback
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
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
        <section className="py-32 px-6 bg-gradient-to-b from-transparent to-gray-900/50">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-16">Compétences</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill) => (
                <span key={skill} className="px-6 py-3 rounded-full border border-gray-800 bg-gray-900/50 text-cyan-400">
                  {skill}
                </span>
              ))}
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
              headingClass="text-4xl font-bold mb-8"
              itemClass="p-8 rounded-2xl border border-gray-800 bg-gray-900/50"
              accentClass="text-cyan-400"
              mutedClass="text-gray-400"
            />
          </div>
        </section>
      )}

      {/* Contact CTA */}
      {mail && (
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-12">
              Créons quelque chose{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">ensemble</span>
            </h2>
            <Button asChild size="lg" className="bg-gradient-to-r from-cyan-500 to-pink-500 hover:opacity-90">
              <a href={mail}>Discutons de votre projet</a>
            </Button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <p className="text-gray-400">
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          <div className="flex items-center gap-4">
            {links.map(({ label, href }) => (
              <a key={label} href={href} className="text-gray-400 hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
