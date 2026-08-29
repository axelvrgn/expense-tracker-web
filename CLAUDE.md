# expense-tracker-web

Suivi de dépenses quotidiennes — MVP web (React + Vite), avant portage iOS
SwiftUI éventuel.

## Environnement de dev

- Pas de Node/npm installés en local sur cette machine → toujours passer par
  Docker, jamais suggérer `npm install`/`npm run dev` en direct :
  `docker compose up --build` (hot-reload actif via volume monté)
- Build de prod (nginx, sans Node dans l'image finale) :
  `docker build -f Dockerfile.prod -t expense-tracker-web:prod .`
- `vite.config.js` a `server.host: true` pour écouter sur `0.0.0.0` — requis
  pour que le serveur soit accessible depuis l'hôte quand il tourne dans
  Docker. Ne pas retirer cette option.

## Décisions d'architecture à respecter

- Persistance : `localStorage` uniquement pour l'instant, aucun backend
  branché. Un backend séparé (Node/Express + PostgreSQL, autre repo :
  `expense-tracker-backend`) existe avec le même modèle de données mais n'est
  pas encore connecté — ne pas y faire d'appels réseau sans que ce soit
  explicitement demandé.
- Catégories fixes, pas de gestion custom : `alimentation`, `transport`,
  `logement`, `loisirs`, `sante`, `shopping`, `abonnements`, `autre`. Si une
  catégorie est ajoutée/modifiée, garder l'alignement avec l'enum équivalent
  côté backend.
- Styles en objets JS (`src/styles/tokens.js`), pas de CSS Modules ni de
  Tailwind — convention du projet à suivre pour tout nouveau composant.

## Contrainte dev

Espace disque limité sur la machine de dev. Ne pas proposer d'installer des
toolchains lourdes en local (Xcode, etc.) — tout doit pouvoir tourner via
Docker ou des outils légers.
