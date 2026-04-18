# CampusConnect - Réseau Social Académique Intelligent

## 🎯 En bref
Plateforme web full-stack qui connecte étudiants, associations et entreprises. Un LinkedIn universitaire avec IA intégrée pour automatiser la création de portfolios, gérer des projets collaboratifs et faciliter le réseautage professionnel.

---

## 💼 Problématique résolue
Les étudiants manquent d'un espace centralisé pour :
- Valoriser leurs compétences et projets académiques
- Se connecter avec des recruteurs et alumni
- Accéder aux opportunités (stages, emplois, événements)
- Collaborer efficacement sur des projets

**CampusConnect** unifie ces besoins dans une plateforme moderne et intuitive.

---

## 🛠 Stack Technique

### Backend
- **Framework** : NestJS (TypeScript) - Architecture modulaire et scalable
- **Base de données** : PostgreSQL + Prisma ORM
- **Cache & Jobs** : Redis + BullMQ pour le traitement asynchrone
- **Temps réel** : Socket.IO pour le chat instantané
- **IA** : OpenAI GPT-4 + LangChain pour la génération automatique
- **APIs externes** : GitHub OAuth + Octokit, intégration continue

### Frontend
- **Framework** : React 18 + Vite (HMR ultra-rapide)
- **Routing** : React Router v7
- **State Management** : TanStack Query (React Query)
- **UI** : Radix UI + TailwindCSS + Shadcn/ui pour un design system cohérent
- **Formulaires** : React Hook Form + validation

### Infrastructure
- **Conteneurisation** : Docker + Docker Compose
- **Stockage** : MinIO (S3-compatible) pour fichiers/médias
- **Search** : Meilisearch pour recherche instantanée
- **CI/CD** : Prêt pour déploiement automatisé

---

## ⚡ Fonctionnalités Clés

### 🎓 Profils & Portfolio Intelligent
- Profil étudiant enrichi (CV, compétences, projets, documents)
- **Portfolio auto-généré** : 5 thèmes professionnels personnalisables
- Export PDF optimisé ATS (Applicant Tracking System)
- URL dédiée + QR code pour partage instantané
- Analytics détaillées (vues, téléchargements, provenance)

### 🤖 Intelligence Artificielle
- **Chatbot "Claude Campus"** : Assistant virtuel pour navigation
- **Génération de contenu** : Suggestions de descriptions projet/expérience
- **Import GitHub automatique** : Synchronisation repos → projets
- **Portfolio AI** : Recommandations de mise en valeur

### 💬 Collaboration & Communication
- **Chat temps réel** : Messagerie instantanée + salons thématiques
- **Projets collaboratifs** : Gestion d'équipes, partage de ressources
- **Partage de ressources** : Documents, tutoriels, notes de cours

### 🎯 Opportunités & Networking
- **Stages & Emplois** : Fil d'actualités avec filtres avancés
- **Événements campus** : Calendrier, inscriptions, notifications
- **Matching IA** : Recommandations basées sur profil et compétences

---

## 🔑 Points Techniques Remarquables

### Architecture
- **Pattern modulaire** : Séparation claire des responsabilités (auth, profiles, chat, AI...)
- **API RESTful** : Documentation automatique avec Swagger/OpenAPI
- **WebSockets** : Communication bidirectionnelle temps réel
- **File d'attente** : Traitement asynchrone des tâches lourdes (génération PDF, export...)

### Sécurité & Performance
- **Authentification JWT** : Tokens sécurisés + refresh tokens
- **OAuth GitHub** : Connexion simplifiée avec comptes développeurs
- **Guards & Interceptors** : Protection des routes et transformation des données
- **Validation** : Class-validator + transformation automatique (DTO)
- **Caching Redis** : Optimisation des requêtes fréquentes

### Best Practices
- **TypeScript strict** : Typage fort côté back et front
- **Prisma Schema** : Migrations versionnées et type-safety
- **ESLint + Prettier** : Code propre et cohérent
- **Tests** : Structure prête pour tests unitaires et E2E
- **Docker-ready** : Environnement reproductible en 1 commande

---

## 📊 Complexité du Projet

### Volume de code
- **Backend** : ~15+ modules fonctionnels
- **Frontend** : ~20+ pages/composants majeurs
- **Base de données** : Schema multi-entités avec relations complexes

### Défis techniques relevés
1. **Génération dynamique de portfolios** : Templating SSR performant
2. **Chat temps réel scalable** : Gestion de rooms, présence utilisateurs
3. **IA conversationnelle** : Intégration LangChain + contexte campus
4. **Import GitHub automatique** : Parsing README → projets structurés
5. **Analytics temps réel** : Tracking sans impact performance

---

## 🎯 Compétences Démontrées

### Développement Full-Stack
✅ Architecture backend robuste (NestJS)  
✅ API RESTful + WebSockets  
✅ Frontend moderne (React + TypeScript)  
✅ Intégration IA (GPT-4, LangChain)  

### DevOps & Infrastructure
✅ Docker & orchestration de services  
✅ Gestion de base de données (PostgreSQL + Prisma)  
✅ File d'attente de tâches (Redis + BullMQ)  
✅ Stockage S3-compatible (MinIO)  

### Design & UX
✅ Design system cohérent (Radix UI + Tailwind)  
✅ Responsive design multi-devices  
✅ Expérience utilisateur optimisée  

### Gestion de projet
✅ Documentation technique complète  
✅ Architecture modulaire et maintenable  
✅ Git workflow professionnel  

---

## 🚀 Ce qui rend ce projet unique

- **Stack moderne et recherchée** : NestJS + React, très demandés en 2026
- **IA intégrée nativement** : Pas juste une fonctionnalité gadget, mais au cœur du produit
- **Complexité réelle** : Gestion temps réel, files d'attente, génération dynamique
- **Pensé pour l'échelle** : Architecture modulaire, caching, traitement asynchrone
- **Production-ready** : Docker, tests, documentation, standards professionnels

---

## 📈 Évolutions potentielles

- 📱 Application mobile (React Native)
- 🌐 Déploiement multi-campus/universités
- 📊 Dashboard analytics admin avancé
- 🔔 Système de notifications push
- 🎥 Intégration vidéo (profils, événements)
- 🤝 Matching automatique mentor/mentee

---

## 🔗 Liens & Ressources

**Documentation produit** : `docs/wiki/`  
**Architecture détaillée** : `docs/wiki/architecture.md`  
**Spécifications** : `docs/full-spec.md`

---

## 💡 Ce que j'ai appris

- Architecture microservices avec NestJS
- Intégration d'IA conversationnelle en production
- Gestion d'état complexe côté frontend
- Optimisation de performance (caching, lazy loading)
- Sécurité web (JWT, OAuth, validation)
- DevOps avec Docker et orchestration de services
