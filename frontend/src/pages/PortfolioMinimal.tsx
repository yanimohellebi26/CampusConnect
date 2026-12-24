import type { PortfolioThemeProps } from '../types/portfolio';
import { DEMO_PORTFOLIO, Education, Experiences, Links, Projects, Skills } from './portfolioPieces';

/** Une page blanche, un nom, des rubriques alignées sur une même marge. */
export function PortfolioMinimal({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { name, title, bio } = data.personalInfo;
  return (
    <div className="pf pf--minimal">
      <div className="pf__in">
        <header>
          <h1>{name}</h1>
          <p className="pf__job">{title}</p>
          <p className="pf__bio">{bio}</p>
          <Links data={data} />
        </header>
        <Projects data={data} />
        <Experiences data={data} />
        <Education data={data} />
        <Skills data={data} />
      </div>
    </div>
  );
}
