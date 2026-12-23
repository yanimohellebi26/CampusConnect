import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { Empty, usePageTitle } from '../ui/parts';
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
      <div className="app">
        <main className="page page--narrow">
          <Empty title="Aucun portfolio à cette adresse">
            <p>Le seul portfolio publié ici est celui de la démonstration.</p>
            <Link className="btn" to="/portfolio/sophie-martin">
              Voir l’exemple
            </Link>
          </Empty>
        </main>
      </div>
    );
  }
  if (theme) return <shown.Theme />;

  return (
    <>
      <div className="theme-bar">
        <div className="theme-bar__in">
          <Link className="wordmark" to="/">
            CampusConnect
          </Link>
          <div className="chips">
            {PORTFOLIO_THEMES.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={id === selected}
                onClick={() => setSelected(id)}
              >
                {name}
              </button>
            ))}
          </div>
          <Link className="link" to={`/portfolio/${username}/${selected}`}>
            La page seule
          </Link>
        </div>
      </div>
      <div className="preview">
        <shown.Theme />
      </div>
    </>
  );
}
