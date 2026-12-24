import { useEffect, useRef } from 'react';
import { Navigate, Outlet, useLocation, ScrollRestoration } from 'react-router-dom';
import { useSession } from '../campus/session';
import { Assistant, useAssistant } from './Assistant';
import { Loading } from './Screens';
import { MemberHeader, Sections, SiteFooter } from './SiteHeader';

/** Amène à la fiche visée par l'ancre, dès que les données sont affichées, et la signale. */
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
      found?.classList.add('is-found');
      found?.scrollIntoView({ block: 'center' });
    }, 60);
    return () => {
      clearInterval(timer);
      found?.classList.remove('is-found');
    };
  }, [hash, key]);
}

export function Shell() {
  const { mode, me, leave } = useSession();
  const { pathname, search, hash } = useLocation();
  const isLeaving = useRef(false);
  const assistant = useAssistant();
  useHashTarget();

  if (mode === 'loading') return <Loading />;
  if (!me && isLeaving.current) return <Navigate to="/" replace />;
  if (!me) return <Navigate to={`/login?suite=${encodeURIComponent(pathname + search + hash)}`} replace />;

  const quit = () => {
    assistant.close();
    isLeaving.current = true;
    void leave();
  };

  return (
    <div className="site">
      <a className="skiplink" href="#contenu">
        Aller au contenu
      </a>
      <MemberHeader me={me} />
      {mode === 'visitor' && (
        <section className="visitor" aria-label="Mode visiteur">
          <p>
            Vous visitez avec le profil fictif de {me.firstName} {me.lastName}.
            <span> Vos changements restent dans ce navigateur.</span>
          </p>
          <button type="button" onClick={quit}>
            Quitter
          </button>
        </section>
      )}
      <main id="contenu" className="site__main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      <Sections className="tabbar" icons />
      {assistant.isOpen && <Assistant />}
      <ScrollRestoration getKey={(location) => location.pathname} />
    </div>
  );
}
