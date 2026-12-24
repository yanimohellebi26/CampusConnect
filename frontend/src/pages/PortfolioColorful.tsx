import type { PortfolioThemeProps } from '../types/portfolio';
import { DEMO_PORTFOLIO, Education, Experiences, Links, Projects, Skills } from './portfolioPieces';

/** Des bandes bord à bord, une couleur par rubrique. */
export function PortfolioColorful({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { name, title, bio } = data.personalInfo;
  return (
    <div className="pf pf--colorful">
      <header>
        <h1>{name}</h1>
        <p className="pf__job">{title}</p>
      </header>
      <div className="pf__about">
        <p className="pf__bio">{bio}</p>
        <Links data={data} />
      </div>
      <Projects data={data} />
      <Experiences data={data} />
      <Education data={data} />
      <Skills data={data} />
    </div>
  );
}
