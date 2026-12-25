import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CurrentUser } from '../auth/auth.guard';
import type { Me } from '../auth/auth.service';
import { PageDto } from '../page.dto';
import { CreateEventDto } from './events.dto';
import { EventsService, type EventView } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Get()
  list(@CurrentUser() me: Me, @Query() page: PageDto): Promise<EventView[]> {
    return this.events.list(me.id, page);
  }

  @Post()
  create(
    @CurrentUser() me: Me,
    @Body() dto: CreateEventDto,
  ): Promise<EventView> {
    return this.events.create(me.id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string, @CurrentUser() me: Me): Promise<void> {
    return this.events.remove(id, me.id);
  }

  @Put(':id/registration')
  register(@Param('id') id: string, @CurrentUser() me: Me): Promise<EventView> {
    return this.events.register(id, me.id);
  }

  @Delete(':id/registration')
  unregister(
    @Param('id') id: string,
    @CurrentUser() me: Me,
  ): Promise<EventView> {
    return this.events.unregister(id, me.id);
  }
}
