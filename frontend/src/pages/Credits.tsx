import { Link } from 'react-router-dom';
import { creditedFile } from '../campus/visuals';
import credits from '../data/credits.json';
import { usePageTitle } from '../ui/parts';
import { BarePage } from '../ui/Screens';

export function Credits() {
  usePageTitle('Crédits des images');
  return (
    <BarePage>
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
      <p className="quiet">Polices : Schibsted Grotesk, et Archivo pour les portfolios (licence OFL). Icônes : Lucide (licence ISC).</p>
    </BarePage>
  );
}
