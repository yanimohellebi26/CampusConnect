import { ArrowRight, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PortfolioAvatar } from '../components/portfolio/PortfolioAvatar';
import { PortfolioTimeline } from '../components/portfolio/PortfolioTimeline';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { contactLinks, initials, mailUrl, webUrl } from '../lib/portfolio';
import type { PortfolioThemeProps } from '../types/portfolio';

export function PortfolioGlass({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { personalInfo, projects, skills } = data;
  const mail = mailUrl(data);
  const links = contactLinks(data);
  const hasTimeline = data.experiences.length + data.education.length > 0;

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
            <div className="font-bold text-white text-xl theme-nav__initials">{initials(personalInfo.name)}</div>
            <div className="flex items-center gap-8 theme-nav">
              <a href="#about" className="text-white/80 hover:text-white transition-colors">À propos</a>
              <a href="#projects" className="text-white/80 hover:text-white transition-colors">Projets</a>
              <a href="#skills" className="text-white/80 hover:text-white transition-colors">Compétences</a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="about" className="min-h-screen flex items-center justify-center px-6 pt-16">
          <div className="max-w-5xl mx-auto w-full">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-white/30 shadow-xl flex-shrink-0 text-white">
                  <PortfolioAvatar data={data} />
                </div>
                <div className="flex-1 text-white">
                  <h1 className="text-5xl font-bold mb-4">{personalInfo.name}</h1>
                  <p className="text-2xl text-white/90 mb-6">{personalInfo.title}</p>
                  <p className="text-lg text-white/80 mb-8 leading-relaxed whitespace-pre-line">{personalInfo.bio}</p>
                  <div className="flex items-center gap-4">
                    {projects.length > 0 && (
                      <Button asChild className="bg-white text-purple-600 hover:bg-white/90 gap-2">
                        <a href="#projects">
                          Voir mes projets
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                    <div className="flex gap-2">
                      {links.map(({ label, href, icon: Icon }) => (
                        <a
                          key={label}
                          href={href}
                          aria-label={label}
                          className="w-10 h-10 rounded-full backdrop-blur-sm bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        {projects.length > 0 && (
          <section id="projects" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-bold text-white mb-16 text-center">Projets récents</h2>

              <div className="grid md:grid-cols-3 gap-8">
                {projects.map((project) => {
                  const link = webUrl(project.link);
                  return (
                    <div
                      key={project.id}
                      className="group backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all shadow-xl hover:scale-105"
                    >
                      {project.image && (
                        <div className="aspect-video rounded-xl overflow-hidden mb-4 bg-white/5">
                          <ImageWithFallback
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                      )}
                      {project.category && (
                        <div className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs mb-3">
                          {project.category}
                        </div>
                      )}
                      <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                      <p className="text-white/80 text-sm mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="px-2 py-1 rounded bg-white/10 backdrop-blur-sm text-white text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                      {link && (
                        <a href={link} className="inline-block mt-4 text-sm text-white hover:underline">
                          Voir le projet
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Skills Section */}
        {skills.length > 0 && (
          <section id="skills" className="py-32 px-6">
            <div className="max-w-4xl mx-auto">
              <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl">
                <h2 className="text-4xl font-bold text-white mb-12 text-center">Compétences</h2>
                <div className="flex flex-wrap justify-center gap-3">
                  {skills.map((skill) => (
                    <span key={skill} className="px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm text-white font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Experience & Education */}
        {hasTimeline && (
          <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto text-white">
              <PortfolioTimeline
                data={data}
                headingClass="text-4xl font-bold mb-8"
                itemClass="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20"
                accentClass="text-white/90"
                mutedClass="text-white/80"
              />
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl text-center">
              <h2 className="text-5xl font-bold text-white mb-6">Travaillons ensemble</h2>
              <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">Vous avez un projet en tête ? Parlons-en.</p>
              {mail && (
                <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-white/90">
                  <a href={mail}>
                    <Mail className="w-5 h-5 mr-2" />
                    Me contacter
                  </a>
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 backdrop-blur-xl bg-white/5 border-t border-white/10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/80">
              © {new Date().getFullYear()} {personalInfo.name}
            </p>
            <div className="flex items-center gap-6">
              {links.map(({ label, href }) => (
                <a key={label} href={href} className="text-white/80 hover:text-white transition-colors">
                  {label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
