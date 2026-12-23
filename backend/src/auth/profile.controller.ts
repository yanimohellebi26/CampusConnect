import { Body, Controller, Delete, Get, HttpCode, Patch } from '@nestjs/common';
import { UpdateProfileDto } from './auth.dto';
import { CurrentUser } from './auth.guard';
import { AuthService, type Me } from './auth.service';

@Controller('me')
export class ProfileController {
  constructor(private readonly auth: AuthService) {}

  @Get()
  me(@CurrentUser() me: Me): Me {
    return me;
  }

  @Patch()
  update(@CurrentUser() me: Me, @Body() dto: UpdateProfileDto): Promise<Me> {
    return this.auth.updateProfile(me.id, dto);
  }

  @Delete()
  @HttpCode(204)
  remove(@CurrentUser() me: Me): Promise<void> {
    return this.auth.deleteAccount(me.id);
  }
}
