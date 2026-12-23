import type { Prisma } from '@prisma/client';

/** Colonnes suffisantes pour nommer quelqu'un : l'e-mail n'est jamais montré aux autres. */
export const personSelect = {
  id: true,
  profile: { select: { first_name: true, last_name: true } },
} satisfies Prisma.UserSelect;

type PersonRow = Prisma.UserGetPayload<{ select: typeof personSelect }>;

export interface Person {
  id: string;
  name: string;
}

export function toPerson(user: PersonRow): Person {
  const name = [user.profile?.first_name, user.profile?.last_name]
    .filter(Boolean)
    .join(' ');
  return { id: user.id, name: name || 'Compte sans nom' };
}
