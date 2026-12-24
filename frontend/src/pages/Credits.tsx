import { Link } from 'react-router-dom';
import { creditedFile } from '../campus/visuals';
import credits from '../data/credits.json';
import { usePageTitle } from '../ui/parts';
import { SiteFooter } from '../ui/SiteHeader';

export function Credits() {
  usePageTitle('Crédits des images');
  return (
    <div className="site">
      <header className="head">
        <div className="head__in">
          <Link className="brand" to="/">
            CampusConnect
          </Link>
        </div>
      </header>
      <main className="site__main">
        <div className="wrap">
          <header className="pagetitle">
            <h1>Crédits des images</h1>
          </header>
          <ul className="credits">
            {credits.map((credit) => (
              <li key={credit.file}>
                <img src={creditedFile(credit.file)} alt={credit.alt} loading="lazy" />
                <div>
                  <h2>{credit.page ? <a href={credit.page}>{credit.title}</a> : credit.title}</h2>
                  <p>{credit.author}</p>
                  <p>{credit.licenseUrl ? <a href={credit.licenseUrl}>{credit.license}</a> : credit.license}</p>
                  {credit.note && <p>{credit.note}</p>}
                </div>
              </li>
            ))}
          </ul>
          <p className="quiet">Police : Schibsted Grotesk (licence OFL). Icônes : Lucide (licence ISC).</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
