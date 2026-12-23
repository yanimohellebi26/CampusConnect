/** Formes rendues par l'API (backend/src) et reprises par le mode visiteur. */

export const PROJECT_CATEGORIES = ['Web', 'Mobile', 'IA', 'Jeux', 'Systèmes'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const EVENT_CATEGORIES = ['Hackathon', 'Atelier', 'Conférence', 'Rencontre'] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export type ApplicationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface Person {
  id: string;
  name: string;
}

export interface Me {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  headline: string;
  bio: string;
  skills: string[];
  createdAt: string;
}

export interface Application {
  id: string;
  applicant: Person;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  openPlaces: number;
  done: boolean;
  createdAt: string;
  author: Person;
  members: Array<Person & { role: string }>;
  isMine: boolean;
  myApplication: { id: string; status: ApplicationStatus } | null;
  /** Vide pour tout le monde, sauf pour l'auteur du projet. */
  applications: Application[];
}

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  location: string;
  startsAt: string;
  endsAt: string;
  capacity: number;
  registered: number;
  organizer: Person;
  isMine: boolean;
  isRegistered: boolean;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  category: string;
}

export interface Message {
  id: string;
  author: Person;
  content: string;
  createdAt: string;
}

export interface ProjectInput {
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  openPlaces: number;
}

export interface EventInput {
  title: string;
  description: string;
  category: EventCategory;
  location: string;
  startsAt: string;
  endsAt: string;
  capacity: number;
}

export type ProfileInput = Partial<Pick<Me, 'firstName' | 'lastName' | 'headline' | 'bio' | 'skills'>>;

/** Ce que les pages savent faire. Deux réalisations : l'API, et le navigateur pour le visiteur. */
export interface CampusSource {
  projects(): Promise<Project[]>;
  project(id: string): Promise<Project>;
  createProject(input: ProjectInput): Promise<Project>;
  updateProject(id: string, input: Partial<ProjectInput> & { done?: boolean }): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  apply(projectId: string, message: string): Promise<Project>;
  withdraw(applicationId: string): Promise<void>;
  decide(applicationId: string, status: 'ACCEPTED' | 'REJECTED'): Promise<Project>;
  events(): Promise<CampusEvent[]>;
  createEvent(input: EventInput): Promise<CampusEvent>;
  deleteEvent(id: string): Promise<void>;
  register(eventId: string): Promise<CampusEvent>;
  unregister(eventId: string): Promise<CampusEvent>;
  rooms(): Promise<Room[]>;
  messages(roomId: string): Promise<Message[]>;
  send(roomId: string, content: string): Promise<Message>;
  updateProfile(input: ProfileInput): Promise<Me>;
}

export class CampusError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}
