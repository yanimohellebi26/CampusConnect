import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Param,
  Patch,
} from '@nestjs/common';
import { CurrentUser } from '../auth/auth.guard';
import type { Me } from '../auth/auth.service';
import { DecideDto } from './projects.dto';
import { ProjectsService, type ProjectView } from './projects.service';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly projects: ProjectsService) {}

  @Patch(':id')
  decide(
    @Param('id') id: string,
    @CurrentUser() me: Me,
    @Body() dto: DecideDto,
  ): Promise<ProjectView> {
    return this.projects.decide(id, me.id, dto.status);
  }

  @Delete(':id')
  @HttpCode(204)
  withdraw(@Param('id') id: string, @CurrentUser() me: Me): Promise<void> {
    return this.projects.withdraw(id, me.id);
  }
}
