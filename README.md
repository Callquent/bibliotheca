<p align="center"><img src="public/logo.svg" width="96" alt="Logo Bibliotheca"></p>

# Bibliotheca

**Vos livres à lire et vos films à voir.**

## Fonctionnalités

- Listes « à faire » et terminées pour les livres et les films.
- Ajout, recherche et tri.
- Affiches et réalisateurs des films avec une clé TMDB facultative.

## Aperçu

*Captures réalisées avec des données de démonstration.*

### Ma médiathèque

![Ma médiathèque](docs/captures/accueil.png)

### Livres

![Livres](docs/captures/livres.png)

### Films

![Films](docs/captures/films.png)

### Réglages

![Réglages](docs/captures/reglages.png)

### Sur téléphone

<p align="center"><img src="docs/captures/mobile.png" width="300" alt="Bibliotheca sur téléphone"></p>

## Démarrage

```bash
npm install
npx prisma db push
npm run dev
```

| Commande | Action |
| --- | --- |
| `npm run dev` | `next dev` |
| `npm run build` | `next build` |
| `npm run start` | `next start` |
| `npm run postinstall` | `prisma generate` |

## Documentation technique

Next.js 15 + Prisma (SQLite) + Bootstrap 5.

### Installation

```bash
npm install
npx prisma migrate dev --name init
npm run dev
```

Application sur http://localhost:3000
Base de données : `prisma/dev.db` (visualisable avec `npx prisma studio`).
