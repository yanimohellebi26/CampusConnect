import { Link, NavLink } from 'react-router-dom';
import { BookOpen, Briefcase, CalendarDays, MessagesSquare, Search, Users, type LucideIcon } from 'lucide-react';
import { usePocket } from '../campus/pocket';
import type { Me } from '../campus/types';
import { useAssistant } from './Assistant';
import { Avatar } from './Avatar';
import { useTheme } from './theme';

const SECTIONS: Array<{ to: string; label: string; icon: LucideIcon }> = [
  { to: '/projects', label: 'Projets', icon: Users },
  { to: '/events', label: 'Agenda', icon: CalendarDays },
  { to: '/annonces', label: 'Stages', icon: Briefcase },
  { to: '/resources', label: 'Cours', icon: BookOpen },
  { to: '/chat', label: 'Salons', icon: MessagesSquare },
];

/** `onOpen` : à l'accueil public, ouvrir une rubrique fait entrer en visiteur. */
export function Sections({ className, icons = false, onOpen }: { className: string; icons?: boolean; onOpen?: () => void }) {
  return (
    <nav className={className} aria-label="Rubriques">
      {SECTIONS.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} onClick={onOpen}>
          {icons && <Icon size={20} strokeWidth={1.75} aria-hidden="true" />}
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export function MemberHeader({ me }: { me: Me }) {
  const openSearch = useAssistant((state) => state.open);
  const { taken, waiting } = usePocket();
  const count = taken + waiting.length;
  const name = `${me.firstName} ${me.lastName}`;
  return (
    <header className="head">
      <div className="head__in">
        <Link className="brand" to="/dashboard">
          CampusConnect
        </Link>
        <Sections className="sections" />
        <button type="button" className="head__search" onClick={openSearch}>
          <Search size={18} aria-hidden="true" />
          <span>Rechercher</span>
        </button>
        <Link className="head__mine" to="/dashboard#suivi" data-pocket>
          Mon suivi
          {count > 0 && <span className="head__count">{count}</span>}
        </Link>
        <NavLink className="head__me" to="/profile">
          <Avatar person={{ id: me.id, name }} size={36} />
          <span className="sr-only">Profil de {name}</span>
        </NavLink>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { theme, toggle } = useTheme();
  return (
    <footer className="foot">
      <div className="foot__in">
        <span>CampusConnect, projet étudiant. Personnes et entreprises inventées.</span>
        <Link to="/confidentialite">Données personnelles</Link>
        <Link to="/credits">Crédits des images</Link>
        <a href="https://github.com/yanimohellebi26/CampusConnect">Code source</a>
        <button type="button" onClick={toggle}>
          {theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
        </button>
      </div>
    </footer>
  );
}
