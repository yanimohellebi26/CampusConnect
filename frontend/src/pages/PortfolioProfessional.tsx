import type { ReactNode } from 'react';
import { Briefcase, FolderKanban, GraduationCap, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { PortfolioAvatar } from '../components/portfolio/PortfolioAvatar';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { contactLinks, mailUrl, webUrl } from '../lib/portfolio';
import type { PortfolioThemeProps } from '../types/portfolio';

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <Card className="p-8 mb-8 bg-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      <div className="space-y-8">{children}</div>
    </Card>
  );
}

export function PortfolioProfessional({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { personalInfo, projects, skills, experiences, education } = data;
  const mail = mailUrl(data);
  const links = contactLinks(data).filter((link) => link.label !== 'Email');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{personalInfo.name}</h1>
            <p className="text-gray-600">{personalInfo.title}</p>
          </div>
          {mail && (
            <Button asChild className="bg-blue-600 hover:bg-blue-700 gap-2">
              <a href={mail}>
                <Mail className="w-4 h-4" />
                Me contacter
              </a>
            </Button>
          )}
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Profile Section */}
        <Card className="p-8 mb-8 bg-white">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-32 h-32 rounded-full bg-blue-600 text-white overflow-hidden flex-shrink-0">
              <PortfolioAvatar data={data} />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">À propos</h2>
              <p className="text-gray-700 mb-6 leading-relaxed whitespace-pre-line">{personalInfo.bio}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {personalInfo.email && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{personalInfo.location}</span>
                  </div>
                )}
                {links.map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} className="flex items-center gap-2 text-blue-600 hover:underline">
                    <Icon className="w-4 h-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {experiences.length > 0 && (
          <Section icon={Briefcase} title="Expérience professionnelle">
            {experiences.map((experience) => (
              <div key={experience.id} className="border-l-2 border-blue-600 pl-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{experience.role}</h3>
                    <p className="text-blue-600 font-medium">{experience.company}</p>
                  </div>
                  {experience.period && <Badge variant="secondary">{experience.period}</Badge>}
                </div>
                {experience.location && (
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{experience.location}</span>
                  </div>
                )}
                <p className="text-gray-700 mb-3">{experience.description}</p>
                {experience.achievements && (
                  <ul className="space-y-1">
                    {experience.achievements.map((achievement) => (
                      <li key={achievement} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-blue-600">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Section>
        )}

        {projects.length > 0 && (
          <Section icon={FolderKanban} title="Projets">
            {projects.map((project) => {
              const link = webUrl(project.link);
              return (
                <div key={project.id} className="border-l-2 border-blue-600 pl-6">
                  <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                  <p className="text-gray-700 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  {link && (
                    <a href={link} className="inline-block mt-2 text-sm text-blue-600 hover:underline">
                      Voir le projet
                    </a>
                  )}
                </div>
              );
            })}
          </Section>
        )}

        {education.length > 0 && (
          <Section icon={GraduationCap} title="Formation">
            {education.map((item, index) => (
              <div key={index} className="border-l-2 border-blue-600 pl-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{item.degree}</h3>
                    <p className="text-blue-600 font-medium">{item.school}</p>
                  </div>
                  {item.period && <Badge variant="secondary">{item.period}</Badge>}
                </div>
                {item.description && <p className="text-gray-600">{item.description}</p>}
              </div>
            ))}
          </Section>
        )}

        {skills.length > 0 && (
          <Card className="p-8 bg-white">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Compétences techniques</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} {personalInfo.name}
        </div>
      </footer>
    </div>
  );
}
