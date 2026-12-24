import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Notice, usePageTitle, Waiting } from './parts';
import { SiteFooter } from './SiteHeader';

/** Page sans session : l'en-tête réduit au nom du site. */
export function BarePage({ children }: { children: ReactNode }) {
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
        <div className="wrap">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export const Loading = () => (
  <BarePage>
    <Waiting />
  </BarePage>
);

export function NotFound() {
  usePageTitle('Page introuvable');
  return (
    <BarePage>
      <Notice title="Cette page n’existe pas" level={1}>
        <p>L’adresse est incomplète, ou la page a changé de place.</p>
        <Link className="button" to="/">
          Retour à l’accueil
        </Link>
      </Notice>
    </BarePage>
  );
}

/** Une page qui n'a pas pu se charger : souvent un nouveau déploiement pendant la visite. */
export function Broken() {
  usePageTitle('Erreur');
  return (
    <BarePage>
      <Notice title="La page n’a pas pu s’afficher" level={1} alert>
        <p>Rechargez-la. Vos changements sont gardés.</p>
        <button type="button" className="button" onClick={() => location.reload()}>
          Recharger
        </button>
      </Notice>
    </BarePage>
  );
}
