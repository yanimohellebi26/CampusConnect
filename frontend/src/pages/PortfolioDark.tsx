import type { PortfolioThemeProps } from '../types/portfolio';
import { DEMO_PORTFOLIO, Education, Experiences, Links, Projects, Skills } from './portfolioPieces';

/** Bleu nuit, un seul jaune, les projets en premier. */
export function PortfolioDark({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { name, title, bio } = data.personalInfo;
  return (
    <div className="pf pf--dark">
      <div className="pf__in">
        <header>
          <h1>{name}</h1>
          <div>
            <p className="pf__job">{title}</p>
            <p className="pf__bio">{bio}</p>
            <Links data={data} />
          </div>
        </header>
        <Projects data={data} />
        <div className="pf__pair">
          <Experiences data={data} />
          <Education data={data} />
        </div>
        <Skills data={data} />
      </div>
    </div>
  );
}
