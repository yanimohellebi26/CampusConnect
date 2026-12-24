import { useEffect } from 'react';
import { Navigate, NavLink, Outlet, Link, useLocation, useNavigate, ScrollRestoration } from 'react-router-dom';
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  Hammer,
  LayoutPanelLeft,
  MessagesSquare,
  Search,
  type LucideIcon,
} from 'lucide-react';
import { usePocket } from '../campus/pocket';
import { useSession } from '../campus/session';
import { plural } from '../lib/format';
import { Assistant, useAssistant } from './Assistant';
import { Avatar } from './Avatar';

const SECTIONS: Array<{ to: string; label: string; icon: LucideIcon }> = [
  { to: '/dashboard', label: 'Panneau', icon: LayoutPanelLeft },
  { to: '/projects', label: 'Projets', icon: Hammer },
  { to: '/events', label: 'Agenda', icon: CalendarDays },
  { to: '/annonces', label: 'Annonces', icon: Briefcase },
  { to: '/resources', label: 'Cours', icon: BookOpen },
  { to: '/chat', label: 'Salons', icon: MessagesSquare },
];

/** Amène à l'affiche visée par l'ancre, dès que les données sont affichées, et l'entoure. */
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

/** La pochette où arrivent les languettes arrachées. */
function PocketLink() {
  const { taken } = usePocket();
  return (
    <Link
      className="pocketlink"
      to="/dashboard#languettes"
      aria-label={taken > 0 ? `Vos languettes : ${taken}` : 'Vos languettes : aucune'}
      title={taken > 0 ? plural(taken, 'languette prise', 'languettes prises') : 'Vos languettes'}
    >
      <span className="pocketlink__icon" aria-hidden="true" data-pocket>
        <svg viewBox="0 0 38 38">
          {taken > 0 && <path className="pocketlink__slip" d="M9 3h8v18H9z" />}
          {taken > 1 && <path className="pocketlink__slip pocketlink__slip--second" d="M20 5h8v16h-8z" />}
          <path className="pocketlink__pouch" d="M3 14h32v17a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" />
        </svg>
        <span className="pocketlink__count">{taken}</span>
      </span>
      <span className="pocketlink__label" aria-hidden="true">
        Languettes
      </span>
    </Link>
  );
}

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
    <div className="app app--nav">
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <header className="topbar">
        <div className="topbar__in">
          <Link className="wordmark" to="/dashboard">
            CampusConnect
          </Link>
          <nav className="topnav" aria-label="Rubriques">
            {SECTIONS.map(({ to, label }) => (
              <NavLink key={to} to={to} className="topnav__link">
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <button type="button" className="topbar__search" onClick={() => assistant.open()}>
            <Search size={18} aria-hidden="true" />
            <span>Je cherche…</span>
          </button>
          <PocketLink />
          <NavLink className="topbar__me" to="/profile" aria-label={`Profil de ${me.firstName} ${me.lastName}`}>
            <Avatar person={{ id: me.id, name: `${me.firstName} ${me.lastName}` }} size={38} />
          </NavLink>
        </div>
      </header>
      <main id="contenu" className="page" tabIndex={-1}>
        {mode === 'visitor' && (
          <p className="visit">
            <span>
              Vous visitez avec le profil inventé de {me.firstName} {me.lastName}.{' '}
              <span className="visit__more">Vos changements restent dans ce navigateur.</span>
            </span>
            <button type="button" className="link" onClick={quit}>
              Quitter
            </button>
          </p>
        )}
        <Outlet />
      </main>
      <nav className="bottomnav" aria-label="Rubriques">
        {SECTIONS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className="bottomnav__link">
            <Icon size={20} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      {assistant.isOpen && <Assistant />}
      <ScrollRestoration getKey={(location) => location.pathname} />
    </div>
  );
}
