import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import type { Room } from '@prisma/client';
import { CurrentUser } from '../auth/auth.guard';
import type { Me } from '../auth/auth.service';
import { Text } from '../validation';
import { RoomsService, type MessageView } from './rooms.service';

export class SendMessageDto {
  @Text('Message', 1, 2000)
  content: string;
}

@Controller('rooms')
export class RoomsController {
  constructor(private readonly rooms: RoomsService) {}

  @Get()
  list(): Promise<Room[]> {
    return this.rooms.list();
  }

  @Get(':id/messages')
  messages(@Param('id') id: string): Promise<MessageView[]> {
    return this.rooms.messages(id);
  }

  @Post(':id/messages')
  send(
    @Param('id') id: string,
    @CurrentUser() me: Me,
    @Body() dto: SendMessageDto,
  ): Promise<MessageView> {
    return this.rooms.send(id, me.id, dto.content);
  }
}
