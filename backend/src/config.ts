export const SESSION_COOKIE = 'cc_session';
export const SESSION_DAYS = 7;

const MIN_SECRET_LENGTH = 32;

export function jwtSecret(): string {
  return process.env.JWT_SECRET ?? '';
}

/** Sans base ou sans vrai secret, l'API répond 503 et l'interface ne propose que le mode visiteur. */
export function isConfigured(): boolean {
  return (
    Boolean(process.env.DATABASE_URL) && jwtSecret().length >= MIN_SECRET_LENGTH
  );
}
