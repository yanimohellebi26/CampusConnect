/**
 * Mode visiteur : les données de démonstration, plus ce que le visiteur a changé.
 * Seuls ses changements sont gardés, dans le localStorage. Aucune requête ne part.
 */
import { DEMO_ROOMS, VISITOR, demoEvents, demoMessages, demoProjects } from './demo';
import {
  CampusError,
  type CampusEvent,
  type CampusSource,
  type Me,
  type Message,
  type ProfileInput,
  type Project,
} from './types';

const KEY = 'campus-visiteur';

interface Changes {
  projects: Project[];
  edits: Record<string, Partial<Project>>;
  deleted: string[];
  applications: Record<string, { id: string }>;
  decisions: Record<string, 'ACCEPTED' | 'REJECTED'>;
  events: CampusEvent[];
  registrations: string[];
  messages: Record<string, Message[]>;
  profile: ProfileInput;
}

const EMPTY: Changes = {
  projects: [],
  edits: {},
  deleted: [],
  applications: {},
  decisions: {},
  events: [],
  registrations: [],
  messages: {},
  profile: {},
};

function read(): Changes {
  try {
    return { ...EMPTY, ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Changes>) };
  } catch {
    return EMPTY;
  }
}

function change(update: (current: Changes) => Partial<Changes>): void {
  const current = read();
  localStorage.setItem(KEY, JSON.stringify({ ...current, ...update(current) }));
}

export function clearVisitorChanges(): void {
  localStorage.removeItem(KEY);
}

export function visitorProfile(): Me {
  return { ...VISITOR, ...read().profile };
}

const newId = () => `local-${crypto.randomUUID()}`;
const visitor = () => {
  const me = visitorProfile();
  return { id: me.id, name: `${me.firstName} ${me.lastName}` };
};

/** Applique les changements du visiteur à un projet, candidatures comprises. */
function applyChanges(project: Project, changes: Changes): Project {
  const edited = { ...project, ...changes.edits[project.id] };
  const applications = edited.applications.map((a) => ({ ...a, status: changes.decisions[a.id] ?? a.status }));
  const accepted = applications.filter((a) => changes.decisions[a.id] === 'ACCEPTED');
  const mine = changes.applications[project.id];
  return {
    ...edited,
    applications,
    openPlaces: Math.max(0, edited.openPlaces - accepted.length),
    members: [...edited.members, ...accepted.map((a) => ({ ...a.applicant, role: 'Équipe' }))],
    myApplication: mine ? { id: mine.id, status: 'PENDING' } : edited.myApplication,
  };
}

function allProjects(): Project[] {
  const changes = read();
  return [...changes.projects, ...demoProjects()]
    .filter((project) => !changes.deleted.includes(project.id))
    .map((project) => applyChanges(project, changes))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function findProject(id: string): Project {
  const project = allProjects().find((candidate) => candidate.id === id);
  if (!project) throw new CampusError('Projet introuvable.', 404);
  return project;
}

function allEvents(): CampusEvent[] {
  const changes = read();
  return [...changes.events, ...demoEvents()]
    .filter((event) => !changes.deleted.includes(event.id) && new Date(event.endsAt) > new Date())
    .map((event) =>
      changes.registrations.includes(event.id)
        ? { ...event, isRegistered: true, registered: event.registered + 1 }
        : event,
    )
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

function findEvent(id: string): CampusEvent {
  const event = allEvents().find((candidate) => candidate.id === id);
  if (!event) throw new CampusError('Événement introuvable.', 404);
  return event;
}

export const visitorSource: CampusSource = {
  projects: async () => allProjects(),
  project: async (id) => findProject(id),

  async createProject(input) {
    const me = visitor();
    const project: Project = {
      ...input,
      id: newId(),
      done: false,
      createdAt: new Date().toISOString(),
      author: me,
      members: [{ ...me, role: 'Porte le projet' }],
      isMine: true,
      myApplication: null,
      applications: [],
    };
    change(({ projects }) => ({ projects: [project, ...projects] }));
    return project;
  },

  async updateProject(id, input) {
    change(({ edits, decisions }) => {
      const next = { ...edits[id], ...input };
      if (input.openPlaces !== undefined) {
        // Le formulaire donne les places restantes ; les personnes déjà acceptées s'en déduisent à l'affichage.
        const accepted = findProject(id).applications.filter((a) => decisions[a.id] === 'ACCEPTED').length;
        next.openPlaces = input.openPlaces + accepted;
      }
      return { edits: { ...edits, [id]: next } };
    });
    return findProject(id);
  },

  async deleteProject(id) {
    change(({ deleted, projects }) => ({
      deleted: [...deleted, id],
      projects: projects.filter((project) => project.id !== id),
    }));
  },

  async apply(projectId) {
    findProject(projectId);
    change(({ applications }) => ({ applications: { ...applications, [projectId]: { id: newId() } } }));
    return findProject(projectId);
  },

  async withdraw(applicationId) {
    change(({ applications }) => ({
      applications: Object.fromEntries(Object.entries(applications).filter(([, a]) => a.id !== applicationId)),
    }));
  },

  async decide(applicationId, status) {
    const project = allProjects().find((p) => p.applications.some((a) => a.id === applicationId));
    if (!project) throw new CampusError('Candidature introuvable.', 404);
    if (status === 'ACCEPTED' && project.openPlaces === 0) {
      throw new CampusError("Il n'y a plus de place dans l'équipe.", 409);
    }
    change(({ decisions }) => ({ decisions: { ...decisions, [applicationId]: status } }));
    return findProject(project.id);
  },

  events: async () => allEvents(),

  async createEvent(input) {
    if (new Date(input.startsAt) <= new Date()) throw new CampusError("L'événement doit commencer plus tard.", 400);
    if (input.endsAt <= input.startsAt) throw new CampusError('La fin doit suivre le début.', 400);
    const event: CampusEvent = {
      ...input,
      id: newId(),
      registered: 0,
      organizer: visitor(),
      isMine: true,
      isRegistered: false,
    };
    change(({ events }) => ({ events: [...events, event] }));
    return event;
  },

  async deleteEvent(id) {
    change(({ deleted, events }) => ({ deleted: [...deleted, id], events: events.filter((e) => e.id !== id) }));
  },

  async register(eventId) {
    const event = findEvent(eventId);
    if (!event.isRegistered && event.registered >= event.capacity) throw new CampusError("Il n'y a plus de place.", 409);
    change(({ registrations }) => ({ registrations: [...new Set([...registrations, eventId])] }));
    return findEvent(eventId);
  },

  async unregister(eventId) {
    change(({ registrations }) => ({ registrations: registrations.filter((id) => id !== eventId) }));
    return findEvent(eventId);
  },

  rooms: async () => DEMO_ROOMS,

  messages: async (roomId) => [...demoMessages(roomId), ...(read().messages[roomId] ?? [])],

  async send(roomId, content) {
    const message: Message = { id: newId(), author: visitor(), content, createdAt: new Date().toISOString() };
    change(({ messages }) => ({ messages: { ...messages, [roomId]: [...(messages[roomId] ?? []), message] } }));
    return message;
  },

  async updateProfile(input) {
    change(({ profile }) => ({ profile: { ...profile, ...input } }));
    return visitorProfile();
  },
};
