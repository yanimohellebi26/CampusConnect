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
import { useSession } from '../campus/session';
import { initials } from '../lib/portfolio';
import { Assistant, useAssistant } from './Assistant';

const SECTIONS: Array<{ to: string; label: string; icon: LucideIcon }> = [
  { to: '/dashboard', label: 'Panneau', icon: LayoutPanelLeft },
  { to: '/projects', label: 'Projets', icon: Hammer },
  { to: '/events', label: 'Agenda', icon: CalendarDays },
  { to: '/annonces', label: 'Annonces', icon: Briefcase },
  { to: '/resources', label: 'Cours', icon: BookOpen },
  { to: '/chat', label: 'Salons', icon: MessagesSquare },
];

/** Pages accrochées au mur ; les autres (salons, profil, formulaires) restent sans texture. */
const WALL_PAGES = /^\/(dashboard|events|annonces|resources|projects(\/(?!new)[^/]+)?)$/;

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
    <div className={`app app--nav ${WALL_PAGES.test(pathname) ? 'app--wall' : ''}`}>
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
                {label}
              </NavLink>
            ))}
          </nav>
          <button type="button" className="btn btn--plain topbar__search" onClick={() => assistant.open()}>
            <Search size={18} aria-hidden="true" />
            Je cherche…
          </button>
          <NavLink className="topbar__me" to="/profile" aria-label={`Profil de ${me.firstName} ${me.lastName}`}>
            {initials(`${me.firstName} ${me.lastName}`)}
          </NavLink>
        </div>
      </header>
      {mode === 'visitor' && (
        <div className="notice">
          <div className="notice__in">
            <p className="notice__text">
              Vous êtes {me.firstName} {me.lastName}, un profil inventé.{' '}
              <span className="notice__more">Vos changements restent dans ce navigateur.</span>
            </p>
            <button type="button" className="link" onClick={quit}>
              Quitter
            </button>
          </div>
        </div>
      )}
      <main id="contenu" className="page" tabIndex={-1}>
        <Outlet />
      </main>
      <nav className="bottomnav" aria-label="Rubriques">
        {SECTIONS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className="bottomnav__link">
            <Icon size={20} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
      {assistant.isOpen && <Assistant />}
      <ScrollRestoration getKey={(location) => location.pathname} />
    </div>
  );
}
