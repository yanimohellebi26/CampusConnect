import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { createHmac } from 'node:crypto';
import { jwtSecret } from '../config';
import { PrismaService } from '../prisma.service';

const MINUTE = 60_000;

export const LIMITS = {
  /** Essais de mot de passe sur un même compte, depuis une même adresse. */
  account: { max: 8, windowMs: 15 * MINUTE },
  /** Essais depuis une même adresse, tous comptes confondus. */
  address: { max: 40, windowMs: 15 * MINUTE },
  signup: { max: 10, windowMs: 60 * MINUTE },
} as const;

/**
 * L'adresse IP n'est gardée que sous forme d'empreinte, effacée au premier essai qui suit l'heure écoulée.
 * L'empreinte dépend du secret du serveur : sans lui, on ne la retrouve pas en essayant toutes les adresses.
 */
const fingerprint = (text: string) =>
  createHmac('sha256', jwtSecret()).update(text).digest('hex').slice(0, 32);

@Injectable()
export class AttemptsService {
  constructor(private readonly prisma: PrismaService) {}

  /** Enregistre l'essai puis compte : deux essais simultanés se voient l'un l'autre. */
  async hit(kind: keyof typeof LIMITS, ...parts: string[]): Promise<void> {
    const key = this.key(kind, parts);
    const { max, windowMs } = LIMITS[kind];
    await this.prisma.authAttempt.create({ data: { key } });
    const recent = await this.prisma.authAttempt.count({
      where: { key, created_at: { gt: new Date(Date.now() - windowMs) } },
    });
    await this.prisma.authAttempt.deleteMany({
      where: { created_at: { lt: new Date(Date.now() - 60 * MINUTE) } },
    });
    if (recent > max) {
      throw new HttpException(
        `Trop d'essais. Réessayez dans ${windowMs / MINUTE} minutes.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  async clear(kind: keyof typeof LIMITS, ...parts: string[]): Promise<void> {
    await this.prisma.authAttempt.deleteMany({
      where: { key: this.key(kind, parts) },
    });
  }

  private key(kind: string, parts: string[]) {
    return `${kind}:${fingerprint(parts.join('|'))}`;
  }
}
