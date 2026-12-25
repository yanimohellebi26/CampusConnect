import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import { compare, hash } from 'bcryptjs';
import { jwtSecret, SESSION_DAYS } from '../config';
import { PrismaService } from '../prisma.service';
import type {
  LoginDto,
  RegisterDto,
  ResetDto,
  UpdateProfileDto,
} from './auth.dto';
import { isRecoveryCode, recoveryCode, sessionMark } from './recovery';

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

/** Compte qui vient de choisir un mot de passe : son code de secours lui est montré. */
export type MeWithCode = Me & { recoveryCode: string };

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

  async register(dto: RegisterDto): Promise<MeWithCode> {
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
      return {
        ...toMe(user),
        recoveryCode: recoveryCode({ id: user.id, password_hash }),
      };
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

  /** Remplace un mot de passe oublié. Le code ne sert qu'une fois : le nouveau mot de passe en donne un autre. */
  async reset(dto: ResetDto): Promise<MeWithCode> {
    const refusal = new UnauthorizedException(
      'Adresse ou code de secours incorrect.',
    );
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      select: { id: true, password_hash: true, status: true },
    });
    if (!user?.password_hash || user.status !== 'ACTIVE') throw refusal;
    if (!isRecoveryCode(user, dto.code)) throw refusal;

    const password_hash = await hash(dto.password, BCRYPT_COST);
    // La condition sur l'ancienne empreinte empêche deux usages simultanés du même code.
    const { count } = await this.prisma.user.updateMany({
      where: { id: user.id, password_hash: user.password_hash },
      data: { password_hash, last_login_at: new Date() },
    });
    if (count === 0) throw refusal;
    const updated = await this.prisma.user.findUniqueOrThrow({
      where: { id: user.id },
      select: meSelect,
    });
    return {
      ...toMe(updated),
      recoveryCode: recoveryCode({ id: user.id, password_hash }),
    };
  }

  /** Remontre le code de secours, contre le mot de passe. */
  async revealCode(userId: string, password: string): Promise<string> {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: { id: true, password_hash: true },
    });
    if (!user.password_hash || !(await compare(password, user.password_hash))) {
      // 403 et non 401 : la session, elle, reste valable.
      throw new ForbiddenException('Mot de passe incorrect.');
    }
    return recoveryCode(user);
  }

  /** Compte de la session, ou null si le jeton est invalide, le mot de passe changé ou le compte fermé. */
  async fromToken(token: string): Promise<Me | null> {
    let payload: { sub: string; mark?: string };
    try {
      payload = await this.jwt.verifyAsync(token, {
        secret: jwtSecret(),
        algorithms: ['HS256'],
      });
    } catch {
      return null;
    }
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      select: { ...meSelect, password_hash: true },
    });
    return user?.status === 'ACTIVE' && payload.mark === sessionMark(user)
      ? toMe(user)
      : null;
  }

  async sign(userId: string): Promise<string> {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: { id: true, password_hash: true },
    });
    return this.jwt.signAsync(
      { sub: userId, mark: sessionMark(user) },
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
