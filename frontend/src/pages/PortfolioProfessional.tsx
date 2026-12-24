import { initials } from '../lib/portfolio';
import type { PortfolioThemeProps } from '../types/portfolio';
import { DEMO_PORTFOLIO, Education, Experiences, Links, Projects, Skills } from './portfolioPieces';

/** Un CV sur deux colonnes, prêt à imprimer. */
export function PortfolioProfessional({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { name, title, bio } = data.personalInfo;
  return (
    <div className="pf pf--professional">
      <div className="pf__in">
        <header>
          <h1>{name}</h1>
          <p className="pf__job">{title}</p>
          <p className="pf__bio">{bio}</p>
        </header>
        <Experiences data={data} />
        <Projects data={data} />
        <Education data={data} />
      </div>
      <aside>
        <p className="pf__initials" aria-hidden="true">
          {initials(name)}
        </p>
        <Links data={data} />
        <Skills data={data} />
      </aside>
    </div>
  );
}
