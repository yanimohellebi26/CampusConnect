import type { PortfolioData } from '../types/portfolio';

/**
 * Profil fictif affiché par les vitrines publiques (/portfolio/:username).
 * GitHub et LinkedIn restent vides : un pseudo inventé pourrait appartenir à une vraie personne.
 */
export const DEMO_PORTFOLIO: PortfolioData = {
  personalInfo: {
    name: 'Sophie Martin',
    title: 'Développeuse Full-Stack & Data Scientist',
    bio: "Étudiante en Master 2 Intelligence Artificielle, passionnée par le développement web et les technologies d'IA. J'aime créer des applications qui ont un impact réel.",
    email: 'sophie.martin@campusconnect.example',
    avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=200&h=200&fit=crop',
    location: 'Paris, France',
    github: '',
    linkedin: '',
    website: '',
  },
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Machine Learning', 'Docker', 'AWS', 'PostgreSQL'],
  projects: [
    {
      id: 'chatbot-ia',
      title: 'Chatbot IA avec GPT-4',
      category: 'Intelligence artificielle',
      description: 'Assistant conversationnel qui garde le contexte des échanges.',
      image:
        'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['Python', 'GPT-4', 'Flask'],
    },
    {
      id: 'e-commerce',
      title: 'Plateforme e-commerce',
      category: 'Développement web',
      description: 'Vente en ligne avec panier, paiement et gestion des produits.',
      image:
        'https://images.unsplash.com/photo-1758873271902-a63ecd5b5235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['React', 'Node.js', 'MongoDB'],
    },
    {
      id: 'fitness',
      title: 'Application mobile de fitness',
      category: 'Mobile',
      description: "Suivi d'activité physique avec GPS et statistiques.",
      image:
        'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['React Native', 'Firebase'],
    },
    {
      id: 'dashboard',
      title: 'Dashboard Analytics',
      category: 'Visualisation de données',
      description: 'Visualisation de données en temps réel.',
      image:
        'https://images.unsplash.com/photo-1593442257276-1895e27c8ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      technologies: ['React', 'D3.js', 'TypeScript'],
    },
  ],
  experiences: [
    {
      id: 'stage-full-stack',
      role: 'Stage Développeuse Full-Stack',
      company: 'Entreprise fictive A',
      period: 'Juin 2024 - Septembre 2024',
      location: 'Paris, France',
      description: "Développement d'outils internes avec React et Node.js.",
      achievements: ["Interface de supervision en temps réel", 'Migration de trois services vers TypeScript'],
    },
    {
      id: 'stage-frontend',
      role: 'Stage Développeuse Frontend',
      company: 'Entreprise fictive B',
      period: 'Juin 2023 - Août 2023',
      location: 'Lyon, France',
      description: "Création de l'interface d'une application SaaS.",
      achievements: ['Composants React réutilisables', 'Mise en place de tests automatisés'],
    },
  ],
  education: [
    {
      degree: 'Master 2 Intelligence Artificielle',
      school: 'Université Paris-Saclay',
      period: '2023 - 2025',
      description: 'Spécialisation en Machine Learning et Deep Learning',
    },
    {
      degree: 'Licence Informatique',
      school: 'Université Paris-Saclay',
      period: '2020 - 2023',
    },
  ],
};
