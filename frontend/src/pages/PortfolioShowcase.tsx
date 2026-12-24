import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { Notice, usePageTitle } from '../ui/parts';
import { BarePage } from '../ui/Screens';
import { PORTFOLIO_THEMES } from './portfolioThemes';

/** /portfolio/sophie-martin compare les cinq thèmes ; /portfolio/sophie-martin/dark montre la page seule. */
export function PortfolioShowcase() {
  const { username, theme } = useParams();
  const [selected, setSelected] = useState('minimal');
  const shown = PORTFOLIO_THEMES.find(({ id }) => id === (theme ?? selected));
  const exists = username === 'sophie-martin' && shown;
  usePageTitle(exists ? DEMO_PORTFOLIO.personalInfo.name : 'Portfolio introuvable');

  if (!exists) {
    return (
      <BarePage>
        <Notice title="Aucun portfolio à cette adresse" level={1}>
          <p>Il n’y a que celui de la démonstration.</p>
          <Link className="button" to="/portfolio/sophie-martin">
            Voir l’exemple
          </Link>
        </Notice>
      </BarePage>
    );
  }
  if (theme) {
    return (
      <main>
        <shown.Theme />
      </main>
    );
  }

  return (
    <div className="site">
      <header className="head">
        <div className="head__in head__in--themes">
          <Link className="brand" to="/">
            CampusConnect
          </Link>
          <div className="styles" role="group" aria-label="Style de la page">
            {PORTFOLIO_THEMES.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className="style"
                aria-pressed={id === selected}
                onClick={() => setSelected(id)}
              >
                {name}
              </button>
            ))}
          </div>
          <Link className="head__login" to={`/portfolio/${username}/${selected}`}>
            La page seule
          </Link>
        </div>
      </header>
      <main className="site__main">
        <shown.Theme />
      </main>
    </div>
  );
}
