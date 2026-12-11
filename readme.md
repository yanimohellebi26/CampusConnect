# Campus Connect

[![CI](https://github.com/yanimohellebi26/CampusConnect/actions/workflows/ci.yml/badge.svg)](https://github.com/yanimohellebi26/CampusConnect/actions/workflows/ci.yml)

> Plateforme collaborative intelligente pour relier étudiants, associations, équipes pédagogiques et partenaires d'un campus universitaire.

## Documentation

- **Wiki produit** : `docs/wiki/index.md`
  - [Contexte produit](docs/wiki/contexte-produit.md)
  - [Fonctionnalités détaillées](docs/wiki/functionalites.md)
  - [Architecture & pile technique](docs/wiki/architecture.md)
- **Spécification exhaustive** : `docs/full-spec.md`

## Périmètre actuel

- Application front (React + Vite) en cours dans `frontend/`.
- Catalogue de composants UI sous `frontend/src/components/ui/`.
- Pages principales dans `frontend/src/pages/`.

## Tests

```bash
cd backend
npm ci
npm test            # tests unitaires (Jest)
npm run test:e2e    # test end-to-end de l'API (Jest + Supertest)
```

## Contribution

1. Mettre à jour le wiki thématique correspondant lors de toute évolution majeure.
2. Documenter les décisions et to-do directement dans les fichiers concernés (section "Points ouverts" ou "Dernière mise à jour").
3. Respecter la confidentialité des données et les exigences RGPD sur l'ensemble des modules.

Dernière mise à jour : 21/10/2025
