import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configure } from '../src/app.setup';
import { PrismaService } from '../src/prisma.service';

const PASSWORD = 'un mot de passe correct';
const API = '/api/v1';

const project = {
  title: 'Carte des salles libres',
  description: 'Afficher en direct les salles libres du bâtiment B.',
  category: 'Web',
  technologies: ['React', 'PostgreSQL'],
  openPlaces: 1,
};

const inHours = (hours: number) =>
  new Date(Date.now() + hours * 3600_000).toISOString();

const event = {
  title: 'Atelier Git',
  description: 'Comprendre les branches, puis réparer un historique.',
  category: 'Atelier',
  location: 'B203',
  startsAt: inHours(24),
  endsAt: inHours(26),
  capacity: 1,
};

describe('API Campus Connect, sur un vrai PostgreSQL', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const url = process.env.DATABASE_URL ?? '';
    // Les tests vident les tables : jamais sur une autre base que celle-ci.
    if (!new URL(url).pathname.endsWith('_test')) {
      throw new Error('DATABASE_URL doit désigner une base « …_test ».');
    }
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = configure(module.createNestApplication<NestExpressApplication>());
    await app.init();
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    await prisma.$executeRaw`TRUNCATE "User", "Project", "AuthAttempt" CASCADE`;
  });

  afterAll(async () => {
    await app.close();
  });

  const credentials = (name: string) => ({
    email: `${name.toLowerCase()}@campus.example`,
    password: PASSWORD,
  });

  /** Ouvre un compte et rend un client qui garde son cookie de session. */
  async function account(firstName: string) {
    const agent = request.agent(app.getHttpServer());
    await agent
      .post(`${API}/auth/register`)
      .send({ ...credentials(firstName), firstName, lastName: 'Test' })
      .expect(201);
    return agent;
  }

  type Agent = Awaited<ReturnType<typeof account>>;

  async function publish(agent: Agent, overrides = {}): Promise<string> {
    const response = await agent
      .post(`${API}/projects`)
      .send({ ...project, ...overrides })
      .expect(201);
    return (response.body as { id: string }).id;
  }

  async function apply(agent: Agent, projectId: string): Promise<string> {
    const response = await agent
      .post(`${API}/projects/${projectId}/applications`)
      .send({ message: 'Je connais bien React et je suis libre le jeudi.' })
      .expect(201);
    return (response.body as { myApplication: { id: string } }).myApplication
      .id;
  }

  describe('comptes', () => {
    it('pose un cookie httpOnly et ne renvoie ni jeton ni empreinte', async () => {
      const response = await request(app.getHttpServer())
        .post(`${API}/auth/register`)
        .send({ ...credentials('Ines'), firstName: 'Inès', lastName: 'Benali' })
        .expect(201);
      const [cookie] = response.get('Set-Cookie') ?? [];
      expect(cookie).toMatch(/^cc_session=.+HttpOnly; SameSite=Lax/);
      expect(Object.keys(response.body as object)).not.toEqual(
        expect.arrayContaining(['password_hash']),
      );
      expect(JSON.stringify(response.body)).not.toContain('token');

      const user = await prisma.user.findUniqueOrThrow({
        where: { email: 'ines@campus.example' },
      });
      expect(user.password_hash).toMatch(/^\$2[aby]\$12\$/);
    });

    it('garde la session, puis la ferme', async () => {
      const ines = await account('Ines');
      await ines.get(`${API}/me`).expect(200);
      await ines.post(`${API}/auth/logout`).expect(204);
      await ines.get(`${API}/me`).expect(401);
      await ines
        .post(`${API}/auth/login`)
        .send(credentials('Ines'))
        .expect(200);
      await ines.get(`${API}/me`).expect(200);
    });

    it('refuse un jeton signé avec une autre clé', async () => {
      const part = (value: object) =>
        Buffer.from(JSON.stringify(value)).toString('base64url');
      const forged = `${part({ alg: 'none', typ: 'JWT' })}.${part({ sub: 'admin' })}.`;
      await request(app.getHttpServer())
        .get(`${API}/me`)
        .set('Cookie', `cc_session=${forged}`)
        .expect(401);
    });

    it('refuse une adresse déjà prise et un mot de passe trop court', async () => {
      const ines = await account('Ines');
      await ines
        .post(`${API}/auth/register`)
        .send({ ...credentials('Ines'), firstName: 'I', lastName: 'B' })
        .expect(409);
      await ines
        .post(`${API}/auth/register`)
        .send({
          email: 'x@campus.example',
          password: 'court',
          firstName: 'X',
          lastName: 'Y',
        })
        .expect(400);
    });

    it('limite les essais de mot de passe, même avec le bon à la fin', async () => {
      await account('Ines');
      const login = (password: string) =>
        request(app.getHttpServer())
          .post(`${API}/auth/login`)
          .send({ email: 'ines@campus.example', password });
      for (let i = 0; i < 8; i++) await login('mauvais').expect(401);
      await login('mauvais').expect(429);
      await login(PASSWORD).expect(429);
    });

    it('remplace un mot de passe oublié avec le code de secours, une seule fois', async () => {
      const ancienne = await account('Ines');
      const shown = await ancienne
        .post(`${API}/me/recovery-code`)
        .send({ password: PASSWORD })
        .expect(200);
      const { recoveryCode } = shown.body as { recoveryCode: string };
      expect(recoveryCode).toMatch(/^([0-9A-Z]{5}-){3}[0-9A-Z]{5}$/);

      const email = 'ines@campus.example';
      const nouveau = `${PASSWORD}, le second`;
      const reset = (code: string) =>
        request(app.getHttpServer())
          .post(`${API}/auth/reset`)
          .send({ email, code, password: nouveau });
      await reset('00000-00000-00000-00000').expect(401);
      // Recopié à la main : en minuscules et avec des espaces.
      const done = await reset(
        recoveryCode.toLowerCase().replaceAll('-', ' '),
      ).expect(200);
      expect(done.body).toMatchObject({ email });
      expect(done.body).not.toMatchObject({ recoveryCode });

      await reset(recoveryCode).expect(401);
      // La session ouverte avec l'ancien mot de passe est fermée.
      await ancienne.get(`${API}/me`).expect(401);
      const login = (password: string) =>
        request(app.getHttpServer())
          .post(`${API}/auth/login`)
          .send({ email, password });
      await login(PASSWORD).expect(401);
      await login(nouveau).expect(200);
    });

    it("donne le code à l'inscription, puis seulement contre le mot de passe", async () => {
      const agent = request.agent(app.getHttpServer());
      const created = await agent
        .post(`${API}/auth/register`)
        .send({ ...credentials('Ines'), firstName: 'I', lastName: 'B' })
        .expect(201);
      const reveal = (password: string) =>
        agent.post(`${API}/me/recovery-code`).send({ password });
      await reveal('mauvais').expect(403);
      const shown = await reveal(PASSWORD).expect(200);
      expect(created.body).toMatchObject(shown.body as object);
      const me = await agent.get(`${API}/me`).expect(200);
      expect(Object.keys(me.body as object)).not.toContain('recoveryCode');
    });

    it('limite les essais de code de secours', async () => {
      await account('Ines');
      const reset = () =>
        request(app.getHttpServer()).post(`${API}/auth/reset`).send({
          email: 'ines@campus.example',
          code: 'AAAAA',
          password: PASSWORD,
        });
      for (let i = 0; i < 8; i++) await reset().expect(401);
      await reset().expect(429);
    });

    it('modifie le profil puis supprime le compte', async () => {
      const ines = await account('Ines');
      const updated = await ines
        .patch(`${API}/me`)
        .send({ headline: 'M1 informatique', skills: ['Rust', 'SQL', 'Rust'] })
        .expect(200);
      expect(updated.body).toMatchObject({
        firstName: 'Ines',
        headline: 'M1 informatique',
        skills: ['Rust', 'SQL'],
      });
      await publish(ines);
      await ines.delete(`${API}/me`).expect(204);
      await ines.get(`${API}/me`).expect(401);
      expect(await prisma.project.count()).toBe(0);
    });

    it.each(['/me', '/projects', '/rooms', '/events'])(
      'exige une session pour %s',
      async (path) => {
        await request(app.getHttpServer()).get(`${API}${path}`).expect(401);
      },
    );
  });

  describe('projets et candidatures', () => {
    it("un compte publie, un autre postule, l'auteur accepte", async () => {
      const auteur = await account('Auteur');
      const candidat = await account('Candidat');
      const id = await publish(auteur);
      const applicationId = await apply(candidat, id);

      const seen = await auteur.get(`${API}/projects/${id}`).expect(200);
      expect(seen.body).toMatchObject({
        isMine: true,
        applications: [{ id: applicationId, status: 'PENDING', applicant: {} }],
      });

      await auteur
        .patch(`${API}/applications/${applicationId}`)
        .send({ status: 'ACCEPTED' })
        .expect(200);
      const after = await candidat.get(`${API}/projects/${id}`).expect(200);
      expect(after.body).toMatchObject({
        openPlaces: 0,
        myApplication: { status: 'ACCEPTED' },
        applications: [],
        members: [{ name: 'Auteur Test' }, { name: 'Candidat Test' }],
      });
      // Une réponse est définitive.
      await auteur
        .patch(`${API}/applications/${applicationId}`)
        .send({ status: 'REJECTED' })
        .expect(409);
    });

    it('un tiers ne modifie ni le projet ni la candidature', async () => {
      const auteur = await account('Auteur');
      const candidat = await account('Candidat');
      const tiers = await account('Tiers');
      const id = await publish(auteur);
      const applicationId = await apply(candidat, id);

      await tiers
        .patch(`${API}/projects/${id}`)
        .send({ title: 'Détourné' })
        .expect(403);
      await tiers.delete(`${API}/projects/${id}`).expect(403);
      await tiers.delete(`${API}/applications/${applicationId}`).expect(403);
      for (const agent of [tiers, candidat]) {
        await agent
          .patch(`${API}/applications/${applicationId}`)
          .send({ status: 'ACCEPTED' })
          .expect(403);
      }
      const seen = await tiers.get(`${API}/projects/${id}`).expect(200);
      expect(seen.body).toMatchObject({
        title: project.title,
        applications: [],
        myApplication: null,
      });
    });

    it('refuse de postuler deux fois, chez soi, ou sans place', async () => {
      const auteur = await account('Auteur');
      const candidat = await account('Candidat');
      const id = await publish(auteur);
      const message = { message: 'Je voudrais rejoindre le projet.' };
      await apply(candidat, id);
      await candidat
        .post(`${API}/projects/${id}/applications`)
        .send(message)
        .expect(409);
      await auteur
        .post(`${API}/projects/${id}/applications`)
        .send(message)
        .expect(409);
      const complet = await publish(auteur, { openPlaces: 0 });
      await candidat
        .post(`${API}/projects/${complet}/applications`)
        .send(message)
        .expect(409);
    });

    it("n'accepte qu'une personne pour la dernière place, même simultanément", async () => {
      const auteur = await account('Auteur');
      const id = await publish(auteur);
      const applications = [
        await apply(await account('Un'), id),
        await apply(await account('Deux'), id),
      ];
      const responses = await Promise.all(
        applications.map((applicationId) =>
          auteur
            .patch(`${API}/applications/${applicationId}`)
            .send({ status: 'ACCEPTED' }),
        ),
      );
      expect(responses.map((r) => r.status).sort()).toEqual([200, 409]);
      const after = await auteur.get(`${API}/projects/${id}`).expect(200);
      expect((after.body as { members: unknown[] }).members).toHaveLength(2);
      expect(after.body).toMatchObject({ openPlaces: 0 });
    });

    it('retire une candidature sans réponse', async () => {
      const auteur = await account('Auteur');
      const candidat = await account('Candidat');
      const id = await publish(auteur);
      const applicationId = await apply(candidat, id);
      await candidat.delete(`${API}/applications/${applicationId}`).expect(204);
      const seen = await candidat.get(`${API}/projects/${id}`).expect(200);
      expect(seen.body).toMatchObject({ myApplication: null });
    });

    it('modifie, termine et supprime son projet', async () => {
      const auteur = await account('Auteur');
      const id = await publish(auteur);
      const updated = await auteur
        .patch(`${API}/projects/${id}`)
        .send({ title: 'Nouveau titre', done: true })
        .expect(200);
      expect(updated.body).toMatchObject({
        title: 'Nouveau titre',
        category: 'Web',
        done: true,
      });
      await auteur
        .patch(`${API}/projects/${id}`)
        .send({ user_id: 'autre' })
        .expect(400);
      await auteur.delete(`${API}/projects/${id}`).expect(204);
      await auteur.get(`${API}/projects/${id}`).expect(404);
    });
  });

  describe('limites et pages', () => {
    const idOf = async (email: string) =>
      (await prisma.user.findUniqueOrThrow({ where: { email } })).id;

    it('limite les projets par jour, même créés en même temps', async () => {
      const auteur = await account('Auteur');
      const responses = await Promise.all(
        Array.from({ length: 7 }, () =>
          auteur.post(`${API}/projects`).send(project),
        ),
      );
      expect(responses.map((r) => r.status).sort()).toEqual([
        201, 201, 201, 201, 201, 429, 429,
      ]);
      // La limite est par compte, et ne compte que les dernières 24 heures.
      await publish(await account('Autre'));
      await prisma.project.updateMany({
        data: { created_at: new Date(Date.now() - 25 * 3600_000) },
      });
      await publish(auteur);
    });

    it('limite les événements et les candidatures par jour', async () => {
      const ines = await account('Ines');
      for (let i = 0; i < 5; i++) {
        await ines.post(`${API}/events`).send(event).expect(201);
      }
      await ines.post(`${API}/events`).send(event).expect(429);

      await account('Auteur');
      const user_id = await idOf('auteur@campus.example');
      await prisma.project.createMany({
        data: Array.from({ length: 21 }, (_, i) => ({
          id: `p${i}`,
          user_id,
          title: `Projet ${i}`,
          description: 'Cherche du monde.',
          status: 'ACTIVE' as const,
          visibility: 'CAMPUS' as const,
          open_places: 1,
        })),
      });
      for (let i = 0; i < 20; i++) await apply(ines, `p${i}`);
      await ines
        .post(`${API}/projects/p20/applications`)
        .send({ message: 'Une candidature de trop.' })
        .expect(429);
    });

    it('rend tous les projets et événements, page après page', async () => {
      const ines = await account('Ines');
      const user_id = await idOf('ines@campus.example');
      await prisma.project.createMany({
        data: Array.from({ length: 120 }, (_, i) => ({
          user_id,
          title: `Projet ${i}`,
          description: 'Même date pour tous : l’identifiant départage.',
          visibility: 'CAMPUS' as const,
          created_at: new Date('2026-01-01'),
        })),
      });
      await prisma.event.createMany({
        data: Array.from({ length: 120 }, (_, i) => ({
          organizer_id: user_id,
          title: `Événement ${i}`,
          description: 'Tous à la même heure.',
          category: 'Atelier',
          location: 'B203',
          starts_at: new Date(event.startsAt),
          ends_at: new Date(event.endsAt),
          capacity: 10,
        })),
      });
      for (const path of ['projects', 'events']) {
        const first = await ines.get(`${API}/${path}`).expect(200);
        const ids = (first.body as Array<{ id: string }>).map(({ id }) => id);
        expect(ids).toHaveLength(100);
        const next = await ines
          .get(`${API}/${path}?after=${ids[99]}`)
          .expect(200);
        ids.push(...(next.body as Array<{ id: string }>).map(({ id }) => id));
        expect(new Set(ids).size).toBe(120);
      }
    });
  });

  describe('salons', () => {
    it("rend à l'un le message de l'autre", async () => {
      const ines = await account('Ines');
      const malo = await account('Malo');
      const rooms = await ines.get(`${API}/rooms`).expect(200);
      expect((rooms.body as unknown[]).length).toBe(6);
      await ines
        .post(`${API}/rooms/web/messages`)
        .send({ content: '  Qui a compris les effets React ?  ' })
        .expect(201);
      const messages = await malo.get(`${API}/rooms/web/messages`).expect(200);
      expect(messages.body).toMatchObject([
        {
          content: 'Qui a compris les effets React ?',
          author: { name: 'Ines Test' },
        },
      ]);
      expect(JSON.stringify(messages.body)).not.toContain('campus.example');
    });

    it('refuse un message vide, un salon inconnu et une rafale', async () => {
      const ines = await account('Ines');
      const send = (room: string, content: string) =>
        ines.post(`${API}/rooms/${room}/messages`).send({ content });
      await send('web', '   ').expect(400);
      await send('inconnu', 'Bonjour').expect(404);
      for (let i = 0; i < 15; i++) await send('web', `n° ${i}`).expect(201);
      await send('web', 'un de trop').expect(429);
    });
  });

  describe('événements', () => {
    it("inscrit jusqu'à la dernière place, même simultanément", async () => {
      const orga = await account('Orga');
      const created = await orga.post(`${API}/events`).send(event).expect(201);
      const url = `${API}/events/${(created.body as { id: string }).id}`;
      const [un, deux] = [await account('Un'), await account('Deux')];
      const responses = await Promise.all(
        [un, deux].map((agent) => agent.put(`${url}/registration`)),
      );
      expect(responses.map((r) => r.status).sort()).toEqual([200, 409]);

      const winner = responses[0].status === 200 ? un : deux;
      const other = winner === un ? deux : un;
      // S'inscrire deux fois ne prend pas une deuxième place.
      await winner.put(`${url}/registration`).expect(200);
      await winner.delete(`${url}/registration`).expect(200);
      const late = await other.put(`${url}/registration`).expect(200);
      expect(late.body).toMatchObject({ registered: 1, isRegistered: true });

      await other.delete(url).expect(403);
      await orga.delete(url).expect(204);
    });

    it('refuse une date passée ou une fin avant le début', async () => {
      const orga = await account('Orga');
      await orga
        .post(`${API}/events`)
        .send({ ...event, startsAt: inHours(-1) })
        .expect(400);
      await orga
        .post(`${API}/events`)
        .send({ ...event, endsAt: inHours(23) })
        .expect(400);
    });
  });

  describe('configuration', () => {
    const secret = process.env.JWT_SECRET;
    afterEach(() => {
      process.env.JWT_SECRET = secret;
    });

    it('annonce les comptes ouverts quand la base répond', async () => {
      const response = await request(app.getHttpServer())
        .get(`${API}/health`)
        .expect(200);
      expect(response.body).toEqual({ accounts: true });
    });

    it('ferme les comptes sans secret JWT valable', async () => {
      process.env.JWT_SECRET = 'trop court';
      const health = await request(app.getHttpServer())
        .get(`${API}/health`)
        .expect(200);
      expect(health.body).toEqual({
        accounts: false,
        reason: 'not-configured',
      });
      await request(app.getHttpServer())
        .post(`${API}/auth/login`)
        .send(credentials('Ines'))
        .expect(503);
    });
  });
});
