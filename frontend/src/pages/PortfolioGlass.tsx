import type { PortfolioThemeProps } from '../types/portfolio';
import { DEMO_PORTFOLIO, Education, Experiences, Links, Projects, Skills } from './portfolioPieces';

/** Un vitrail : des verres de couleur sertis de plomb, le texte sur du verre dépoli. */
export function PortfolioGlass({ data = DEMO_PORTFOLIO }: PortfolioThemeProps) {
  const { name, title, bio } = data.personalInfo;
  return (
    <div className="pf pf--glass">
      <svg className="pf__window" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="#0b2f35" strokeWidth="9" strokeLinejoin="round">
          <path d="M0 0h420L250 300 0 380z" fill="#e58a3c" />
          <path d="M420 0h360l-90 260-440 40z" fill="#12808a" />
          <path d="M780 0h420v210L690 260z" fill="#f0c75e" />
          <path d="M0 380l250-80 120 270L0 800z" fill="#0c5a63" />
          <path d="M250 300l440-40 60 300-380 10z" fill="#7fc4b4" />
          <path d="M690 260l510-50v330l-450 20z" fill="#c4483a" />
          <path d="M0 800l370-230 380-10 90 240z" fill="#f0c75e" />
          <path d="M750 560l450-20v260H840z" fill="#12808a" />
        </g>
      </svg>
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
