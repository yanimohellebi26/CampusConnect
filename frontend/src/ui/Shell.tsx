import { useEffect } from 'react';
import { Navigate, Outlet, useLocation, useNavigate, ScrollRestoration } from 'react-router-dom';
import { useSession } from '../campus/session';
import { Assistant, useAssistant } from './Assistant';
import { MemberHeader, Sections, SiteFooter } from './SiteHeader';

/** Amène à la fiche visée par l'ancre, dès que les données sont affichées, et l'entoure. */
function useHashTarget() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    let found: HTMLElement | null = null;
    let tries = 0;
    const timer = setInterval(() => {
      found = document.getElementById(id);
      if (found || ++tries > 30) clearInterval(timer);
      found?.classList.add('poster--found');
      found?.scrollIntoView({ block: 'center' });
    }, 60);
    return () => {
      clearInterval(timer);
      found?.classList.remove('poster--found');
    };
  }, [hash, key]);
}

/** Écrans déjà refaits. Les autres gardent l'ancienne feuille de style jusqu'à leur tour. */
const isRedone = (path: string) =>
  path === '/dashboard' || path === '/projects' || (/^\/projects\/[^/]+$/.test(path) && path !== '/projects/new');

export function Shell() {
  const { mode, me, leave } = useSession();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const assistant = useAssistant();
  useHashTarget();

  if (mode === 'loading') return null;
  if (!me) return <Navigate to={`/login?suite=${encodeURIComponent(pathname + search + hash)}`} replace />;

  const quit = () => {
    assistant.close();
    navigate('/');
    void leave();
  };

  return (
    <div className="site">
      <a className="skiplink" href="#contenu">
        Aller au contenu
      </a>
      <MemberHeader me={me} />
      {mode === 'visitor' && (
        <div className="visitor">
          <p>
            Vous visitez avec le profil fictif de {me.firstName} {me.lastName}.
            <span> Vos changements restent dans ce navigateur.</span>
          </p>
          <button type="button" onClick={quit}>
            Quitter
          </button>
        </div>
      )}
      <main id="contenu" className="site__main" tabIndex={-1}>
        {isRedone(pathname) ? (
          <Outlet />
        ) : (
          <div className="app">
            <div className="page">
              <Outlet />
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
      <Sections className="tabbar" icons />
      {assistant.isOpen && <Assistant />}
      <ScrollRestoration getKey={(location) => location.pathname} />
    </div>
  );
}
