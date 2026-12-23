import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import type { RequestListener } from 'node:http';
import { AppModule } from './app.module';

/** Réglages communs au serveur local, à la fonction Vercel et aux tests. */
export function configure(app: NestExpressApplication): NestExpressApplication {
  app.setGlobalPrefix('api/v1');
  // Un seul relais devant l'API (Vercel) : req.ip est l'adresse qu'il a constatée.
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  return app;
}

/** Gestionnaire HTTP sans écoute de port, pour une fonction serverless. */
export async function createHandler(): Promise<RequestListener> {
  const app = configure(
    await NestFactory.create<NestExpressApplication>(AppModule, {
      logger: ['error', 'warn'],
    }),
  );
  await app.init();
  return app.getHttpAdapter().getInstance() as RequestListener;
}
