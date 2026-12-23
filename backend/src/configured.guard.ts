import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { isConfigured } from './config';
import { HealthController } from './health.controller';

@Injectable()
export class ConfiguredGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (isConfigured() || context.getClass() === HealthController) return true;
    throw new ServiceUnavailableException(
      "Les comptes ne sont pas ouverts sur cette instance : la base de données n'est pas configurée.",
    );
  }
}
