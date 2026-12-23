import { Controller, Get, Logger } from '@nestjs/common';
import { isConfigured } from './config';
import { PrismaService } from './prisma.service';
import { Public } from './public.decorator';

@Controller('health')
export class HealthController {
  private readonly logger = new Logger(HealthController.name);

  constructor(private readonly prisma: PrismaService) {}

  /** L'interface n'affiche les formulaires de compte que si `accounts` vaut true. */
  @Public()
  @Get()
  async check(): Promise<{
    accounts: boolean;
    reason?: 'not-configured' | 'database';
  }> {
    if (!isConfigured()) return { accounts: false, reason: 'not-configured' };
    try {
      // Échoue aussi si la migration n'a pas été appliquée.
      await this.prisma.room.count();
      return { accounts: true };
    } catch (error) {
      this.logger.error(error instanceof Error ? error.message : error);
      return { accounts: false, reason: 'database' };
    }
  }
}
