/**
 * Mode visiteur : un compte étudiant de démonstration, sans serveur.
 * Aucun appel à l'API n'est fait pour ce compte ; les pages affichent leurs
 * données d'exemple et rien n'est enregistré.
 */

import type { User } from '../api/auth.api';

export const VISITOR_USER: User = {
  id: 'visiteur',
  email: 'sophie.martin@campusconnect.example',
  role: 'student',
  firstName: 'Sophie',
  lastName: 'Martin',
  avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop',
  createdAt: '2025-09-01T09:00:00.000Z',
};

/** Message affiché quand le serveur ne répond pas : la démo en ligne n'en a pas. */
export const SERVER_UNREACHABLE_MESSAGE =
  "Le serveur de Campus Connect n'est pas joignable. Utilisez « Explorer en visiteur » pour voir l'application.";
