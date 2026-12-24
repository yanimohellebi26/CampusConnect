import { VISITOR } from '../campus/demo';
import type { PortfolioData } from '../types/portfolio';

/**
 * Profil fictif affiché par les vitrines publiques, et point de départ du générateur pour un visiteur.
 * GitHub et LinkedIn restent vides : un pseudo inventé pourrait appartenir à une vraie personne.
 */
export const DEMO_PORTFOLIO: PortfolioData = {
  personalInfo: {
    name: `${VISITOR.firstName} ${VISITOR.lastName}`,
    title: 'Étudiante en M1 informatique',
    bio: 'Je construis des jeux et des moteurs de recherche. Je cherche un stage de fin d’études en recherche d’information, à partir de mars.',
    email: VISITOR.email,
    github: '',
    linkedin: '',
    website: '',
  },
  skills: ['Python', 'C#', 'Godot', 'SQL', 'React', 'Tesseract'],
  projects: [
    {
      id: 'donjon-bu',
      title: 'Donjon de la BU',
      category: 'Jeu vidéo',
      description:
        'La bibliothèque a fermé, les rayonnages bougent la nuit. Douze salles jouables, écrites à deux : je fais le code et les niveaux.',
      technologies: ['Godot', 'C#'],
    },
    {
      id: 'annales-cherchables',
      title: 'Annales cherchables',
      category: 'Recherche d’information',
      description:
        'Dix ans de sujets scannés, passés à la reconnaissance de texte puis indexés. J’ai écrit l’index et le classement.',
      technologies: ['Python', 'Tesseract', 'SQLite'],
    },
  ],
  experiences: [
    {
      id: 'stage-ecluse',
      role: 'Stagiaire développement backend',
      company: 'Lanterne Fluviale',
      period: 'Mai à août 2026',
      location: 'Lyon',
      description: 'Une page de suivi pour les éclusiers, et les tests qui allaient avec.',
    },
    {
      id: 'tutorat',
      role: 'Tutrice en algorithmique',
      company: 'Département informatique',
      period: '2025 et 2026',
      description: 'Deux heures par semaine avec des L1 : les boucles, puis la récursivité.',
    },
  ],
  education: [
    { degree: 'Master informatique, première année', school: 'Université fictive du Panneau', period: 'Depuis 2026' },
    { degree: 'Licence informatique', school: 'Université fictive du Panneau', period: '2023 à 2026' },
  ],
};
