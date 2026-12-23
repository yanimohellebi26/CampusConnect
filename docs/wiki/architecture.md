# Architecture & pile technique

Cette fiche décrit l'architecture cible de Campus Connect et les principes structurants qui guident sa mise en oeuvre. Elle doit être ajustée au fur et à mesure des choix techniques confirmés.

> **Ce document décrit une cible, pas l'existant.** Le dépôt contient aujourd'hui une interface React, une API NestJS (comptes, projets, candidatures, événements, salons) sur PostgreSQL et un assistant Gemini. L'architecture réelle est dans le [README](../../readme.md), et l'écart avec cette cible dans « État d'avancement du projet ».

## Vue d'ensemble

- Expérience utilisateur web basée sur une application front-end (TypeScript/React + Vite).
- API back-end centralisée (NestJS pressenti) exposant les services métier.
- Base de données relationnelle (PostgreSQL) pour les données structurées et les contraintes relationnelles.
- Stockage objet (S3 compatible ou Azure Blob) pour les médias (CV, images, vidéos, documents).
- Services spécialisés : moteur de recherche (Elastic/OpenSearch) et vector store pour les features IA.
- Intégration GitHub via OAuth et webhooks pour synchroniser les projets et statistiques.

## Topologie cible

```
Frontend (Vite/React, CDN)
        \
         API Gateway (REST/GraphQL)
                |-- Service Profil & Portfolio (NestJS)
                |-- Service Projets & Snippets (NestJS)
                |-- Service Ressources académiques (NestJS)
                |-- Service Opportunités & Candidatures (NestJS)
                |-- Service Communication temps réel (WS Gateway)
                |-- Service Analytics & IA (Workers, pipelines)
                |-- Service Notification (emails, push)
                |
                |-- PostgreSQL (RDS/Cloud SQL)
                |-- Redis (cache, session, queues courtes)
                |-- OpenSearch (full-text, filtres avancés)
                |-- Vector Store (pgvector/Pinecone)
                |-- S3 Bucket (documents, médias, exports)
                |-- Message Broker (Redis Streams / RabbitMQ / Kafka)
                |-- Data Lake (S3 parquet) -> BI/LLM
```

- Déploiement conteneurisé (Docker) orchestré par Kubernetes (AKS/EKS) ou équivalent.
- CDN (CloudFront/Fastly) pour servir assets statiques et portfolios générés.
- WebSocket gateway dédiée pour les salons (sticky sessions + adaptateur Redis pour scaling horizontal).
- Services batch (workers) pour tâches longues : génération PDF, OCR, analytics.

## Pile technique retenue

| Couche | Technologies | Raison principale | État |
| --- | --- | --- | --- |
| Front-end | React 18, Vite 6, Tailwind/Shadcn UI | DX rapide, composants réutilisables, theming portfolio | Fait, sans Tailwind : CSS écrit à la main |
| Back-end | **NestJS 11 (TypeScript)** | Cohérence de langage, modularité, support websockets | Fait pour les comptes, projets, candidatures, événements et salons |
| Base de données | **PostgreSQL 16 + Prisma** | Modélisation relationnelle riche, migrations fiables | Schéma de 23 modèles, dont 11 utilisés par l'API |
| Caches & files | **Redis 7 + BullMQ** | Sessions, notifications temps réel, files d'événements, queue workers | Abandonné pour l'instant, retiré du dépôt |
| Recherche | **Meilisearch** | Filtrage projets/ressources, typo-tolerant, français | Abandonné pour l'instant, retiré du dépôt |
| Vector store | **Pinecone** (prod) / pgvector (dev) | RAG pour assistant et recommandations | À faire |
| IA & LLM | **Gemini**, sans bibliothèque | Assistant qui choisit parmi les affiches | Fait pour la recherche ; la génération de contenu reste à faire |
| GitHub Integration | **Octokit + OAuth** | Import/Publish repositories automatique | À faire |
| Messaging temps réel | **Socket.IO** | Salons de communication, notifications in-app | À faire : les salons relisent l'API toutes les cinq secondes |
| Stockage fichiers | **MinIO (dev) / S3 (prod)** | CV, médias projets, ressources PDF | Abandonné pour l'instant, retiré du dépôt |
| Observabilité | Prometheus, Grafana, Loki | Metrics, logs centralisés, alerting | À faire |

## Services applicatifs

1. **Service Profil & Portfolio**
   - Gestion des profils, expériences, compétences, documents.
   - Génération de portfolio (prévisualisation, thèmes, publication, analytics).
2. **Service Projets & Snippets**
   - CRUD projets, équipe, intégration GitHub, gestion snippets.
   - Matching collaborateurs, candidature interne.
3. **Service Ressources académiques**
   - Upload examens, corrections, notes, visionneuse, modération.
   - OCR, tagging, recommandations de ressources.
4. **Service Opportunités & Candidatures**
   - Publication multi-acteurs, pipeline candidature, matching IA.
   - Alertes deadlines, rapports pour administration.
5. **Service Communication temps réel**
   - Salons, messages, threads, réactions, fichiers, sondages, programmations.
   - Notifications push et e-mails (SendGrid/Postmark).
6. **Service Analytics & IA**
   - Collecte événements (ETL), scoring, recommandations, orchestrateur LLM.
   - Tableaux de bord métiers, alertes IA (sentiment, prédiction réussite).
7. **Service Support & Modération**
   - Signalements, file de traitement, garde-fous IA, journaux d'audit.

## Domaines de données

- **Identité** : utilisateurs, rôles, préférences, consentements.
- **Contenu académique** : cours, ressources, examens, annotations.
- **Collaboration** : projets, salons, messages, fichiers partagés, événements.
- **Carrière** : opportunités, candidatures, retours de stages, entreprises.
- **Analytics** : événements produit, métriques agrégées, logs IA, scores sentiment.

### Modélisation (exemples)

- `users(id, email, role, status, sso_id, created_at)`
- `profiles(user_id, bio_short, bio_long, visibility jsonb, completion_score)`
- `experiences(id, profile_id, category, visibility, is_featured, start_at, end_at)`
- `projects(id, owner_id, status, visibility, github_repo, tags text[], created_at)`
- `project_members(project_id, user_id, role, joined_at)`
- `opportunities(id, owner_id, type, status, deadline, match_config jsonb)`
- `applications(id, opportunity_id, applicant_id, status, notes jsonb, updated_at)`
- `resources(id, type, course, author_id, visibility, metadata jsonb)`
- `messages(id, channel_id, author_id, body, attachments jsonb, created_at)`
- `events(id, actor_id, event_type, payload jsonb, occurred_at)`

## Données & intégrations

- **Schéma relationnel** : tables utilisateurs, profils, projets, ressources, salons, messages, opportunités, candidatures, journaux d'activité.
- **Historisation** : tables d'audit ou event sourcing léger pour suivre les modifications clés.
- **Intégrations externes** : GitHub, SSO universitaire, fournisseurs mail, API calendriers, stockage institutionnel.
- **Data lake** : stockage brut des événements (S3 + parquet) pour entraînement modèles IA, anonymisation obligatoire.
- **Bus d'événements** : normalisation des événements (CloudEvents) pour consommation par services secondaires.

## Flux critiques

1. **Mise à jour profil → Portfolio** : événement `profile.updated` → file `portfolio-jobs` → service génération statique → purge CDN.
2. **Soumission ressource** : upload → scan antivirus → OCR → indexation OpenSearch → revue modération → publication.
3. **Message salon** : client WebSocket → gateway → Redis Stream + persistance PostgreSQL → diffusion → analytics (sentiment + modération).
4. **Candidature opportunité** : soumission → vérification critères → notifications internes/externe → suivi pipeline.
5. **Assistant IA** : requête front → orchestrateur IA → retrieval vector store + contexte → LLM → réponse + logging + recommandation action.
6. **Alertes analytiques** : jobs batch (Airflow) → agrégation metrics → alertes (PagerDuty/Teams) selon seuil SLA/SLO.

## API & contrats

- REST principal (`/api/v1`) suivant JSON:API, pagination cursor, ETag, versionnement.
- Modules critiques exposés aussi via GraphQL (lecture) pour front (pages dashboard).
- Endpoints clés :
  - `POST /profiles`, `PATCH /profiles/{id}` (validation Zod, contrôle visibilité).
  - `POST /projects/{id}/sync` (déclenche sync GitHub via queue).
  - `GET /resources/search` (proxy OpenSearch, scoring personnalisable).
  - `POST /opportunities/{id}/apply` (enregistre candidature, send notification).
  - `POST /ai/chat` (session, guardrails, logging conversationnel).
- Webhooks entrants : GitHub push, SSO provisioning, formulaires entreprises.
- Webhooks sortants : notifications entreprises, intégrations calendrier, canal BDE.

## CI/CD et environnements

- Pipeline GitHub Actions : lint → tests unitaires → tests e2e → scans sécurité (Snyk/Trivy) → build images → déploiement staging → smoke tests → production.
- Infrastructure as Code Terraform/Pulumi : réseaux, clusters, bases, stockage, secrets.
- Stratégie de déploiement : blue/green ou canary selon module (messagerie vs analytics).
- Environnements :
  - **Dev** : Docker Compose + données factices.
  - **Staging** : dataset anonymisé, tests UAT.
  - **Prod** : HA multi-zone, autoscaling, sauvegardes quotidiennes.
- Observabilité intégrée dans pipeline (tests instrumentation, check dashboards).

## Sécurité & conformité

- Authentification fédérée (SSO universitaire) + fallback e-mail/mot de passe sécurisé (2FA requis).
- Autorisations basées sur rôles et scopes (étudiant, BDE, administration, entreprise) + contrôle objet (ABAC) pour visibilité.
- Chiffrement données sensibles au repos (KMS) et en transit (TLS 1.2+).
- RGPD : consentement explicite, journal des accès, droit à l'oubli automatisé, portail utilisateur.
- Politique de rétention différenciée (documents académiques 5 ans, messages 1 an sauf archivage).
- Zero Trust : mTLS interne, secrets gérés via Vault/Secrets Manager, rotation 90 jours.
- Protection DDoS/WAF, rate limiting adaptatif, IDS/IPS (AWS GuardDuty/Azure Defender).
- Logs audit centralisés (ELK/Loki) avec rétention 365 jours.

## Observabilité & exploitation

- Journalisation structurée (JSON) avec corrélation requêtes front/back (trace-id).
- Metrics Prometheus : temps réponse API, taux erreurs, latence websockets, jobs en file d'attente.
- Tracing distribué (OpenTelemetry) sur flux critiques (portfolio, candidature, message, IA).
- Alerting : PagerDuty/Teams sur SLA/SLO, anomalies IA, saturation ressources.
- Runbooks et dashboards préconfigurés pour chaque module.

### SLA / SLO cibles

- Disponibilité globale : 99.5 %.
- Latence API lecture : p95 < 400 ms ; écriture : p95 < 600 ms.
- Latence message WebSocket : p95 < 250 ms.
- Délai génération portfolio : p95 < 15 s.
- RTO 2 h, RPO 15 min.

### Plan de reprise d'activité

- Backups PostgreSQL continus (PITR) + tests de restauration mensuels.
- Snapshots S3 versionnés, réplication cross-region.
- Procédure de bascule documentée (runbooks) + exercices trimestriels.
- Redondance services critiques (messagerie, authentification) sur deux zones au minimum.

## État d'avancement du projet

### Fait

1. **Interface React** : panneau, projets, agenda, annonces, cours, salons, profil, générateur de portfolio. Mode visiteur et mode connecté.
2. **API NestJS** : comptes, projets et candidatures, événements et inscriptions, salons, testés sur PostgreSQL.
3. **Assistant** : Gemini avec appel d'outils, limites et repli, évalué sur 51 demandes annotées.
4. **Schéma Prisma** : 23 modèles et deux migrations.
5. **CI GitHub Actions** : lint, types, tests, builds et recherche de secrets.

### À faire ensuite

1. **Module Auth** - GitHub OAuth + SSO universitaire + vérification de l'adresse e-mail
2. **Module Profiles** - upload documents + statistiques
3. **Module AI/GitHub** - Import repositories + génération descriptions IA + publication automatique
4. **Module AI/Chatbot** - recherche dans les données réelles des membres
5. **Module AI/Portfolio** - Sélection intelligente projets + optimisation SEO/ATS

### Plus tard

6. Prototyper pipeline WebSocket (test charge 5k connexions simultanées, latence p95)
7. Implémenter stack observabilité (OTel collector, Prometheus, Grafana, Loki)
8. Définir modèle RBAC/ABAC granular (permissions par ressource) et tests automatisés
9. Évaluer vector store (pgvector vs Pinecone) via POC RAG et mesurer coût/performance
10. Documenter stratégie de backup/restauration et exécuter premier test PRA
11. Terraform/Pulumi pour infrastructure as code
12. Déploiement continu du backend

## Risques techniques & mitigations

- **Montée en charge salons** : sharding par promotion, autoscaling WebSocket, tests charge réguliers.
- **Coût IA** : quotas, caching résultats, surveillance budget, fallback résumé basique si budget dépassé.
- **Complexité modération** : pipeline IA + règles, outillage modérateur, logs consultables.
- **Dépendance GitHub** : caches métadonnées, mode manuel si rate limit, notifications d'échec.
- **Disponibilité SSO** : fallback email + OTP, queue pour synchronisation différée.

## Documentation & gouvernance technique

- Architecture Decision Records (ADR) dans `docs/adr/` (à créer).
- Revues architecture trimestrielles (tech lead + infra + sécurité).
- Process RFC : template, review collectif, POC avant généralisation.
- Standards code : TypeScript strict, ESLint/Prettier, Conventional Commits, revues pair programming.
- Checklists release (tests, migrations, communication, rollback plan).

## Arborescence cible du backend

Cible de départ. Aujourd'hui, `src/` contient `auth/`, `projects/`, `rooms/` et `events/`, sans dossier `modules/`.

```
campusconnect-backend/
├── src/
│   ├── main.ts                          # Point d'entrée
│   ├── app.module.ts                    # Module racine
│   │
│   ├── common/                          # Utilitaires partagés
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── pipes/
│   │
│   ├── config/                          # Configuration
│   │   ├── database.config.ts
│   │   ├── redis.config.ts
│   │   ├── aws.config.ts
│   │   ├── openai.config.ts
│   │   └── github.config.ts
│   │
│   ├── modules/
│   │   │
│   │   ├── auth/                        # Module 1 - Authentification
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── strategies/
│   │   │   │   ├── jwt.strategy.ts
│   │   │   │   ├── github.strategy.ts
│   │   │   │   └── sso.strategy.ts
│   │   │   ├── guards/
│   │   │   │   ├── jwt-auth.guard.ts
│   │   │   │   └── roles.guard.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       └── register.dto.ts
│   │   │
│   │   ├── profiles/                    # Module 1 - Profils
│   │   │   ├── profiles.module.ts
│   │   │   ├── profiles.controller.ts
│   │   │   ├── profiles.service.ts
│   │   │   ├── dto/
│   │   │   ├── entities/
│   │   │   └── repositories/
│   │   │
│   │   ├── portfolio/                   # Module 2 - Portfolio
│   │   │   ├── portfolio.module.ts
│   │   │   ├── portfolio.controller.ts
│   │   │   ├── portfolio.service.ts
│   │   │   ├── generators/
│   │   │   │   ├── pdf.generator.ts
│   │   │   │   └── static.generator.ts
│   │   │   └── themes/
│   │   │
│   │   ├── projects/                    # Module 3 - Projets
│   │   │   ├── projects.module.ts
│   │   │   ├── projects.controller.ts
│   │   │   ├── projects.service.ts
│   │   │   ├── dto/
│   │   │   └── repositories/
│   │   │
│   │   ├── resources/                   # Module 4 - Ressources
│   │   │   ├── resources.module.ts
│   │   │   ├── resources.controller.ts
│   │   │   ├── resources.service.ts
│   │   │   ├── ocr/
│   │   │   │   └── ocr.service.ts
│   │   │   └── pdf-viewer/
│   │   │
│   │   ├── internships/                 # Module 5 - Stages
│   │   │   ├── internships.module.ts
│   │   │   ├── internships.controller.ts
│   │   │   ├── internships.service.ts
│   │   │   └── dto/
│   │   │
│   │   ├── chat/                        # Module 6 - Chat temps réel
│   │   │   ├── chat.module.ts
│   │   │   ├── chat.gateway.ts
│   │   │   ├── chat.service.ts
│   │   │   ├── rooms/
│   │   │   └── messages/
│   │   │
│   │   ├── opportunities/               # Module 7 - Opportunités
│   │   │   ├── opportunities.module.ts
│   │   │   ├── opportunities.controller.ts
│   │   │   ├── opportunities.service.ts
│   │   │   ├── matching/
│   │   │   │   └── matching.service.ts
│   │   │   └── dto/
│   │   │
│   │   ├── news/                        # Module 8 - Actualités
│   │   │   ├── news.module.ts
│   │   │   ├── news.controller.ts
│   │   │   ├── news.service.ts
│   │   │   ├── events/
│   │   │   └── calendar/
│   │   │
│   │   └── ai/                          # Module 9 - Intelligence Artificielle
│   │       ├── ai.module.ts
│   │       │
│   │       ├── github/                  # 🆕 GitHub Integration
│   │       │   ├── github.controller.ts
│   │       │   ├── github.service.ts
│   │       │   ├── github-import.service.ts
│   │       │   ├── github-publish.service.ts
│   │       │   ├── github-sync.service.ts
│   │       │   ├── webhooks/
│   │       │   │   └── github-webhook.controller.ts
│   │       │   └── dto/
│   │       │       ├── import-repos.dto.ts
│   │       │       └── publish-repo.dto.ts
│   │       │
│   │       ├── portfolio-ai/            # 🆕 Portfolio Intelligence
│   │       │   ├── portfolio-ai.controller.ts
│   │       │   ├── portfolio-ai.service.ts
│   │       │   ├── project-scoring.service.ts
│   │       │   ├── content-optimizer.service.ts
│   │       │   └── dto/
│   │       │       └── generate-portfolio.dto.ts
│   │       │
│   │       ├── chatbot/                 # 🆕 Chatbot "Claude Campus"
│   │       │   ├── chatbot.controller.ts
│   │       │   ├── chatbot.service.ts
│   │       │   ├── rag/
│   │       │   │   ├── rag.service.ts
│   │       │   │   ├── vector-store.service.ts
│   │       │   │   └── embeddings.service.ts
│   │       │   ├── context/
│   │       │   │   └── user-context.service.ts
│   │       │   └── dto/
│   │       │       ├── chat-message.dto.ts
│   │       │       └── chat-response.dto.ts
│   │       │
│   │       ├── content-generation/      # Génération contenu
│   │       │   ├── content-gen.service.ts
│   │       │   ├── prompts/
│   │       │   │   ├── bio.prompts.ts
│   │       │   │   ├── project.prompts.ts
│   │       │   │   └── cv.prompts.ts
│   │       │   └── templates/
│   │       │
│   │       ├── analytics/               # Analytics IA
│   │       │   ├── analytics.service.ts
│   │       │   ├── sentiment.service.ts
│   │       │   └── recommendations.service.ts
│   │       │
│   │       └── shared/                  # Services partagés IA
│   │           ├── llm.service.ts       # Abstraction LLM
│   │           ├── prompt.builder.ts
│   │           └── token.manager.ts
│   │
│   ├── jobs/                            # Queue Workers (BullMQ)
│   │   ├── jobs.module.ts
│   │   ├── processors/
│   │   │   ├── ai-generation.processor.ts
│   │   │   ├── github-sync.processor.ts
│   │   │   ├── ocr.processor.ts
│   │   │   ├── pdf-export.processor.ts
│   │   │   └── portfolio-generation.processor.ts
│   │   └── queues/
│   │       ├── ai.queue.ts
│   │       ├── github.queue.ts
│   │       └── files.queue.ts
│   │
│   ├── prisma/                          # Prisma ORM
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   │
│   └── webhooks/                        # Webhooks entrants
│       ├── webhooks.module.ts
│       └── handlers/
│           ├── github-webhook.handler.ts
│           └── sso-webhook.handler.ts
│
├── test/                                # Tests
│   ├── e2e/
│   └── unit/
│
├── docker/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── docker-compose.prod.yml
│
├── .env.example
├── .env.local
├── nest-cli.json
├── package.json
├── tsconfig.json
└── README.md
```

---
Dernière mise à jour : 23/12/2026
