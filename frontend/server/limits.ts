/**
 * Garde-fous de la démo publique : demandes par adresse et par jour.
 * Les compteurs vivent en mémoire, donc par instance de la fonction : un frein à l'abus, pas un décompte exact.
 */
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

export class CallLimiter {
  private byAddress = new Map<string, number[]>();
  private all: number[] = [];

  constructor(
    private readonly perHour: number,
    private readonly perDay: number,
    private readonly now: () => number = Date.now,
  ) {}

  /** Compte la demande, ou renvoie un refus avec l'attente en secondes. */
  hit(address: string): { message: string; retryAfter: number } | null {
    const now = this.now();
    this.all = this.all.filter((at) => at > now - DAY);
    for (const [key, times] of this.byAddress) {
      const recent = times.filter((at) => at > now - HOUR);
      if (recent.length > 0) this.byAddress.set(key, recent);
      else this.byAddress.delete(key);
    }

    if (this.all.length >= this.perDay) {
      return { message: 'Le nombre de demandes prévu pour la journée est atteint.', retryAfter: seconds(this.all[0] + DAY - now) };
    }
    const mine = this.byAddress.get(address) ?? [];
    if (mine.length >= this.perHour) {
      const retryAfter = seconds(mine[0] + HOUR - now);
      return {
        message: `Vous avez fait ${this.perHour} demandes en une heure. Réessayez dans ${Math.ceil(retryAfter / 60)} min.`,
        retryAfter,
      };
    }
    this.byAddress.set(address, [...mine, now]);
    this.all.push(now);
    return null;
  }
}

const seconds = (ms: number) => Math.max(1, Math.ceil(ms / 1000));
