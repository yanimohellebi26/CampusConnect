import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { pageArgs, type PageDto } from '../page.dto';
import { personSelect, toPerson, type Person } from '../people';
import { PrismaService } from '../prisma.service';
import { withinDailyQuota } from '../quota';
import type { CreateEventDto } from './events.dto';

export interface EventView {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  startsAt: string;
  endsAt: string;
  capacity: number;
  registered: number;
  organizer: Person;
  isMine: boolean;
  isRegistered: boolean;
}

const eventInclude = (meId: string) =>
  ({
    organizer: { select: personSelect },
    registrations: { where: { user_id: meId }, select: { user_id: true } },
    _count: { select: { registrations: true } },
  }) satisfies Prisma.EventInclude;

type EventRow = Prisma.EventGetPayload<{
  include: ReturnType<typeof eventInclude>;
}>;

function toView(event: EventRow, meId: string): EventView {
  return {
    id: event.id,
    title: event.title,
    description: event.description,
    category: event.category,
    location: event.location,
    startsAt: event.starts_at.toISOString(),
    endsAt: event.ends_at.toISOString(),
    capacity: event.capacity,
    registered: event._count.registrations,
    organizer: toPerson(event.organizer),
    isMine: event.organizer_id === meId,
    isRegistered: event.registrations.length > 0,
  };
}

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(meId: string, page: PageDto): Promise<EventView[]> {
    const events = await this.prisma.event.findMany({
      where: { ends_at: { gt: new Date() } },
      include: eventInclude(meId),
      orderBy: [{ starts_at: 'asc' }, { id: 'asc' }],
      ...pageArgs(page),
    });
    return events.map((event) => toView(event, meId));
  }

  async create(meId: string, dto: CreateEventDto): Promise<EventView> {
    if (dto.startsAt <= new Date()) {
      throw new BadRequestException("L'événement doit commencer plus tard.");
    }
    if (dto.endsAt <= dto.startsAt) {
      throw new BadRequestException('La fin doit suivre le début.');
    }
    const event = await withinDailyQuota(
      this.prisma,
      meId,
      'events',
      (tx, since) =>
        tx.event.count({
          where: { organizer_id: meId, created_at: { gt: since } },
        }),
      (tx) =>
        tx.event.create({
          data: {
            organizer_id: meId,
            title: dto.title,
            description: dto.description,
            category: dto.category,
            location: dto.location,
            starts_at: dto.startsAt,
            ends_at: dto.endsAt,
            capacity: dto.capacity,
          },
          include: eventInclude(meId),
        }),
    );
    return toView(event, meId);
  }

  async remove(id: string, meId: string): Promise<void> {
    const event = await this.prisma.event.findUnique({ where: { id } });
    if (!event) throw new NotFoundException('Événement introuvable.');
    if (event.organizer_id !== meId) {
      throw new ForbiddenException("Vous n'organisez pas cet événement.");
    }
    await this.prisma.event.delete({ where: { id } });
  }

  async register(id: string, meId: string): Promise<EventView> {
    await this.prisma.$transaction(async (tx) => {
      // Verrou sur la ligne : deux inscriptions simultanées ne prennent pas la même dernière place.
      const rows = await tx.$queryRaw<
        Array<{ capacity: number; ends_at: Date }>
      >`SELECT capacity, ends_at FROM "Event" WHERE id = ${id} FOR UPDATE`;
      if (rows.length === 0) {
        throw new NotFoundException('Événement introuvable.');
      }
      if (rows[0].ends_at <= new Date()) {
        throw new ConflictException('Cet événement est terminé.');
      }
      const already = await tx.eventRegistration.count({
        where: { event_id: id, user_id: meId },
      });
      if (already > 0) return;
      const registered = await tx.eventRegistration.count({
        where: { event_id: id },
      });
      if (registered >= rows[0].capacity) {
        throw new ConflictException("Il n'y a plus de place.");
      }
      await tx.eventRegistration.create({
        data: { event_id: id, user_id: meId },
      });
    });
    return this.get(id, meId);
  }

  async unregister(id: string, meId: string): Promise<EventView> {
    await this.prisma.eventRegistration.deleteMany({
      where: { event_id: id, user_id: meId },
    });
    return this.get(id, meId);
  }

  private async get(id: string, meId: string): Promise<EventView> {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: eventInclude(meId),
    });
    if (!event) throw new NotFoundException('Événement introuvable.');
    return toView(event, meId);
  }
}
