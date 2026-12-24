import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { demoOffers, demoResources } from '../campus/demo';
import { useEvents, useProjects } from '../campus/queries';
import type { Message } from '../campus/types';
import { longDate, of } from '../lib/format';
import { Art } from './art/Art';
import { CourseDiagram } from './art/courses';

/** Adresse d'une affiche écrite dans un message : « /projects/velobus », « /events#atelier-git ». */
const POSTER_PATH = /\/(projects\/|events#|resources#|annonces#)([\w-]+)/g;
const CODE = /`([^`\n]+)`/g;

export interface Mention {
  kind: string;
  id: string;
  href: string;
  title: string;
  detail: string;
}

/** Retrouve les affiches citées dans des messages. Une adresse inconnue est laissée en texte. */
export function useMentions(): (content: string) => Mention[] {
  const projects = useProjects().data ?? [];
  const events = useEvents().data ?? [];
  const find = (kind: string, id: string): Pick<Mention, 'title' | 'detail'> | undefined => {
    if (kind === 'projects/') {
      const project = projects.find((candidate) => candidate.id === id);
      return project && { title: project.title, detail: `Projet ${of(project.author.name)}` };
    }
    if (kind === 'events#') {
      const event = events.find((candidate) => candidate.id === id);
      return event && { title: event.title, detail: `${longDate(event.startsAt)}, ${event.location}` };
    }
    if (kind === 'resources#') {
      const sheet = demoResources().find((candidate) => candidate.id === id);
      return sheet && { title: sheet.title, detail: `${sheet.subject}, ${sheet.year}` };
    }
    const offer = demoOffers().find((candidate) => candidate.id === id);
    return offer && { title: offer.title, detail: `${offer.company}, ${offer.city}` };
  };
  return (content) =>
    [...content.matchAll(POSTER_PATH)].flatMap(([href, kind, id]) => {
      const found = find(kind, id);
      return found ? [{ kind, id, href, ...found }] : [];
    });
}

export function MentionCard({ mention }: { mention: Mention }) {
  return (
    <Link className="mention" to={mention.href}>
      <span className="mention__thumb" aria-hidden="true">
        {mention.kind === 'resources#' ? <CourseDiagram id={mention.id} /> : <Art id={mention.id} />}
      </span>
      <span>
        <span className="mention__title">{mention.title}</span>
        <br />
        <span className="small muted">{mention.detail}</span>
      </span>
    </Link>
  );
}

/** Texte d'un message : le code entre accents graves, et les affiches citées en vignettes sous le texte. */
export function MessageBody({ message, mentions }: { message: Message; mentions: Mention[] }) {
  const text = mentions.reduce((rest, { href }) => rest.replace(href, ''), message.content).trim();
  const parts = text.split(CODE);
  return (
    <>
      {text && (
        <p className="message__text">
          {parts.map((part, index) => (index % 2 ? <code key={index}>{part}</code> : <Fragment key={index}>{part}</Fragment>))}
        </p>
      )}
      {mentions.map((mention) => (
        <MentionCard key={mention.href} mention={mention} />
      ))}
    </>
  );
}
