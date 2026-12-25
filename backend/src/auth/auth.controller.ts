import { Body, Controller, HttpCode, Post, Req, Res } from '@nestjs/common';
import type { CookieOptions, Request, Response } from 'express';
import { SESSION_COOKIE, SESSION_DAYS } from '../config';
import { Public } from '../public.decorator';
import { AttemptsService } from './attempts.service';
import { LoginDto, RegisterDto, ResetDto } from './auth.dto';
import { AuthService, type Me, type MeWithCode } from './auth.service';

/** SameSite=Lax : le cookie n'accompagne pas une requête d'écriture venue d'un autre site. */
const cookieOptions = (): CookieOptions => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/api/v1',
});

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly attempts: AttemptsService,
  ) {}

  @Post('register')
  async register(
    @Body() dto: RegisterDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<MeWithCode> {
    await this.attempts.hit('signup', request.ip ?? '');
    return this.open(response, await this.auth.register(dto));
  }

  @Post('reset')
  @HttpCode(200)
  async reset(
    @Body() dto: ResetDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<MeWithCode> {
    const ip = request.ip ?? '';
    await this.attempts.hit('address', ip);
    await this.attempts.hit('account', ip, dto.email);
    const me = await this.auth.reset(dto);
    await this.attempts.clear('account', ip, dto.email);
    return this.open(response, me);
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body() dto: LoginDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<Me> {
    const ip = request.ip ?? '';
    await this.attempts.hit('address', ip);
    await this.attempts.hit('account', ip, dto.email);
    const me = await this.auth.login(dto);
    await this.attempts.clear('account', ip, dto.email);
    return this.open(response, me);
  }

  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) response: Response): void {
    response.clearCookie(SESSION_COOKIE, cookieOptions());
  }

  private async open<T extends Me>(response: Response, me: T): Promise<T> {
    response.cookie(SESSION_COOKIE, await this.auth.sign(me.id), {
      ...cookieOptions(),
      maxAge: SESSION_DAYS * 24 * 3600 * 1000,
    });
    return me;
  }
}
