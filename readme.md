# Campus Connect

> **In English.** A web app for university students: find a team for a project, see what is on this week, look for an internship, reread course notes.<br>
> **Try it:** [campusconnect-tawny-six.vercel.app](https://campusconnect-tawny-six.vercel.app), button "Explorer en visiteur". No sign-up; the interface is in French.<br>
> **How it is built:** React 18 and TypeScript, a NestJS 11 API with Prisma on PostgreSQL. One data interface serves both visitors (browser storage) and accounts (API).<br>
> **Search:** Gemini calls search tools, then the server drops any item those tools did not return. Without the model, a keyword search takes over and the page says so.<br>
> **Measured:** on 15 held-out requests, the first result was right 10/12 and 12/12 times in two runs, against 10/12 for keyword search, and off-topic requests were refused 3/3 against 2/3.<br>
> **Limits:** a small test set, invented people and companies, no e-mail verification, no real-time messages.

[![CI](https://github.com/yanimohellebi26/CampusConnect/actions/workflows/ci.yml/badge.svg)](https://github.com/yanimohellebi26/CampusConnect/actions/workflows/ci.yml)

**Démo en ligne : [campusconnect-tawny-six.vercel.app](https://campusconnect-tawny-six.vercel.app)**, bouton « Explorer en visiteur », sans inscription.

Un site pour les étudiants d'un campus : trouver une équipe pour un projet, voir ce qui se passe cette semaine, chercher un stage ou une alternance, relire une fiche de cours.

![Accueil : une photo d'amphi, les affiches des prochains événements, puis les projets et les stages](docs/images/accueil.webp)

| Projets | Agenda |
|---|---|
| ![Liste des projets avec les filtres par domaine, techno et places](docs/images/projets.webp) | ![Agenda : filtres, calendrier et événements à venir](docs/images/agenda.webp) |
| **Stages et alternances** | **Salons** |
| ![Offres de stage avec les filtres par contrat et par ville](docs/images/stages.webp) | ![Un salon de discussion, avec un projet cité dans un message](docs/images/salons.webp) |

Sur téléphone :

| Fiche d'un projet | Agenda | Portfolio |
|---|---|---|
| ![Fiche du robot : photo, places restantes et bouton Postuler](docs/images/projet-mobile.webp) | ![Agenda sur téléphone](docs/images/agenda-mobile.webp) | ![Un portfolio avec le thème Coloré](docs/images/portfolio-mobile.webp) |

*Captures du 24/12/2026, en mode visiteur. Personnes, entreprises et projets sont inventés ; les dates se calculent à partir du jour de la visite.*

## Ce qui marche

| Partie | État |
|---|---|
| Mode visiteur | Tout le parcours sans compte : postuler, accepter une candidature, s'inscrire, créer un projet ou un événement, écrire dans un salon. Les changements restent dans le `localStorage` du navigateur. |
| Comptes et API | API NestJS 11 et Prisma 6 sur PostgreSQL : comptes, projets et candidatures, événements et inscriptions, salons. Même interface que le mode visiteur. Les comptes sont ouverts sur la démo en ligne. Un code de secours, montré à l'inscription, remplace un mot de passe oublié. La page `/confidentialite` dit ce qui est enregistré. Sans base de données reliée, la page d'entrée le dit et ne propose que le mode visiteur. |
| Assistant | Le bouton « Rechercher » : Gemini choisit parmi les fiches du site. Sans clé, en panne ou au-delà de la limite, une recherche par mots prend le relais et l'interface l'annonce. |
| Annonces et cours | Offres, retours de stage et fiches de cours sont des exemples écrits dans le code, y compris pour un compte. |
| Portfolio | Un générateur à cinq thèmes, avec aperçu et export JSON. Rien n'est publié. |

Pas fait : vérification de l'adresse e-mail, envoi de fichiers, publication d'annonces et de fiches par les membres, messagerie en temps réel (l'interface relit le salon toutes les cinq secondes).

## Architecture

```mermaid
flowchart LR
    U([Navigateur])
    subgraph FE["frontend/ : React 18, Vite, TanStack Query"]
        UI["Pages"]
        SRC{"CampusSource"}
        VIS["visitorSource<br/>localStorage"]
        APIC["apiSource<br/>cookie de session"]
    end
    subgraph VC["Fonctions Vercel"]
        AS["/api/assistant<br/>limites, contrôle des fiches"]
        V1["/api/v1<br/>NestJS 11"]
    end
    U --> UI --> SRC
    SRC -- visiteur --> VIS
    SRC -- compte --> APIC --> V1 --> PG[("PostgreSQL<br/>Prisma 6")]
    UI -- "Rechercher" --> AS --> G["Gemini<br/>appel d'outils"]
```

Les pages ne connaissent qu'une interface, `CampusSource`. Elle a deux réalisations, l'une dans le navigateur, l'autre au-dessus de l'API : le visiteur et le membre voient les mêmes écrans.

```
frontend/
├── src/campus/     données : types, source visiteur, source API, session, catalogue
├── src/ui/         en-tête, filtres, lignes de projet et d'événement, recherche, attente et erreurs
├── src/pages/      écrans et thèmes de portfolio
├── server/         assistant : outils du modèle, limites, repli
├── api/            fonctions Vercel
└── eval/           demandes annotées et résultats
backend/            API NestJS, schéma Prisma, tests end-to-end
docs/               wiki produit : la vision de départ, plus large que l'existant
```

### Comment l'assistant évite d'inventer

1. Le modèle ne reçoit pas de base de connaissances. Il appelle des outils de recherche (projets, événements, cours, annonces) qui renvoient de vraies fiches.
2. Il répond par un dernier outil, avec des identifiants. Le serveur jette tout identifiant qu'aucune recherche n'a renvoyé, puis construit lui-même le titre et le lien.
3. Une demande sans rapport avec le campus est refusée.
4. Par adresse IP, 20 demandes par heure ; 300 par jour en tout ; 20 secondes au plus par demande. Ces compteurs sont en mémoire, propres à chaque instance de la fonction : ils freinent un abus, ils ne garantissent pas un budget.

Un membre connecté cherche par mots dans les vraies listes ; le modèle ne connaît que les fiches de démonstration.

### Évaluation

Deux jeux de demandes annotées à la main, comparés à la recherche par mots sur les mêmes fiches (`gemini-3.5-flash-lite`, 23/12/2026) :

| Jeu | Système | Première fiche juste | F1 moyen | Refus justes |
|---|---|---|---|---|
| Réglage, 36 demandes | Recherche par mots | 21/30 | 0,55 | 1/6 |
| | Assistant, deux passages | 29/30 et 30/30 | 0,93 et 0,97 | 6/6 et 6/6 |
| Contrôle, 15 demandes | Recherche par mots | 10/12 | 0,64 | 2/3 |
| | Assistant, deux passages | 10/12 et 12/12 | 0,76 et 0,94 | 3/3 et 3/3 |

La consigne du modèle a été ajustée en regardant le premier jeu : son score est donc optimiste. Le second a été écrit avant les mesures et n'a rien réglé, mais il est petit, et le modèle ne répond pas toujours pareil : d'un passage à l'autre, deux demandes sur douze changent de résultat. Au pire passage, l'assistant n'y trouve pas plus souvent la bonne première fiche que la recherche par mots ; il rend moins de fiches en trop et refuse mieux. Réponse médiane entre 1,4 et 1,7 s. Détail du second passage, demande par demande, dans [`frontend/eval`](frontend/eval).

Les textes des projets et des événements de démonstration ont été réécrits le 24/12/2026, avec deux projets et deux événements de plus. Ces scores datent d'avant et n'ont pas été remesurés.

## Installation

Node.js 22. Docker seulement pour la base de données.

```bash
cd frontend
npm ci
npm run dev                         # http://localhost:5173, mode visiteur complet
```

L'assistant lit `VERTEX_API_KEY` et `VERTEX_PROJECT` dans un `.env` à la racine du dépôt. Sans eux, il cherche par mots.

Pour les comptes, lancer aussi l'API ; le serveur de développement lui transmet `/api/v1` :

```bash
cd backend
cp .env.example .env                # puis remplir JWT_SECRET : openssl rand -hex 32
npm ci
docker compose up -d postgres       # PostgreSQL 16 sur le port 5433
npx prisma migrate deploy
npm run start:dev                   # http://localhost:3000/api/v1/health
```

Routes, choix de sécurité et modèle de données : [`backend/README.md`](backend/README.md).

## Tests

```bash
cd backend && npm test              # Supertest sur un vrai PostgreSQL
cd frontend && npm run typecheck && npm test
npm run eval                        # 36 demandes, environ 80 appels à Gemini
npm run eval -- --controle          # le jeu de contrôle
```

- **API, 28 tests** : deux comptes, de l'inscription à la candidature acceptée ; un tiers reçoit 403 ; la dernière place n'est jamais donnée deux fois ; un code de secours ne sert qu'une fois ; les créations sont limitées par jour, même simultanées.
- **Interface, 46 tests** : le parcours visiteur complet n'envoie aucune requête ; inscriptions, filtres, états vides, ouverture d'un compte, mot de passe oublié, session expirée ; l'assistant avec un modèle simulé qui invente des identifiants, dépasse la limite ou ne répond pas ; les cinq thèmes.

La [CI](.github/workflows/ci.yml) rejoue ces tests à chaque push, avec PostgreSQL, puis cherche des secrets dans tout l'historique avec gitleaks.

## Déploiement

Un seul projet Vercel, dossier racine `frontend/` : l'interface, `/api/assistant` et `/api/v1`. Variables côté serveur : `VERTEX_API_KEY`, `VERTEX_PROJECT` et `VERTEX_LOCATION` pour l'assistant ; `DATABASE_URL` et `JWT_SECRET` pour ouvrir les comptes. Tant que ces deux-là manquent, `/api/v1/health` répond `{"accounts":false}` et seul le mode visiteur est proposé.

`frontend/vercel.json` pose aussi les en-têtes de sécurité : la page ne charge de scripts, de styles et de données que depuis le site, et ne s'affiche dans aucun cadre. `npx vite preview` les applique au build local.

## Documentation

Le [wiki produit](docs/wiki/index.md) et la [spécification](docs/full-spec.md) décrivent la vision de départ, bien plus large que ce dépôt. L'état réel est celui de cette page.

## Licence

[MIT](LICENSE). Polices Schibsted Grotesk et Archivo (licence OFL) ; icônes [Lucide](https://lucide.dev) (ISC) ; photos, affiches et images de projets : auteurs et licences dans [`frontend/src/data/credits.json`](frontend/src/data/credits.json) et sur la page `/credits`.
