# Campus Connect — backend

Squelette NestJS 11 et schéma de données Prisma. L'application ne sert aujourd'hui qu'une route, `GET /` : les modules métier (authentification, profils, projets, discussions, IA) sont décrits dans l'[architecture cible](../docs/wiki/architecture.md) mais pas écrits.

## Ce qui existe

- `src/` : module racine, contrôleur et service de la route `GET /`, avec un test unitaire.
- `prisma/schema.prisma` : 17 modèles, et la migration initiale.
- `test/` : un test end-to-end de la route `GET /`.
- `docker-compose.yml` : services de développement.

LangChain, Octokit, Socket.IO, BullMQ et Passport sont déclarés dans `package.json` pour la suite ; aucun code ne les utilise encore.

## Installation

```bash
cp .env.example .env
npm ci
docker compose up -d postgres
npx prisma migrate deploy
npm run start:dev                  # http://localhost:3000
```

| Service de développement | Port |
|---|---|
| PostgreSQL 16 | 5433 |
| Redis 7 | 6379 |
| Meilisearch | 7700 |
| MinIO (API, console) | 9000, 9001 |
| pgAdmin | 5051 |

## Vérifications

```bash
npm test
npm run test:e2e
npm run lint:check
npm run format:check
npx prisma validate
```
