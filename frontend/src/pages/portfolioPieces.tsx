import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { contactLinks, webUrl } from '../lib/portfolio';
import type { PortfolioData } from '../types/portfolio';

/** Les rubriques communes aux cinq styles : même texte, même balisage. Chaque style les place et les habille. */

export { DEMO_PORTFOLIO };

/** Si l'adresse est trop longue, elle se coupe après l'arobase. */
function Address({ value }: { value: string }) {
  const [name, ...domain] = value.split('@');
  return (
    <>
      {name}
      {domain.length > 0 && (
        <>
          @<wbr />
          {domain.join('@')}
        </>
      )}
    </>
  );
}

export function Links({ data }: { data: PortfolioData }) {
  return (
    <ul className="pf__links">
      {contactLinks(data).map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a href={href}>
            <Icon size={18} aria-hidden="true" />
            <span>{label === 'Email' ? <Address value={data.personalInfo.email} /> : label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Skills({ data }: { data: PortfolioData }) {
  if (data.skills.length === 0) return null;
  return (
    <section className="pf__skills">
      <h2>Compétences</h2>
      <ul>
        {data.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export function Projects({ data }: { data: PortfolioData }) {
  if (data.projects.length === 0) return null;
  return (
    <section className="pf__projects">
      <h2>Projets</h2>
      <div>
        {data.projects.map((project) => {
          const link = webUrl(project.link);
          return (
            <article key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="pf__tools">{project.technologies.join(', ')}</p>
              {link && <a href={link}>Voir le projet</a>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Entry({ title, place, period, text }: { title: string; place: string; period: string; text?: string }) {
  return (
    <article>
      <p className="pf__period">{period}</p>
      <div>
        <h3>{title}</h3>
        <p className="pf__place">{place}</p>
        {text && <p>{text}</p>}
      </div>
    </article>
  );
}

export function Experiences({ data }: { data: PortfolioData }) {
  if (data.experiences.length === 0) return null;
  return (
    <section className="pf__path">
      <h2>Expériences</h2>
      <div>
        {data.experiences.map((experience) => (
          <Entry
            key={experience.id}
            title={experience.role}
            place={[experience.company, experience.location].filter(Boolean).join(', ')}
            period={experience.period}
            text={experience.description}
          />
        ))}
      </div>
    </section>
  );
}

export function Education({ data }: { data: PortfolioData }) {
  if (data.education.length === 0) return null;
  return (
    <section className="pf__path">
      <h2>Formation</h2>
      <div>
        {data.education.map((item, index) => (
          <Entry key={index} title={item.degree} place={item.school} period={item.period} text={item.description} />
        ))}
      </div>
    </section>
  );
}
