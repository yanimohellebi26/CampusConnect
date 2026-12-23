/** Fonction Vercel : toute l'API NestJS (backend/) derrière /api/v1. L'application démarre une fois par instance. */
import { createHandler } from '../../backend/dist/app.setup.js';

let starting;

export default async function handler(request, response) {
  // Un démarrage raté n'est pas gardé : l'appel suivant réessaie.
  starting ??= createHandler().catch((error) => {
    starting = undefined;
    throw error;
  });
  (await starting)(request, response);
}
