import { Link } from 'react-router-dom';
import type { Project } from '../campus/types';
import { projectPhoto } from '../campus/visuals';
import { plural, since } from '../lib/format';

const firstParagraph = (text: string) => text.split('\n')[0];

/** Où en est l'équipe, et ce que cela change pour la personne qui lit. */
export function teamStatus(project: Project): { text: string; isOpen: boolean } {
  if (project.done) return { text: 'Terminé', isOpen: false };
  if (project.openPlaces === 0) return { text: 'Équipe complète', isOpen: false };
  return { text: plural(project.openPlaces, 'place'), isOpen: true };
}

/** Ce que la personne a déjà à faire avec ce projet. */
function ownStatus(project: Project): string | null {
  const waiting = project.applications.filter(({ status }) => status === 'PENDING').length;
  if (project.isMine) return waiting > 0 ? `Votre projet, ${plural(waiting, 'candidature')} à lire` : 'Votre projet';
  if (project.myApplication?.status === 'PENDING') return 'Candidature envoyée';
  if (project.myApplication?.status === 'ACCEPTED') return 'Vous êtes dans l’équipe';
  return null;
}

export function ProjectRow({ project, onOpen }: { project: Project; onOpen?: () => void }) {
  const photo = projectPhoto(project.id);
  const status = teamStatus(project);
  const own = ownStatus(project);
  return (
    <li className="project" id={project.id}>
      <div className="project__main">
        <h3 className="project__title">
          <Link to={`/projects/${project.id}`} onClick={onOpen}>
            {project.title}
          </Link>
        </h3>
        <p className="project__by">
          {project.author.name}, {since(project.createdAt)}
        </p>
        <p className="project__text">{firstParagraph(project.description)}</p>
        <p className="project__foot">
          <span className={status.isOpen ? 'project__places' : 'project__closed'}>{status.text}</span>
          <span>{project.technologies.join(', ')}</span>
        </p>
        {own && <p className="project__own">{own}</p>}
      </div>
      {photo && <img className="project__photo" src={photo.src} srcSet={photo.srcSet} sizes="210px" alt="" width={208} height={140} loading="lazy" />}
    </li>
  );
}
