import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { AttemptsService } from './auth/attempts.service';
import { AuthController } from './auth/auth.controller';
import { AuthGuard } from './auth/auth.guard';
import { AuthService } from './auth/auth.service';
import { ProfileController } from './auth/profile.controller';
import { ConfiguredGuard } from './configured.guard';
import { EventsController } from './events/events.controller';
import { EventsService } from './events/events.service';
import { HealthController } from './health.controller';
import { PrismaService } from './prisma.service';
import { ApplicationsController } from './projects/applications.controller';
import { ProjectsController } from './projects/projects.controller';
import { ProjectsService } from './projects/projects.service';
import { RoomsController } from './rooms/rooms.controller';
import { RoomsService } from './rooms/rooms.service';

@Module({
  imports: [JwtModule.register({})],
  controllers: [
    HealthController,
    AuthController,
    ProfileController,
    ProjectsController,
    ApplicationsController,
    RoomsController,
    EventsController,
  ],
  providers: [
    PrismaService,
    AttemptsService,
    AuthService,
    ProjectsService,
    RoomsService,
    EventsService,
    // L'ordre compte : la configuration est vérifiée avant la session.
    { provide: APP_GUARD, useClass: ConfiguredGuard },
    { provide: APP_GUARD, useClass: AuthGuard },
  ],
})
export class AppModule {}
