# Campus Connect

[![CI](https://github.com/yanimohellebi26/CampusConnect/actions/workflows/ci.yml/badge.svg)](https://github.com/yanimohellebi26/CampusConnect/actions/workflows/ci.yml)

**Démo en ligne : [campusconnect-tawny-six.vercel.app](https://campusconnect-tawny-six.vercel.app)**, bouton « Explorer en visiteur » (l'interface seule, sans serveur).

> Plateforme collaborative pour les étudiants en informatique : profils, projets d'équipe, générateur de portfolio, ressources de cours, retours de stages, opportunités et événements du campus.

Campus Connect veut réunir dans un seul espace ce que les étudiants trouvent aujourd'hui éparpillé : la vitrine de leurs projets, la recherche de coéquipiers, les annales partagées, les offres de stage et l'agenda du campus. Le dépôt contient **un prototype d'interface complet** (React + TypeScript, 18 pages) qui tourne sans serveur grâce à une API simulée, et **les fondations du backend** (NestJS, schéma de données Prisma de 17 tables, environnement Docker).

![Tableau de bord en mode visiteur](docs/images/dashboard.webp)

| Accueil | Projets | Générateur de portfolio |
|---|---|---|
| ![Page d'accueil avec le bouton « Explorer en visiteur »](docs/images/landing.webp) | ![Liste des projets avec filtres par technologie, catégorie et statut](docs/images/projects.webp) | ![Générateur de portfolio : choix du thème et saisie des projets](docs/images/portfolio-generator.webp) |

*Captures de l'application (22/12/2026), en mode visiteur. Les noms, projets et chiffres affichés sont des données de démonstration.*

## Où en est le projet

| Partie | État réel |
|---|---|
| Interface (`frontend/`) | 18 pages React navigables : landing, connexion, tableau de bord, profil, projets, discussions, ressources, retours de stages, opportunités, événements, générateur de portfolio, et une vitrine publique faite de 5 thèmes et d'une page de sélection. Les contenus sont des données de démonstration écrites dans le code. Les actions non réalisées (s'inscrire, postuler, créer un événement…) sont désactivées avec la mention « prototype ». |
| Authentification | Couche API (`src/api/auth.api.ts`) avec bascule vers une implémentation simulée (`auth.mock.ts`) quand `VITE_USE_MOCK_API=true`. Session persistée avec Zustand, routes protégées par React Router. |
| API (`backend/`) | Application NestJS 11 initialisée (une route `GET /`), testée. Les modules métier (auth, profils, projets, chat, IA) sont conçus dans [`docs/wiki/architecture.md`](docs/wiki/architecture.md) mais pas encore écrits. |
| Données | Schéma Prisma de 17 modèles (utilisateurs, profils, projets, synchronisation GitHub, ressources, opportunités, candidatures, retours de stage, sessions de chat, générations IA, notifications) et migration initiale, appliquée avec succès sur PostgreSQL 16. |
| IA | L'assistant de l'interface répond par mots-clés, sans modèle de langage. LangChain et le client OpenAI sont déclarés dans le backend mais pas encore utilisés. |
| Infrastructure | `docker-compose.yml` de développement : PostgreSQL 16, Redis 7, Meilisearch, MinIO (stockage S3), pgAdmin. |

## Architecture

```mermaid
flowchart LR
    U([Navigateur])

    subgraph FE["frontend/ — React 18 + Vite"]
        SPA["Pages et layouts<br/>React Router 7"]
        STORE["Store d'authentification<br/>Zustand, persisté"]
        API["auth.api.ts"]
        MOCK["auth.mock.ts<br/>données simulées"]
    end

    subgraph BE["backend/ — NestJS 11"]
        NEST["AppModule<br/>GET /"]
        PRISMA["Prisma Client"]
    end

    subgraph DC["docker-compose de développement"]
        PG[("PostgreSQL 16<br/>17 tables")]
        REDIS[("Redis 7")]
        MEILI[("Meilisearch")]
        MINIO[("MinIO / S3")]
    end

    U --> SPA --> STORE --> API
    API -- "VITE_USE_MOCK_API=true" --> MOCK
    API -. "mode réel : Axios, /api/v1, à venir" .-> NEST
    NEST --> PRISMA --> PG
    NEST -. "prévu : cache, files BullMQ" .-> REDIS
    NEST -. "prévu : recherche" .-> MEILI
    NEST -. "prévu : fichiers" .-> MINIO
```

Les flèches pleines existent dans le code ; les pointillés décrivent l'architecture cible.

```
CampusConnect/
├── frontend/              # SPA React + Vite (TypeScript)
│   └── src/
│       ├── pages/         # 18 pages (dashboard, projets, portfolio…)
│       ├── components/ui/ # 46 composants Radix UI / shadcn
│       ├── data/          # données de démonstration partagées
│       ├── api/           # couche API + implémentation simulée
│       ├── stores/        # état global (Zustand)
│       └── router/        # routes publiques et protégées
├── backend/               # API NestJS
│   ├── src/               # module racine
│   ├── prisma/            # schéma et migrations
│   ├── test/              # tests end-to-end
│   └── docker-compose.yml # services de développement
└── docs/                  # wiki produit et spécification
```

### Pile technique

- **Frontend** : React 18, TypeScript, Vite 6, React Router 7, Zustand, TanStack Query, Axios, Radix UI / shadcn, Tailwind CSS, Recharts.
- **Backend** : NestJS 11, Prisma 6, PostgreSQL 16 ; dépendances prêtes pour la suite : Socket.IO, BullMQ, Passport (JWT, GitHub), Octokit, LangChain.
- **Qualité** : Vitest, Testing Library, Jest, Supertest, ESLint, Prettier, GitHub Actions, gitleaks.

## Installation

Prérequis : Node.js 22 et npm 10 ; Docker pour la base de données (facultatif pour l'interface).

### Interface en mode simulé (sans backend)

```bash
cd frontend
cp .env.local.example .env.local   # VITE_USE_MOCK_API=true par défaut
npm ci
npm run dev                         # http://localhost:5173
```

### API et base de données

```bash
cd backend
cp .env.example .env               # DATABASE_URL pointe vers le PostgreSQL du compose
npm ci
docker compose up -d postgres      # PostgreSQL 16 sur le port 5433
npx prisma migrate deploy          # crée les 17 tables
npm run start:dev                  # http://localhost:3000
docker compose down                # pour tout arrêter
```

Le fichier compose démarre aussi Redis, Meilisearch, MinIO et pgAdmin avec `docker compose up -d`.

## Utilisation

1. Ouvrir http://localhost:5173 : page d'accueil publique.
2. **Explorer en visiteur** (page d'accueil ou de connexion) : ouvre le compte de démonstration d'une étudiante (« Sophie Martin ») sans aucun appel au serveur. Un bandeau le signale ; « Quitter » ramène à l'accueil. C'est le parcours de la démo en ligne, qui n'a pas de backend.
3. **Connexion** : en mode simulé, n'importe quelle adresse e-mail et un mot de passe d'au moins 4 caractères ouvrent la même session de démonstration. Rien n'est envoyé à un serveur.
4. Le menu latéral donne accès au tableau de bord, au profil, aux projets (recherche, filtres par technologie, catégorie et statut, page de détail), aux discussions (un message envoyé reste dans la page), aux ressources (recherche et filtres), aux retours de stages, aux opportunités et aux événements (filtre par catégorie). L'assistant (bulle en bas à droite) est disponible sur toutes les pages.
5. **Générateur de portfolio** (`/portfolio/generator`) : saisie du profil et des projets, choix parmi 5 thèmes, prévisualisation des données saisies, export en JSON. Rien n'est enregistré : la saisie est perdue au rechargement. Les vitrines publiques montrent un profil fictif, sous `/portfolio/<pseudo>` (page de sélection) et `/portfolio/<pseudo>/{minimal,dark,colorful,professional,glass}`.

Le mode réel (`VITE_USE_MOCK_API=false`) appelle `http://localhost:3000/api/v1/auth/*` : ces routes font partie des modules backend encore à écrire.

## Tests

```bash
cd backend
npm ci
npm test               # tests unitaires (Jest)
npm run test:e2e       # test end-to-end de l'API (Jest + Supertest)
npm run lint:check     # ESLint, aucun avertissement toléré
npm run format:check   # Prettier

cd ../frontend
npm ci
npm run typecheck      # TypeScript, mode strict
npm test               # session et mode visiteur, routes des projets, filtres,
                       # discussions, thèmes du générateur (Vitest, Testing Library)
```

La CI GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) rejoue à chaque push : formatage, lint, validation du schéma Prisma, compilation et tests du backend ; types, tests et build de production du frontend ; recherche de secrets dans tout l'historique avec gitleaks.

## Résultats

Vérifié le 22/12/2026 :

- Backend : 1 test unitaire et 1 test end-to-end passent ; ESLint sans avertissement ; `prisma validate` passe. La migration initiale a été appliquée sur PostgreSQL 16 (17 tables) en décembre 2026.
- Frontend : 30 tests Vitest passent, `tsc --noEmit` et le build passent. Un parcours visiteur piloté dans Chrome headless (accueil, projets, discussions, ressources, aperçu des 5 thèmes) aboutit sans erreur dans la console.
- Les tests du backend portent sur le squelette NestJS, pas encore sur des modules métier.

## Feuille de route

Prochaines étapes, d'après [`docs/wiki/architecture.md`](docs/wiki/architecture.md) :

1. Module d'authentification (JWT, OAuth GitHub, SSO universitaire) pour sortir l'interface du mode simulé.
2. Modules profils, projets et ressources branchés sur le schéma Prisma.
3. Messagerie temps réel (Socket.IO) pour les discussions.
4. Modules IA : import de dépôts GitHub, rédaction assistée des descriptions, assistant avec recherche documentaire (LangChain).

## Documentation

- [Wiki produit](docs/wiki/index.md) : [contexte](docs/wiki/contexte-produit.md), [fonctionnalités](docs/wiki/functionalites.md), [architecture et pile technique](docs/wiki/architecture.md)
- [Spécification détaillée](docs/full-spec.md)
- [Notes du backend](backend/README.md)

## Contribution

1. Mettre à jour le wiki thématique correspondant lors de toute évolution majeure.
2. Documenter les décisions et points ouverts directement dans les fichiers concernés.
3. Respecter la confidentialité des données et les exigences RGPD sur l'ensemble des modules.

## Licence

[MIT](LICENSE).
