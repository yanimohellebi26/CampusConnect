import {
  CanActivate,
  createParamDecorator,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { SESSION_COOKIE } from '../config';
import { PUBLIC_KEY } from '../public.decorator';
import { AuthService, type Me } from './auth.service';

type SessionRequest = Request & { me?: Me };

/** Posé sur toute l'application : une route est protégée sauf si elle porte @Public(). */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly auth: AuthService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<SessionRequest>();
    const cookies = request.cookies as Record<string, unknown>;
    const token = cookies[SESSION_COOKIE];
    const me =
      typeof token === 'string' ? await this.auth.fromToken(token) : null;
    if (!me) throw new UnauthorizedException('Connectez-vous pour continuer.');
    request.me = me;
    return true;
  }
}

export const CurrentUser = createParamDecorator(
  (_: unknown, context: ExecutionContext): Me =>
    context.switchToHttp().getRequest<SessionRequest>().me!,
);
