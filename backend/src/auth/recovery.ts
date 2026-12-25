import { createHmac, timingSafeEqual } from 'node:crypto';
import { jwtSecret } from '../config';

/** Sans I, L, O ni U, qui se confondent à la lecture. */
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const LENGTH = 20;

interface Account {
  id: string;
  password_hash: string | null;
}

const digest = (purpose: string, { id, password_hash }: Account) =>
  createHmac('sha256', jwtSecret())
    .update(`${purpose}:${id}:${password_hash}`)
    .digest();

/**
 * Code de secours du compte, 100 bits. Il se recalcule, donc rien n'est stocké,
 * et il dépend de l'empreinte du mot de passe : changer celui-ci le périme.
 */
export function recoveryCode(account: Account): string {
  const letters = [...digest('recovery', account).subarray(0, LENGTH)].map(
    (byte) => ALPHABET[byte % ALPHABET.length],
  );
  return letters.join('').replace(/.{5}(?=.)/g, '$&-');
}

/** Accepte les minuscules, les espaces, et O, I ou L recopiés à la place de 0 et 1. */
const normalize = (code: string) =>
  code
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');

export function isRecoveryCode(account: Account, given: string): boolean {
  const expected = Buffer.from(normalize(recoveryCode(account)));
  const received = Buffer.from(normalize(given));
  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  );
}

/** Marque portée par la session : un nouveau mot de passe ferme les sessions ouvertes avant lui. */
export const sessionMark = (account: Account): string =>
  digest('session', account).toString('base64url').slice(0, 16);
