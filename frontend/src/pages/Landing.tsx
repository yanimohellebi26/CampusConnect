import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { demoEvents, demoOffers, demoProjects } from '../campus/demo';
import { useSession } from '../campus/session';
import type { Project } from '../campus/types';
import { dayNumber, month, plural, timeSlot, weekday } from '../lib/format';
import { Motif } from '../ui/Motif';
import { usePageTitle } from '../ui/parts';
import { EVENT_PAPER, Poster, PROJECT_PAPER } from '../ui/Poster';
import { afterTear, TearStrip } from '../ui/TearStrip';

const project = demoProjects().find(({ id }) => id === 'salles-libres')!;
const small = demoProjects().find(({ id }) => id === 'partitions-fanfare')!;
const event = demoEvents()[0];
const offer = demoOffers().find(({ id }) => id === 'offre-potager')!;

/** Vrai quand cette instance accepte les inscriptions ; sinon l'accueil n'en parle pas. */
export const useAccountsOpen = () => useQuery({ queryKey: ['comptes'], queryFn: accountApi.open, retry: false });

type TearTo = (href: string, state?: object) => () => Promise<void>;

function ProjectPreview({ project, text = false, tearTo }: { project: Project; text?: boolean; tearTo: TearTo }) {
  return (
    <Poster
      id={project.id}
      paper={text ? PROJECT_PAPER[project.category] : 'paper'}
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
      <Motif id={project.id} />
      <h2 className="poster__title poster__title--calm">{project.title}</h2>
      {text && <p>{project.description.split('\n')[0]}</p>}
      <p className="poster__foot">
        <span>{project.author.name}</span>
        <span>cherche {plural(project.openPlaces, 'personne')}</span>
      </p>
    </Poster>
  );
}

export function Landing() {
  usePageTitle('CampusConnect');
  const navigate = useNavigate();
  const { mode, enterAsVisitor } = useSession();
  const accounts = useAccountsOpen();

  if (mode === 'member' || mode === 'visitor') return <Navigate to="/dashboard" replace />;

  /** Arracher une languette ici, c'est entrer en visiteur devant la bonne affiche. */
  const tearTo: TearTo = (href, state) => () =>
    afterTear().then(() => {
      enterAsVisitor();
      navigate(href, { state });
    });

  return (
    <div className="app app--wall">
      <main className="page">
        <div className="hero">
          <div className="hero__poster">
            <Poster id="accueil" paper="paper">
              <p className="wordmark">CampusConnect</p>
              <h1 className="hero__title">Le panneau d’affichage de la fac, sans la fac</h1>
              <p className="hero__lead">
                Des projets qui cherchent du monde, des ateliers, des stages, des fiches de cours. On lit, on arrache
                une languette, on y va.
              </p>
              <div className="row">
                <button
                  type="button"
                  className="btn btn--big"
                  onClick={() => {
                    enterAsVisitor();
                    navigate('/dashboard');
                  }}
                >
                  Explorer en visiteur
                </button>
                {accounts.data && (
                  <Link className="btn btn--plain btn--big" to="/login">
                    J’ai un compte
                  </Link>
                )}
              </div>
              <p className="small muted">Aucune inscription. Les personnes et les entreprises sont inventées.</p>
            </Poster>
            <div className="hero__under">
              <ProjectPreview project={small} tearTo={tearTo} />
            </div>
          </div>
          <div className="hero__col">
            <Poster
              id={event.id}
              paper={EVENT_PAPER[event.category]}
              strip={
                <TearStrip
                  label="je viens"
                  slots={event.capacity - event.registered}
                  taken={false}
                  description={`Voir « ${event.title} » en visiteur`}
                  onTear={tearTo(`/events#${event.id}`)}
                />
              }
            >
              <div className="date">
                <span className="date__day">{dayNumber(event.startsAt)}</span>
                <span className="date__rest">
                  {weekday(event.startsAt)}
                  <br />
                  {month(event.startsAt)}
                </span>
              </div>
              <h2 className="poster__title poster__title--calm">{event.title}</h2>
              <p className="room">
                {event.location}, {timeSlot(event.startsAt, event.endsAt)}
              </p>
            </Poster>
            <Poster
              id={offer.id}
              paper="rose"
              strip={
                <TearStrip
                  label="je garde"
                  slots={offer.posts}
                  taken={false}
                  description={`Voir l’annonce « ${offer.title} » en visiteur`}
                  onTear={tearTo(`/annonces#${offer.id}`)}
                />
              }
            >
              <p className="room">
                {offer.kind}, {offer.duration}
                <br />
                {offer.city}
              </p>
              <p>
                <strong>{offer.company}</strong>. {offer.description}
              </p>
            </Poster>
          </div>
          <div className="hero__col">
            <ProjectPreview project={project} text tearTo={tearTo} />
          </div>
        </div>
      </main>
      <footer className="colophon">
        <span>Projet étudiant.</span>
        <a href="https://github.com/yanimohellebi26/CampusConnect">Le code sur GitHub</a>
      </footer>
    </div>
  );
}
