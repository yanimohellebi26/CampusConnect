import { useRef, type ReactNode } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { demoEvents, demoOffers, demoProjects, demoResources } from '../campus/demo';
import { usePocket } from '../campus/pocket';
import { useEvents, useProjects } from '../campus/queries';
import { useSession } from '../campus/session';
import type { CampusEvent, Project } from '../campus/types';
import { HOME_PHOTO } from '../campus/visuals';
import { compactDate, plural, shortDate, time } from '../lib/format';
import { UpcomingEvents } from '../ui/EventCards';
import { ProjectRow } from '../ui/ProjectRow';
import { QueryState, usePageTitle } from '../ui/parts';
import { Sections, SiteFooter } from '../ui/SiteHeader';

/** Vrai quand cette instance accepte les inscriptions ; sinon l'accueil n'en parle pas. */
export const useAccountsOpen = () => useQuery({ queryKey: ['comptes'], queryFn: accountApi.open, retry: false });

function SectionHead({ title, to, more, onOpen }: { title: string; to: string; more: string; onOpen?: () => void }) {
  return (
    <div className="block__head">
      <h2>{title}</h2>
      <Link to={to} onClick={onOpen} aria-label={`${more} : ${title}`}>
        {more}
      </Link>
    </div>
  );
}

/** Le contenu de l'accueil, le même avec ou sans session. */
function Overview({ projects, events, onOpen }: { projects: Project[]; events: CampusEvent[]; onOpen?: () => void }) {
  const open = projects.filter((project) => !project.done && project.openPlaces > 0 && !project.isMine);
  const sheets = [...demoResources()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);
  return (
    <>
      <section className="block">
        <SectionHead title="À venir sur le campus" to="/events" more="Tout l’agenda" onOpen={onOpen} />
        {events.length > 0 ? (
          <UpcomingEvents events={events} onOpen={onOpen} />
        ) : (
          <p className="quiet">Aucun événement annoncé pour l’instant.</p>
        )}
      </section>
      <div className="columns">
        <section className="block">
          <SectionHead title="Projets qui cherchent du monde" to="/projects" more="Tout voir" onOpen={onOpen} />
          {open.length > 0 ? (
            <ul className="projects">
              {open.slice(0, 5).map((project) => (
                <ProjectRow key={project.id} project={project} onOpen={onOpen} />
              ))}
            </ul>
          ) : (
            <p className="quiet">Aucun projet ne recrute en ce moment.</p>
          )}
        </section>
        <div>
          <section className="block">
            <SectionHead title="Stages et alternances" to="/annonces" more="Tout voir" onOpen={onOpen} />
            <ul className="offers">
              {[...demoOffers()]
                .sort((a, b) => a.deadline.localeCompare(b.deadline))
                .map((offer) => (
                  <li key={offer.id}>
                    <Link to={`/annonces#${offer.id}`} onClick={onOpen}>
                      {offer.title}
                    </Link>
                    <p>
                      {offer.company}, {offer.city}
                    </p>
                    <p>
                      {offer.kind} de {offer.duration}, avant le {shortDate(offer.deadline)}
                    </p>
                  </li>
                ))}
            </ul>
          </section>
          <section className="block">
            <SectionHead title="Fiches de cours" to="/resources" more="Tout voir" onOpen={onOpen} />
            <ul className="offers">
              {sheets.map((sheet) => (
                <li key={sheet.id}>
                  <Link to={`/resources#${sheet.id}`} onClick={onOpen}>
                    {sheet.title}
                  </Link>
                  <p>
                    {sheet.subject}, {sheet.year}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}

function FollowUp() {
  const { waiting, joined, applied, offers } = usePocket();
  const rows: Array<{ key: string; to: string; title: string; detail: ReactNode }> = [
    ...waiting.map(({ project, count }) => ({
      key: `w-${project.id}`,
      to: `/projects/${project.id}`,
      title: project.title,
      detail: `${plural(count, 'candidature')} à lire`,
    })),
    ...joined.map((event) => ({
      key: event.id,
      to: `/events#${event.id}`,
      title: event.title,
      detail: `${compactDate(event.startsAt)}, ${time(event.startsAt)}, ${event.location}`,
    })),
    ...applied.map((project) => ({
      key: `a-${project.id}`,
      to: `/projects/${project.id}`,
      title: project.title,
      detail: 'candidature envoyée',
    })),
    ...offers.map((offer) => ({
      key: offer.id,
      to: `/annonces#${offer.id}`,
      title: `${offer.kind}, ${offer.title}`,
      detail: `offre gardée, avant le ${shortDate(offer.deadline)}`,
    })),
  ];
  return (
    <section className="follow" id="suivi" aria-labelledby="suivi-titre">
      <h2 id="suivi-titre">Mon suivi</h2>
      {rows.length > 0 ? (
        <ul>
          {rows.map(({ key, to, title, detail }) => (
            <li key={key}>
              <Link to={to}>{title}</Link>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="quiet">Vos inscriptions, candidatures et offres gardées s’afficheront ici.</p>
      )}
    </section>
  );
}

/** Accueil d'une personne entrée, visiteur ou membre. */
export function Dashboard() {
  usePageTitle('Accueil');
  const projects = useProjects();
  const events = useEvents();
  const query = {
    data: projects.data && events.data && { projects: projects.data, events: events.data },
    error: projects.error ?? events.error,
    refetch: () => Promise.all([projects.refetch(), events.refetch()]),
  };
  return (
    <div className="wrap">
      <h1 className="sr-only">Accueil</h1>
      <QueryState query={query}>
        {(data) => (
          <>
            <FollowUp />
            <Overview {...data} />
          </>
        )}
      </QueryState>
    </div>
  );
}

const publicProjects = demoProjects();
const publicEvents = demoEvents();

/** Accueil public : le vrai contenu de la démo, et l'entrée en visiteur. */
export function Landing() {
  usePageTitle('CampusConnect');
  const navigate = useNavigate();
  const { mode, enterAsVisitor } = useSession();
  const accounts = useAccountsOpen();
  /** Un lien ouvre la session et choisit lui-même la page : ne pas renvoyer vers l'accueil. */
  const isLeaving = useRef(false);

  if ((mode === 'member' || mode === 'visitor') && !isLeaving.current) return <Navigate to="/dashboard" replace />;

  const open = () => {
    isLeaving.current = true;
    enterAsVisitor();
  };
  const explore = () => {
    open();
    navigate('/dashboard');
  };

  return (
    <div className="site">
      <a className="skiplink" href="#contenu">
        Aller au contenu
      </a>
      <header className="head">
        <div className="head__in">
          <Link className="brand" to="/">
            CampusConnect
          </Link>
          <Sections className="sections" onOpen={open} />
          <Link className="head__login" to="/login">
            {accounts.data ? 'Se connecter' : 'Entrer'}
          </Link>
        </div>
      </header>
      <main id="contenu" className="site__main" tabIndex={-1}>
        <div className="wrap">
          <section className="intro">
            <div className="intro__text">
              <h1>Trouver une équipe, et savoir ce qui se passe sur le campus</h1>
              <p>
                Les projets étudiants qui cherchent du monde, l’agenda des assos et les offres de stage, au même endroit.
              </p>
              <div className="intro__actions">
                <button type="button" className="button" onClick={explore}>
                  Explorer en visiteur
                </button>
                {accounts.data && (
                  <Link className="button button--quiet" to="/login?nouveau">
                    Créer un compte
                  </Link>
                )}
              </div>
              <p className="intro__note">Sans inscription. C’est une démo : les personnes et les entreprises sont inventées.</p>
            </div>
            {HOME_PHOTO && <img className="intro__photo" src={HOME_PHOTO.src} srcSet={HOME_PHOTO.srcSet} sizes="(max-width: 860px) 100vw, 624px" alt={HOME_PHOTO.alt} width={1200} height={800} />}
          </section>
          <Overview projects={publicProjects} events={publicEvents} onOpen={open} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

