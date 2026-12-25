import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Patch,
  Post,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { AttemptsService } from './attempts.service';
import { RecoveryCodeDto, UpdateProfileDto } from './auth.dto';
import { CurrentUser } from './auth.guard';
import { AuthService, type Me } from './auth.service';

@Controller('me')
export class ProfileController {
  constructor(
    private readonly auth: AuthService,
    private readonly attempts: AttemptsService,
  ) {}

  @Get()
  me(@CurrentUser() me: Me): Me {
    return me;
  }

  @Patch()
  update(@CurrentUser() me: Me, @Body() dto: UpdateProfileDto): Promise<Me> {
    return this.auth.updateProfile(me.id, dto);
  }

  @Post('recovery-code')
  @HttpCode(200)
  async recoveryCode(
    @CurrentUser() me: Me,
    @Body() dto: RecoveryCodeDto,
    @Req() request: Request,
  ): Promise<{ recoveryCode: string }> {
    const ip = request.ip ?? '';
    await this.attempts.hit('account', ip, me.email);
    const recoveryCode = await this.auth.revealCode(me.id, dto.password);
    await this.attempts.clear('account', ip, me.email);
    return { recoveryCode };
  }

  @Delete()
  @HttpCode(204)
  remove(@CurrentUser() me: Me): Promise<void> {
    return this.auth.deleteAccount(me.id);
  }
}
