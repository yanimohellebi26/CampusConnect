# Campus Connect - Backend API<p align="center">

  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>

Backend NestJS pour la plateforme Campus Connect - Réseau social académique avec IA.</p>



## 🚀 Stack Technique[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456

[circleci-url]: https://circleci.com/gh/nestjs/nest

- **Framework**: NestJS 10+ (TypeScript)

- **Database**: PostgreSQL 16 + Prisma ORM    <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>

- **Cache & Queue**: Redis 7 + BullMQ    <p align="center">

- **Search**: Meilisearch<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>

- **Storage**: MinIO (S3-compatible)<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>

- **IA**: OpenAI GPT-4 Turbo + LangChain<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>

- **GitHub**: Octokit + OAuth<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>

- **WebSocket**: Socket.IO<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>

<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>

## 📦 Installation Rapide<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>

  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>

```bash    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>

# 1. Installer dépendances  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>

npm install</p>

  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)

# 2. Copier configuration  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

cp .env.example .env

## Description

# 3. Démarrer services Docker

docker-compose up -d[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.



# 4. Setup base de données## Project setup

npx prisma generate

npx prisma migrate dev --name init```bash

$ npm install

# 5. Lancer backend```

npm run start:dev

```## Compile and run the project



API disponible sur : **http://localhost:3000**```bash

# development

## 📁 Structure$ npm run start



```# watch mode

backend/$ npm run start:dev

├── src/

│   ├── modules/# production mode

│   │   ├── auth/              # JWT, SSO, GitHub OAuth$ npm run start:prod

│   │   ├── ai/                # 🆕 Intelligence Artificielle```

│   │   │   ├── github/        # Import/Publish GitHub auto

│   │   │   ├── portfolio-ai/  # Portfolio intelligent## Run tests

│   │   │   ├── chatbot/       # Assistant "Claude Campus"

│   │   │   └── content-generation/  # Génération contenu```bash

│   │   ├── profiles/          # Profils étudiants# unit tests

│   │   ├── projects/          # Projets collaboratifs$ npm run test

│   │   └── ...

│   └── prisma/schema.prisma   # Modèles de données# e2e tests

├── docker-compose.yml$ npm run test:e2e

└── .env.example

```# test coverage

$ npm run test:cov

## 🔑 API Endpoints Principaux```



### IA - GitHub Integration## Deployment

- `POST /api/v1/ai/github/import` - Import repos avec descriptions IA

- `POST /api/v1/ai/github/publish/:id` - Publier projet sur GitHubWhen you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.



### IA - PortfolioIf you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

- `POST /api/v1/ai/portfolio/generate` - Génération intelligente

```bash

### IA - Chatbot$ npm install -g @nestjs/mau

- `POST /api/v1/ai/chatbot/chat` - Discussion avec assistant$ mau deploy

```

Documentation complète : **http://localhost:3000/api/docs**

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## 🛠️ Outils Dev

## Resources

- **Prisma Studio**: `npx prisma studio` → http://localhost:5555

- **pgAdmin**: http://localhost:5050 (admin@campusconnect.local / admin)Check out a few resources that may come in handy when working with NestJS:

- **MinIO Console**: http://localhost:9001 (minioadmin / minioadmin)

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.

## 📚 Documentation- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).

- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).

- [Architecture](../docs/wiki/architecture.md)- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.

- [Fonctionnalités](../docs/wiki/functionalites.md)- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).

- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
