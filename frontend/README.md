# Campus Connect : interface

React 18, TypeScript et Vite. Voir le [README principal](../readme.md) pour l'architecture et l'évaluation de l'assistant.

```bash
npm ci
npm run dev         # http://localhost:5173 ; sert aussi /api/assistant et transmet /api/v1 à l'API
npm run typecheck
npm test
npm run build       # dossier build/
npm run eval        # évalue l'assistant (demande la clé Gemini dans ../.env)
```

`API_URL` change l'adresse de l'API en développement (`http://localhost:3000` par défaut).

## Repères

- `src/campus.css` : toute l'apparence. Des sélecteurs de classe seulement, parce que les thèmes de portfolio s'affichent dans la même page avec leur propre feuille (`src/index.css`, sortie figée de Tailwind, chargée avec eux).
- `src/ui/TearStrip.tsx` : les languettes. Un seul bouton pour toute la bande, une languette par place restante ; les souches sont les places déjà prises.
- `src/ui/Wall.tsx` : répartit les affiches sur des colonnes inégales ; une seule colonne sur téléphone.
- `src/campus/types.ts` : `CampusSource`, le contrat commun au mode visiteur et à l'API.
