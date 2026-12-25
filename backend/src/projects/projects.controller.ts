import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CurrentUser } from '../auth/auth.guard';
import type { Me } from '../auth/auth.service';
import { PageDto } from '../page.dto';
import { ApplyDto, CreateProjectDto, UpdateProjectDto } from './projects.dto';
import { ProjectsService, type ProjectView } from './projects.service';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  list(@CurrentUser() me: Me, @Query() page: PageDto): Promise<ProjectView[]> {
    return this.projects.list(me.id, page);
  }

  @Get(':id')
  get(@Param('id') id: string, @CurrentUser() me: Me): Promise<ProjectView> {
    return this.projects.get(id, me.id);
  }

  @Post()
  create(
    @CurrentUser() me: Me,
    @Body() dto: CreateProjectDto,
  ): Promise<ProjectView> {
    return this.projects.create(me.id, dto);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @CurrentUser() me: Me,
    @Body() dto: UpdateProjectDto,
  ): Promise<ProjectView> {
    return this.projects.update(id, me.id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string, @CurrentUser() me: Me): Promise<void> {
    return this.projects.remove(id, me.id);
  }

  @Post(':id/applications')
  apply(
    @Param('id') id: string,
    @CurrentUser() me: Me,
    @Body() dto: ApplyDto,
  ): Promise<ProjectView> {
    return this.projects.apply(id, me.id, dto);
  }
}
