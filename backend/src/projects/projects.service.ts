import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { pageArgs, type PageDto } from '../page.dto';
import { personSelect, toPerson, type Person } from '../people';
import { PrismaService } from '../prisma.service';
import { withinDailyQuota } from '../quota';
import type {
  ApplyDto,
  CreateProjectDto,
  UpdateProjectDto,
} from './projects.dto';

type Status = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface ApplicationView {
  id: string;
  applicant: Person;
  message: string;
  status: Status;
  createdAt: string;
}

export interface ProjectView {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  openPlaces: number;
  done: boolean;
  createdAt: string;
  author: Person;
  members: Array<Person & { role: string }>;
  isMine: boolean;
  myApplication: { id: string; status: Status } | null;
  /** Les candidatures ne sont envoyées qu'à l'auteur du projet. */
  applications: ApplicationView[];
}

const projectInclude = {
  user: { select: personSelect },
  members: {
    include: { user: { select: personSelect } },
    orderBy: { joined_at: 'asc' },
  },
  applications: {
    include: { applicant: { select: personSelect } },
    orderBy: { created_at: 'asc' },
  },
} satisfies Prisma.ProjectInclude;

type ProjectRow = Prisma.ProjectGetPayload<{ include: typeof projectInclude }>;

function toView(project: ProjectRow, meId: string): ProjectView {
  const isMine = project.user_id === meId;
  const mine = project.applications.find((a) => a.applicant_id === meId);
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    category: project.tags[0] ?? 'Web',
    technologies: project.technologies,
    openPlaces: project.open_places,
    done: project.status === 'COMPLETED',
    createdAt: project.created_at.toISOString(),
    author: toPerson(project.user),
    members: project.members.map((member) => ({
      ...toPerson(member.user),
      role: member.role === 'owner' ? 'Porte le projet' : 'Équipe',
    })),
    isMine,
    myApplication: mine ? { id: mine.id, status: mine.status } : null,
    applications: isMine
      ? project.applications.map((application) => ({
          id: application.id,
          applicant: toPerson(application.applicant),
          message: application.message,
          status: application.status,
          createdAt: application.created_at.toISOString(),
        }))
      : [],
  };
}

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(meId: string, page: PageDto): Promise<ProjectView[]> {
    const projects = await this.prisma.project.findMany({
      where: { visibility: 'CAMPUS' },
      include: projectInclude,
      orderBy: [{ created_at: 'desc' }, { id: 'desc' }],
      ...pageArgs(page),
    });
    return projects.map((project) => toView(project, meId));
  }

  async get(id: string, meId: string): Promise<ProjectView> {
    const project = await this.prisma.project.findFirst({
      where: { id, visibility: 'CAMPUS' },
      include: projectInclude,
    });
    if (!project) throw new NotFoundException('Projet introuvable.');
    return toView(project, meId);
  }

  async create(meId: string, dto: CreateProjectDto): Promise<ProjectView> {
    const project = await withinDailyQuota(
      this.prisma,
      meId,
      'projects',
      (tx, since) =>
        tx.project.count({
          where: { user_id: meId, created_at: { gt: since } },
        }),
      (tx) =>
        tx.project.create({
          data: {
            user_id: meId,
            title: dto.title,
            description: dto.description,
            tags: [dto.category],
            technologies: dto.technologies,
            open_places: dto.openPlaces,
            status: 'ACTIVE',
            visibility: 'CAMPUS',
            members: { create: { user_id: meId, role: 'owner' } },
          },
          include: projectInclude,
        }),
    );
    return toView(project, meId);
  }

  async update(
    id: string,
    meId: string,
    dto: UpdateProjectDto,
  ): Promise<ProjectView> {
    await this.assertMine(id, meId);
    const project = await this.prisma.project.update({
      where: { id },
      data: {
        title: dto.title,
        description: dto.description,
        tags: dto.category && [dto.category],
        technologies: dto.technologies,
        open_places: dto.openPlaces,
        status:
          dto.done === undefined
            ? undefined
            : dto.done
              ? 'COMPLETED'
              : 'ACTIVE',
      },
      include: projectInclude,
    });
    return toView(project, meId);
  }

  async remove(id: string, meId: string): Promise<void> {
    await this.assertMine(id, meId);
    await this.prisma.project.delete({ where: { id } });
  }

  async apply(id: string, meId: string, dto: ApplyDto): Promise<ProjectView> {
    const project = await this.prisma.project.findFirst({
      where: { id, visibility: 'CAMPUS' },
      include: { members: { where: { user_id: meId } } },
    });
    if (!project) throw new NotFoundException('Projet introuvable.');
    if (project.members.length > 0) {
      throw new ConflictException("Vous faites déjà partie de l'équipe.");
    }
    if (project.status !== 'ACTIVE' || project.open_places === 0) {
      throw new ConflictException('Ce projet ne cherche plus personne.');
    }
    try {
      await withinDailyQuota(
        this.prisma,
        meId,
        'applications',
        (tx, since) =>
          tx.projectApplication.count({
            where: { applicant_id: meId, created_at: { gt: since } },
          }),
        (tx) =>
          tx.projectApplication.create({
            data: { project_id: id, applicant_id: meId, message: dto.message },
          }),
      );
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Vous avez déjà postulé à ce projet.');
      }
      throw error;
    }
    return this.get(id, meId);
  }

  async withdraw(applicationId: string, meId: string): Promise<void> {
    const application = await this.prisma.projectApplication.findUnique({
      where: { id: applicationId },
    });
    if (!application) throw new NotFoundException('Candidature introuvable.');
    if (application.applicant_id !== meId) {
      throw new ForbiddenException("Cette candidature n'est pas la vôtre.");
    }
    const { count } = await this.prisma.projectApplication.deleteMany({
      where: { id: applicationId, status: 'PENDING' },
    });
    if (count === 0) {
      throw new ConflictException("L'auteur du projet a déjà répondu.");
    }
  }

  async decide(
    applicationId: string,
    meId: string,
    status: 'ACCEPTED' | 'REJECTED',
  ): Promise<ProjectView> {
    const application = await this.prisma.projectApplication.findUnique({
      where: { id: applicationId },
      include: { project: { select: { user_id: true } } },
    });
    if (!application) throw new NotFoundException('Candidature introuvable.');
    if (application.project.user_id !== meId) {
      throw new ForbiddenException(
        "Seul l'auteur du projet répond aux candidatures.",
      );
    }
    await this.prisma.$transaction(async (tx) => {
      // La condition sur le statut empêche deux réponses simultanées.
      const { count } = await tx.projectApplication.updateMany({
        where: { id: applicationId, status: 'PENDING' },
        data: { status },
      });
      if (count === 0) {
        throw new ConflictException('Vous avez déjà répondu.');
      }
      if (status === 'REJECTED') return;
      const place = await tx.project.updateMany({
        where: { id: application.project_id, open_places: { gt: 0 } },
        data: { open_places: { decrement: 1 } },
      });
      if (place.count === 0) {
        throw new ConflictException("Il n'y a plus de place dans l'équipe.");
      }
      await tx.projectMember.create({
        data: {
          project_id: application.project_id,
          user_id: application.applicant_id,
        },
      });
    });
    return this.get(application.project_id, meId);
  }

  private async assertMine(id: string, meId: string): Promise<void> {
    const project = await this.prisma.project.findUnique({
      where: { id },
      select: { user_id: true },
    });
    if (!project) throw new NotFoundException('Projet introuvable.');
    if (project.user_id !== meId) {
      throw new ForbiddenException("Ce projet n'est pas le vôtre.");
    }
  }
}
