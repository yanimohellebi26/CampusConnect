import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Room } from '@prisma/client';
import { personSelect, toPerson, type Person } from '../people';
import { PrismaService } from '../prisma.service';

const PAGE_SIZE = 100;
const MAX_PER_MINUTE = 15;

export interface MessageView {
  id: string;
  author: Person;
  content: string;
  createdAt: string;
}

@Injectable()
export class RoomsService {
  constructor(private readonly prisma: PrismaService) {}

  list(): Promise<Room[]> {
    return this.prisma.room.findMany({ orderBy: { position: 'asc' } });
  }

  /** Les derniers messages, du plus ancien au plus récent. L'interface relit la liste à intervalle régulier. */
  async messages(roomId: string): Promise<MessageView[]> {
    await this.assertExists(roomId);
    const messages = await this.prisma.roomMessage.findMany({
      where: { room_id: roomId },
      include: { user: { select: personSelect } },
      orderBy: [{ created_at: 'desc' }, { id: 'desc' }],
      take: PAGE_SIZE,
    });
    return messages.reverse().map((message) => ({
      id: message.id,
      author: toPerson(message.user),
      content: message.content,
      createdAt: message.created_at.toISOString(),
    }));
  }

  async send(
    roomId: string,
    meId: string,
    content: string,
  ): Promise<MessageView> {
    await this.assertExists(roomId);
    const recent = await this.prisma.roomMessage.count({
      where: {
        user_id: meId,
        created_at: { gt: new Date(Date.now() - 60_000) },
      },
    });
    if (recent >= MAX_PER_MINUTE) {
      throw new HttpException(
        'Trop de messages en une minute. Attendez un peu.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    const message = await this.prisma.roomMessage.create({
      data: { room_id: roomId, user_id: meId, content },
      include: { user: { select: personSelect } },
    });
    return {
      id: message.id,
      author: toPerson(message.user),
      content: message.content,
      createdAt: message.created_at.toISOString(),
    };
  }

  private async assertExists(roomId: string): Promise<void> {
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Salon introuvable.');
  }
}
