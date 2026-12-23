# Campus Connect — API

API NestJS 11 et Prisma 6 sur PostgreSQL : comptes, projets et candidatures, salons de discussion, événements et inscriptions. Elle tourne en serveur local (`npm run start:dev`) ou en fonction Vercel (`frontend/api/v1.js` charge `dist/app.setup.js`).

## Routes

Toutes sous `/api/v1`. Sauf mention contraire, elles exigent une session.

| Méthode et chemin | Effet |
|---|---|
| `GET /health` | Publique. `{ accounts: true }` si la base et le secret sont en place |
| `POST /auth/register`, `/auth/login`, `/auth/logout` | Publiques. Ouvrent ou ferment la session |
| `GET`, `PATCH`, `DELETE /me` | Son compte : le lire, modifier le profil, tout supprimer |
| `GET`, `POST /projects` · `GET`, `PATCH`, `DELETE /projects/:id` | Seul l'auteur modifie ou supprime (403 sinon) |
| `POST /projects/:id/applications` | Postuler |
| `PATCH /applications/:id` | Accepter ou refuser, par l'auteur du projet |
| `DELETE /applications/:id` | Retirer sa candidature tant qu'elle est sans réponse |
| `GET /rooms` · `GET`, `POST /rooms/:id/messages` | Salons et messages |
| `GET`, `POST /events` · `DELETE /events/:id` | Événements à venir |
| `PUT`, `DELETE /events/:id/registration` | S'inscrire, se désinscrire |

## Choix

- **Session** : jeton JWT de 7 jours dans un cookie `httpOnly`, `SameSite=Lax`, `Secure` en production. Le navigateur ne peut pas le lire. Le compte est relu en base à chaque requête.
- **Mots de passe** : bcrypt, coût 12. De 10 à 72 caractères, la limite de l'algorithme.
- **Limite de requêtes** : 8 essais de connexion par compte et par adresse en 15 minutes, comptés en base parce que des fonctions serverless ne partagent pas leur mémoire. L'adresse IP n'est gardée qu'en empreinte, une heure au plus.
- **Dernière place** : l'acceptation d'une candidature et l'inscription à un événement passent par une transaction ; deux demandes simultanées ne prennent pas la même place.
- **Salons** : l'interface relit les messages à intervalle régulier. Pas de WebSocket, que les fonctions Vercel ne gardent pas ouvert.
- **Adresse e-mail** : elle n'est pas vérifiée (aucun envoi d'e-mail) et n'est jamais montrée aux autres comptes.

Le schéma Prisma compte 23 modèles. L'API en utilise onze ; les autres (ressources, offres, retours de stage, synchronisation GitHub, assistant, notifications…) datent de la conception initiale et n'ont pas de route.

## Installation

```bash
cp .env.example .env               # puis remplir JWT_SECRET
npm ci
docker compose up -d postgres      # PostgreSQL 16 sur le port 5433
npx prisma migrate deploy
npm run start:dev                  # http://localhost:3000/api/v1/health
```

## Vérifications

```bash
npm test               # tests de bout en bout (Supertest) sur la base campusconnect_test du compose
npm run lint:check
npm run format:check
npx prisma validate
```
