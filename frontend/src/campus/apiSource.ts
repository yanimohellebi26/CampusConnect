import { CampusError, type CampusSource, type Me } from './types';

const UNREACHABLE = 'Le serveur ne répond pas. Réessayez dans un instant, ou explorez en visiteur.';
const TIMEOUT_MS = 20_000;

let onSessionLost = () => {};
/** Appelé quand le serveur refuse la session : cookie expiré ou compte supprimé. */
export function setSessionLostHandler(handler: () => void): void {
  onSessionLost = handler;
}

async function http<T>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api/v1${path}`, {
      method,
      // Le cookie de session est httpOnly : le navigateur le joint, le code ne le voit jamais.
      credentials: 'same-origin',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new CampusError(UNREACHABLE);
  }
  if (response.status === 204) return undefined as T;

  const data: unknown = await response.json().catch(() => null);
  if (response.ok && data !== null) return data as T;
  if (response.status === 401 && !path.startsWith('/auth/')) onSessionLost();
  const message = (data as { message?: string | string[] } | null)?.message;
  throw new CampusError(
    response.status >= 500 || !message ? UNREACHABLE : Array.isArray(message) ? message[0] : message,
    response.status,
  );
}

const id = encodeURIComponent;

interface RecoveryCode {
  recoveryCode: string;
}

/** Taille d'une page de l'API (backend/src/page.dto.ts). */
const PAGE_SIZE = 100;
const MAX_PAGES = 10;

/** Toute la liste, page après page : les filtres et leurs compteurs travaillent sur l'ensemble. */
async function everyPage<T extends { id: string }>(path: string): Promise<T[]> {
  const all: T[] = [];
  for (let page = 0; page < MAX_PAGES; page++) {
    const last = all.at(-1);
    const next = await http<T[]>('GET', last ? `${path}?after=${id(last.id)}` : path);
    all.push(...next);
    if (next.length < PAGE_SIZE) break;
  }
  return all;
}

export const accountApi = {
  /** Vrai si l'instance accepte les comptes : base en place, migration appliquée, secret défini. */
  open: () =>
    http<{ accounts: boolean }>('GET', '/health').then(
      (health) => health.accounts,
      () => false,
    ),
  me: () => http<Me>('GET', '/me'),
  login: (input: { email: string; password: string }) => http<Me>('POST', '/auth/login', input),
  register: (input: { email: string; password: string; firstName: string; lastName: string }) =>
    http<Me & RecoveryCode>('POST', '/auth/register', input),
  /** Remplace un mot de passe oublié, contre le code de secours. */
  reset: (input: { email: string; code: string; password: string }) =>
    http<Me & RecoveryCode>('POST', '/auth/reset', input),
  recoveryCode: (password: string) => http<RecoveryCode>('POST', '/me/recovery-code', { password }),
  logout: () => http<void>('POST', '/auth/logout'),
  remove: () => http<void>('DELETE', '/me'),
};

export const apiSource: CampusSource = {
  projects: () => everyPage('/projects'),
  project: (projectId) => http('GET', `/projects/${id(projectId)}`),
  createProject: (input) => http('POST', '/projects', input),
  updateProject: (projectId, input) => http('PATCH', `/projects/${id(projectId)}`, input),
  deleteProject: (projectId) => http('DELETE', `/projects/${id(projectId)}`),
  apply: (projectId, message) => http('POST', `/projects/${id(projectId)}/applications`, { message }),
  withdraw: (applicationId) => http('DELETE', `/applications/${id(applicationId)}`),
  decide: (applicationId, status) => http('PATCH', `/applications/${id(applicationId)}`, { status }),
  events: () => everyPage('/events'),
  createEvent: (input) => http('POST', '/events', input),
  deleteEvent: (eventId) => http('DELETE', `/events/${id(eventId)}`),
  register: (eventId) => http('PUT', `/events/${id(eventId)}/registration`),
  unregister: (eventId) => http('DELETE', `/events/${id(eventId)}/registration`),
  rooms: () => http('GET', '/rooms'),
  messages: (roomId) => http('GET', `/rooms/${id(roomId)}/messages`),
  send: (roomId, content) => http('POST', `/rooms/${id(roomId)}/messages`, { content }),
  updateProfile: (input) => http('PATCH', '/me', input),
};
