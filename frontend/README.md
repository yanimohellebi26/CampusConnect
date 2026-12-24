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

- `src/styles/site.css` : couleurs des deux thèmes, commandes et écrans. `portfolio.css` : les cinq styles de portfolio, réglés sur la largeur de leur boîte ; chargé seulement sur ces pages.
- `src/ui/Filter.tsx` et `src/lib/urlFilters.ts` : la colonne de filtres des projets, de l'agenda, des stages et des fiches. Les filtres sont dans l'adresse.
- `src/ui/parts.tsx` : attente, panne, liste vide, champs de formulaire.
- `src/assets/` : photos sous licence libre et affiches des événements inventés. Auteurs et licences dans `src/data/credits.json`, affichés sur `/credits`.
- `src/campus/types.ts` : `CampusSource`, le contrat commun au mode visiteur et à l'API.
