import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import { compare, hash } from 'bcryptjs';
import { jwtSecret, SESSION_DAYS } from '../config';
import { PrismaService } from '../prisma.service';
import type { LoginDto, RegisterDto, UpdateProfileDto } from './auth.dto';

const BCRYPT_COST = 12;
/** Comparée quand l'adresse est inconnue, pour que la réponse prenne le même temps. */
const UNKNOWN_ACCOUNT_HASH = hash('compte inexistant', BCRYPT_COST);

const meSelect = {
  id: true,
  email: true,
  status: true,
  created_at: true,
  profile: {
    select: {
      first_name: true,
      last_name: true,
      bio_short: true,
      bio_long: true,
      skills: { select: { name: true }, orderBy: { created_at: 'asc' } },
    },
  },
} satisfies Prisma.UserSelect;

type MeRow = Prisma.UserGetPayload<{ select: typeof meSelect }>;

export interface Me {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  headline: string;
  bio: string;
  skills: string[];
  createdAt: string;
}

function toMe(user: MeRow): Me {
  return {
    id: user.id,
    email: user.email,
    firstName: user.profile?.first_name ?? '',
    lastName: user.profile?.last_name ?? '',
    headline: user.profile?.bio_short ?? '',
    bio: user.profile?.bio_long ?? '',
    skills: user.profile?.skills.map((skill) => skill.name) ?? [],
    createdAt: user.created_at.toISOString(),
  };
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<Me> {
    const password_hash = await hash(dto.password, BCRYPT_COST);
    try {
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          password_hash,
          // Pas d'envoi d'e-mail : l'adresse n'est pas vérifiée (email_verified reste faux).
          status: 'ACTIVE',
          last_login_at: new Date(),
          profile: {
            create: { first_name: dto.firstName, last_name: dto.lastName },
          },
        },
        select: meSelect,
      });
      return toMe(user);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Un compte existe déjà avec cette adresse.',
        );
      }
      throw error;
    }
  }

  async login(dto: LoginDto): Promise<Me> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      select: { ...meSelect, password_hash: true },
    });
    const valid = await compare(
      dto.password,
      user?.password_hash ?? (await UNKNOWN_ACCOUNT_HASH),
    );
    if (!user?.password_hash || !valid || user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Adresse ou mot de passe incorrect.');
    }
    await this.prisma.user.update({
      where: { id: user.id },
      data: { last_login_at: new Date() },
    });
    return toMe(user);
  }

  /** Compte de la session, ou null si le jeton est invalide ou le compte fermé. */
  async fromToken(token: string): Promise<Me | null> {
    let id: string;
    try {
      const payload = await this.jwt.verifyAsync<{ sub: string }>(token, {
        secret: jwtSecret(),
        algorithms: ['HS256'],
      });
      id = payload.sub;
    } catch {
      return null;
    }
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: meSelect,
    });
    return user?.status === 'ACTIVE' ? toMe(user) : null;
  }

  sign(userId: string): Promise<string> {
    return this.jwt.signAsync(
      { sub: userId },
      { secret: jwtSecret(), expiresIn: `${SESSION_DAYS}d` },
    );
  }

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<Me> {
    const skills = dto.skills && [...new Set(dto.skills)];
    const fields = {
      first_name: dto.firstName,
      last_name: dto.lastName,
      bio_short: dto.headline,
      bio_long: dto.bio,
    };
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        profile: {
          update: {
            ...fields,
            skills: skills && {
              deleteMany: {},
              create: skills.map((name) => ({ name, category: 'tools' })),
            },
          },
        },
      },
      select: meSelect,
    });
    return toMe(user);
  }

  /** Supprime le compte et tout ce qui en dépend. */
  async deleteAccount(userId: string): Promise<void> {
    await this.prisma.$transaction([
      this.prisma.project.deleteMany({ where: { user_id: userId } }),
      this.prisma.user.delete({ where: { id: userId } }),
    ]);
  }
}
