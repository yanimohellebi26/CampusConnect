import type { PortfolioThemeProps } from '../types/portfolio';
import { DEMO_PORTFOLIO, Education, Experiences, Links, Projects, Skills } from './portfolioPieces';

/** Des aplats bord à bord, une couleur par rubrique. */
export function PortfolioColorful({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { name, title, bio } = data.personalInfo;
  return (
    <div className="pf pf--colorful">
      <header>
        <h1>{name}</h1>
        <p className="pf__job">{title}</p>
      </header>
      <svg className="pf__shapes" viewBox="0 0 200 200" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <path d="M0 0h200v200H0z" fill="#ffcf33" />
        <circle cx="100" cy="100" r="62" fill="#1d1a2b" />
        <path d="M100 38a62 62 0 0 1 62 62h-62z" fill="#f7efe0" />
        <path d="M0 200a62 62 0 0 1 62-62v62z" fill="#ef4b2c" />
      </svg>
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
