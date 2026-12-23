import { ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PortfolioAvatar } from '../components/portfolio/PortfolioAvatar';
import { PortfolioTimeline } from '../components/portfolio/PortfolioTimeline';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { contactLinks, mailUrl, webUrl } from '../lib/portfolio';
import type { PortfolioThemeProps } from '../types/portfolio';

export function PortfolioMinimal({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { personalInfo, projects, skills } = data;
  const mail = mailUrl(data);
  const hasTimeline = data.experiences.length + data.education.length > 0;

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-black/10 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-center gap-12 theme-nav">
          <a href="#about" className="hover:opacity-60 transition-opacity">À propos</a>
          <a href="#projects" className="hover:opacity-60 transition-opacity">Projets</a>
          <a href="#skills" className="hover:opacity-60 transition-opacity">Compétences</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-32 h-32 rounded-full bg-black text-white mx-auto mb-8 overflow-hidden">
            <PortfolioAvatar data={data} />
          </div>
          <h1 className="text-5xl mb-4">{personalInfo.name}</h1>
          <p className="text-2xl text-gray-600 mb-8">{personalInfo.title}</p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
            {personalInfo.bio}
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            {contactLinks(data).map(({ label, href, icon: Icon }) => (
              <Button key={label} asChild variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full">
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
        <section id="projects" className="py-24 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl text-center mb-16">Projets sélectionnés</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {projects.map((project) => {
                const link = webUrl(project.link);
                return (
                  <div key={project.id} className="group">
                    {project.image && (
                      <div className="aspect-video rounded overflow-hidden mb-4 bg-gray-200">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                    )}
                    <h3 className="text-xl mb-2">{project.title}</h3>
                    <p className="text-gray-600 mb-3">{project.description}</p>
                    <p className="text-sm text-gray-500 mb-3">{project.technologies.join(' · ')}</p>
                    {link && (
                      <a href={link} className="inline-flex items-center gap-2 text-sm hover:opacity-60 transition-opacity">
                        Voir le projet <ExternalLink className="w-4 h-4" />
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
        <section id="skills" className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl mb-12">Compétences</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill) => (
                <span key={skill} className="px-6 py-3 border border-black rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience & Education */}
      {hasTimeline && (
        <section className="pb-24 px-6">
          <div className="max-w-4xl mx-auto">
            <PortfolioTimeline
              data={data}
              headingClass="text-3xl mb-8"
              itemClass="border-l-2 border-black pl-6"
              accentClass="text-black"
              mutedClass="text-gray-600"
            />
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl mb-6">Travaillons ensemble</h2>
          <p className="text-lg text-gray-600 mb-8">Une idée, un projet, une question ? Écrivez-moi.</p>
          {mail && (
            <Button asChild size="lg" className="bg-black text-white hover:bg-gray-800">
              <a href={mail}>Contactez-moi</a>
            </Button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-black/10">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-600">
          © {new Date().getFullYear()} {personalInfo.name}
        </div>
      </footer>
    </div>
  );
}
