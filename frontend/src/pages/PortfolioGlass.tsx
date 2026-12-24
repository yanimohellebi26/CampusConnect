import { GLASS_PHOTO } from '../campus/visuals';
import type { PortfolioThemeProps } from '../types/portfolio';
import { DEMO_PORTFOLIO, Education, Experiences, Links, Projects, Skills } from './portfolioPieces';

/** Une photo de verrière, le texte sur des panneaux clairs. */
export function PortfolioGlass({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { name, title, bio } = data.personalInfo;
  return (
    <div className="pf pf--glass">
      {GLASS_PHOTO && <img className="pf__window" src={GLASS_PHOTO.src} alt="" />}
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
