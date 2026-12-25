import { HttpException, HttpStatus } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { PrismaService } from './prisma.service';

const DAY_MS = 24 * 3600_000;

/** Créations permises par compte sur 24 heures. */
export const DAILY_QUOTA = {
  projects: 5,
  events: 5,
  applications: 20,
} as const;

const REFUSAL = {
  projects: 'projets publiés',
  events: 'événements publiés',
  applications: 'candidatures envoyées',
} as const;

/** Crée si le compte n'a pas atteint sa limite du jour. */
export function withinDailyQuota<T>(
  prisma: PrismaService,
  userId: string,
  kind: keyof typeof DAILY_QUOTA,
  countSince: (tx: Prisma.TransactionClient, since: Date) => Promise<number>,
  create: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  return prisma.$transaction(async (tx) => {
    // Verrou sur le compte : des créations simultanées sont comptées l'une après l'autre.
    await tx.$queryRaw`SELECT id FROM "User" WHERE id = ${userId} FOR UPDATE`;
    const recent = await countSince(tx, new Date(Date.now() - DAY_MS));
    if (recent >= DAILY_QUOTA[kind]) {
      throw new HttpException(
        `Limite atteinte : ${DAILY_QUOTA[kind]} ${REFUSAL[kind]} en 24 heures. Réessayez demain.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    return create(tx);
  });
}
