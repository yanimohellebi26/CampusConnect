import type { ReactNode } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { demoEvents, demoOffers, demoProjects, demoResources } from '../campus/demo';
import { useSession } from '../campus/session';
import type { CampusEvent, Project } from '../campus/types';
import { plural } from '../lib/format';
import { Avatar } from '../ui/Avatar';
import { afterTear } from '../ui/flight';
import { usePageTitle } from '../ui/parts';
import { eventPaper, Poster, projectStyle } from '../ui/Poster';
import { CourseSheet, EventFace, OfferFace, placesLabel, ProjectFace } from '../ui/posters';
import { TearStrip } from '../ui/TearStrip';

const projects = demoProjects();
const events = demoEvents();
const projectNamed = (id: string) => projects.find((project) => project.id === id)!;
const eventNamed = (id: string) => events.find((event) => event.id === id)!;
const offer = demoOffers()[0];
const sheet = demoResources()[1];

/** Vrai quand cette instance accepte les inscriptions ; sinon l'accueil n'en parle pas. */
export const useAccountsOpen = () => useQuery({ queryKey: ['comptes'], queryFn: accountApi.open, retry: false });

type TearTo = (href: string, state?: object) => () => Promise<void>;

function ProjectPreview({ project, tearTo, children }: { project: Project; tearTo: TearTo; children?: ReactNode }) {
  return (
    <Poster
      id={project.id}
      paper={projectStyle(project).paper}
      strip={
        <TearStrip
          label="je postule"
          slots={project.openPlaces}
          taken={false}
          description={`Voir le projet « ${project.title} » en visiteur`}
          onTear={tearTo(`/projects/${project.id}`, { applying: true })}
        />
      }
    >
      <ProjectFace project={project} />
      {children}
      <div className="poster__foot">
        <span className="byline">
          <Avatar person={project.author} size={30} />
          {project.author.name}
        </span>
        <span>{placesLabel(project)}</span>
      </div>
    </Poster>
  );
}

function EventPreview({ event, tearTo }: { event: CampusEvent; tearTo: TearTo }) {
  return (
    <Poster
      id={event.id}
      className="event event--tall"
      paper={eventPaper(event)}
      fixing="pin"
      strip={
        <TearStrip
          label="je viens"
          slots={event.capacity - event.registered}
          taken={false}
          description={`Voir « ${event.title} » en visiteur, ${plural(event.capacity - event.registered, 'place restante', 'places restantes')}`}
          onTear={tearTo(`/events#${event.id}`)}
        />
      }
    >
      <EventFace event={event} />
    </Poster>
  );
}

export function Landing() {
  usePageTitle('CampusConnect');
  const navigate = useNavigate();
  const { mode, enterAsVisitor } = useSession();
  const accounts = useAccountsOpen();

  if (mode === 'member' || mode === 'visitor') return <Navigate to="/dashboard" replace />;

  const enter = () => {
    enterAsVisitor();
    navigate('/dashboard');
  };
  /** Arracher une languette ici, c'est entrer en visiteur devant la bonne affiche. */
  const tearTo: TearTo = (href, state) => () =>
    afterTear().then(() => {
      enterAsVisitor();
      navigate(href, { state });
    });

  return (
    <div className="app">
      <main className="landing">
        <div className="landing__col">
          <Poster
            id="accueil"
            className="welcome"
            paper="yellow"
            strip={
              <TearStrip
                label="j’entre"
                slots={14}
                taken={false}
                description="Arracher une languette pour entrer en visiteur"
                onTear={() => afterTear().then(enter)}
              />
            }
          >
            <p className="wordmark">CampusConnect</p>
            <h1 className="welcome__title">Le panneau d’affichage de la fac, sans la fac</h1>
            <p className="welcome__lead">
              Des projets qui cherchent du monde, des ateliers, des stages, des fiches de cours. On lit, on arrache une
              languette, on y va.
            </p>
            <div className="row">
              <button type="button" className="btn btn--big" onClick={enter}>
                Explorer en visiteur
              </button>
              {accounts.data && (
                <Link className="btn btn--plain btn--big" to="/login">
                  J’ai un compte
                </Link>
              )}
            </div>
            <p className="small">Aucune inscription. Les personnes et les entreprises sont inventées.</p>
          </Poster>
          <CourseSheet resource={sheet} />
        </div>
        <div className="landing__col">
          <ProjectPreview project={projectNamed('tarot-solo')} tearTo={tearTo} />
          <ProjectPreview project={projectNamed('partitions-fanfare')} tearTo={tearTo} />
        </div>
        <div className="landing__col">
          <EventPreview event={eventNamed('nuit-du-code-sur')} tearTo={tearTo} />
          <Poster
            id={offer.id}
            className="offer"
            paper="white"
            fixing="tape"
            strip={
              <TearStrip
                compact
                label="je garde"
                slots={offer.posts}
                taken={false}
                description={`Voir l’annonce « ${offer.title} » en visiteur`}
                onTear={tearTo(`/annonces#${offer.id}`)}
              />
            }
          >
            <OfferFace offer={offer} />
          </Poster>
        </div>
      </main>
      <footer className="colophon">
        <span>Projet étudiant.</span>
        <a href="https://github.com/yanimohellebi26/CampusConnect">Le code sur GitHub</a>
      </footer>
    </div>
  );
}
