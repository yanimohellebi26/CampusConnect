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

- `src/styles/` : `base.css` (couleurs, coque, contrôles), `posters.css` (papiers, affiches, languettes), `pages.css` (une composition par rubrique), `portfolio.css` (les cinq styles de portfolio, réglés sur la largeur de leur boîte).
- `src/ui/art/` : les illustrations des affiches, dessinées en SVG pour ce projet. Un projet ou un événement sans dessin reçoit une composition de formes tirée de son identifiant.
- `src/assets/` : la feutrine et le grain du papier, calculés par `outils/textures.py`. Aucune image extérieure.
- `src/ui/TearStrip.tsx` : les languettes. Un seul bouton pour toute la bande, une languette par place restante ; les souches sont les places déjà prises.
- `src/ui/flight.ts` : la languette arrachée vole jusqu'à la pochette de la barre du haut. Rien ne bouge si le système demande moins d'animations.
- `src/ui/Wall.tsx` : répartit les affiches sur des colonnes inégales ; une seule colonne sur téléphone.
- `src/campus/types.ts` : `CampusSource`, le contrat commun au mode visiteur et à l'API.
