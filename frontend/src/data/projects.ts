/** Projets de démonstration, communs à la liste, aux filtres et à la page de détail. */

export const PROJECT_STATUSES = ['En cours', 'Terminé', 'Recherche collaborateurs'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_CATEGORIES = ['Web', 'Mobile', 'IA/ML', 'Jeux', 'DevOps'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Person {
  name: string;
  avatar: string;
}

export interface ProjectComment {
  author: Person;
  content: string;
  timestamp: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  technologies: string[];
  categories: ProjectCategory[];
  status: ProjectStatus;
  /** Le premier membre est l'auteur du projet. */
  team: Array<Person & { role: string }>;
  stats: { views: number; likes: number };
  createdAt: string;
  lastUpdate: string;
  comments: ProjectComment[];
}

const portrait = (id: string) => `https://images.unsplash.com/${id}?w=100&h=100&fit=crop`;
const cover = (id: string) =>
  `https://images.unsplash.com/${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200`;

const alexandre: Person = { name: 'Alexandre Dubois', avatar: portrait('photo-1507003211169-0a1dd7228f2d') };
const marie: Person = { name: 'Marie Laurent', avatar: portrait('photo-1494790108377-be9c29b29330') };
const thomas: Person = { name: 'Thomas Chen', avatar: portrait('photo-1506794778202-cad84cf45f1d') };
const sophie: Person = { name: 'Sophie Martin', avatar: portrait('photo-1655977237812-ee6beb137203') };
const lucas: Person = { name: 'Lucas Moreau', avatar: portrait('photo-1507003211169-0a1dd7228f2d') };
const emma: Person = { name: 'Emma Dubois', avatar: portrait('photo-1494790108377-be9c29b29330') };

export const PROJECTS: Project[] = [
  {
    id: 'chatbot-gpt4',
    title: 'Chatbot IA avec GPT-4',
    description:
      "Assistant conversationnel intelligent capable de répondre à des questions complexes en utilisant l'API GPT-4 et de maintenir le contexte des conversations.",
    features: [
      'Compréhension du langage naturel avec GPT-4',
      'Contexte conservé sur plusieurs échanges',
      'Interface React et API REST en Flask',
      'Déploiement en conteneurs Docker',
    ],
    image: cover('photo-1655891709782-15c1303a2a25'),
    technologies: ['Python', 'GPT-4', 'Flask', 'React', 'Docker'],
    categories: ['IA/ML', 'Web'],
    status: 'En cours',
    team: [
      { ...alexandre, role: 'Chef de projet' },
      { ...sophie, role: 'Développeuse backend' },
      { ...lucas, role: 'Développeur frontend' },
    ],
    stats: { views: 324, likes: 48 },
    createdAt: '15 septembre 2024',
    lastUpdate: '20 octobre 2024',
    comments: [
      {
        author: marie,
        content: "Excellent projet ! Avez-vous prévu d'ajouter une mémoire à long terme ?",
        timestamp: 'Il y a 2 heures',
      },
      {
        author: thomas,
        content: 'Très intéressant ! Comment gérez-vous le contexte des conversations ?',
        timestamp: 'Il y a 5 heures',
      },
    ],
  },
  {
    id: 'plateforme-e-commerce',
    title: 'Plateforme E-commerce',
    description:
      'Application web complète de vente en ligne avec gestion des produits, panier, paiement et tableau de bord administrateur.',
    features: [
      'Catalogue avec recherche et filtres',
      'Panier et paiement par carte avec Stripe',
      'Tableau de bord pour gérer les produits et les commandes',
    ],
    image: cover('photo-1758873271902-a63ecd5b5235'),
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    categories: ['Web'],
    status: 'Terminé',
    team: [
      { ...marie, role: 'Cheffe de projet' },
      { ...thomas, role: 'Développeur backend' },
      { ...emma, role: 'Développeuse frontend' },
      { ...lucas, role: 'Tests et déploiement' },
    ],
    stats: { views: 289, likes: 42 },
    createdAt: '3 mars 2024',
    lastUpdate: '28 juin 2024',
    comments: [],
  },
  {
    id: 'application-fitness',
    title: 'Application Mobile Fitness',
    description:
      "Application de suivi d'activité physique avec tracking GPS, statistiques détaillées et partage social.",
    features: [
      'Enregistrement des parcours par GPS',
      'Statistiques par semaine et par activité',
      'Partage des séances avec ses contacts',
    ],
    image: cover('photo-1609921212029-bb5a28e60960'),
    technologies: ['React Native', 'Firebase', 'Maps API'],
    categories: ['Mobile'],
    status: 'Recherche collaborateurs',
    team: [
      { ...thomas, role: 'Développeur mobile' },
      { ...marie, role: 'Conception des écrans' },
    ],
    stats: { views: 412, likes: 67 },
    createdAt: '1 octobre 2024',
    lastUpdate: '18 octobre 2024',
    comments: [],
  },
  {
    id: 'recommandation-ml',
    title: 'Système de Recommandation ML',
    description:
      'Algorithme de recommandation basé sur le machine learning pour suggérer des contenus personnalisés.',
    features: [
      'Filtrage collaboratif et par contenu',
      "Préparation des données avec Pandas",
      'Comparaison de plusieurs modèles sur un jeu de test',
    ],
    image: cover('photo-1655891709782-15c1303a2a25'),
    technologies: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn'],
    categories: ['IA/ML'],
    status: 'En cours',
    team: [
      { ...sophie, role: 'Data scientist' },
      { ...alexandre, role: 'Data engineer' },
    ],
    stats: { views: 198, likes: 35 },
    createdAt: '20 septembre 2024',
    lastUpdate: '14 octobre 2024',
    comments: [],
  },
  {
    id: 'dashboard-analytics',
    title: 'Dashboard Analytics',
    description:
      'Tableau de bord interactif pour visualiser et analyser des données en temps réel avec graphiques dynamiques.',
    features: [
      'Graphiques D3.js mis à jour par WebSocket',
      'Filtres par période et par source',
      'Image Docker pour le déploiement',
    ],
    image: cover('photo-1758873271902-a63ecd5b5235'),
    technologies: ['React', 'D3.js', 'TypeScript', 'WebSocket', 'Docker'],
    categories: ['Web', 'DevOps'],
    status: 'Terminé',
    team: [
      { ...lucas, role: 'Développeur frontend' },
      { ...sophie, role: 'Analyse des données' },
      { ...thomas, role: 'Développeur backend' },
    ],
    stats: { views: 267, likes: 51 },
    createdAt: '12 janvier 2024',
    lastUpdate: '30 mai 2024',
    comments: [],
  },
  {
    id: 'jeu-mobile-2d',
    title: 'Jeu Mobile 2D',
    description:
      "Jeu d'arcade mobile développé avec Unity, comprenant 20 niveaux et un système de progression.",
    features: ['20 niveaux à difficulté croissante', 'Progression sauvegardée', 'Contrôles tactiles'],
    image: cover('photo-1609921212029-bb5a28e60960'),
    technologies: ['Unity', 'C#'],
    categories: ['Jeux', 'Mobile'],
    status: 'Recherche collaborateurs',
    team: [
      { ...emma, role: 'Cheffe de projet' },
      { ...lucas, role: 'Développeur Unity' },
      { ...marie, role: 'Graphismes' },
      { ...alexandre, role: 'Conception des niveaux' },
      { ...thomas, role: 'Son et tests' },
    ],
    stats: { views: 534, likes: 89 },
    createdAt: '5 septembre 2024',
    lastUpdate: '19 octobre 2024',
    comments: [],
  },
];

export const PROJECT_TECHNOLOGIES = [...new Set(PROJECTS.flatMap((project) => project.technologies))].sort((a, b) =>
  a.localeCompare(b, 'fr'),
);

export function findProject(id: string | undefined): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
