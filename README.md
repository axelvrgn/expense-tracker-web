# Expense Tracker — Web MVP

Application web (React + Vite) de suivi de dépenses quotidiennes. MVP centré sur la saisie rapide.

## Stack

- React 18 + Vite
- Persistance : `localStorage` du navigateur (aucun serveur requis pour l'instant)

## Fonctionnalités du MVP

- Ajouter une dépense en un clic (montant, catégorie, note optionnelle)
- Total du mois en cours, mis à jour en temps réel
- Liste des dépenses groupées par jour (Aujourd'hui / Hier / date)
- Suppression d'une dépense
- Les données persistent entre les sessions (stockées dans le navigateur), mais **restent propres à cet appareil/navigateur** — pas de synchronisation entre appareils pour l'instant.

## Installation

### Option A — avec Docker (aucun besoin de Node/npm en local)

```bash
cd expense-tracker-web
docker compose up --build
```

L'app est alors disponible sur `http://localhost:5173`, avec le hot-reload actif : les modifications du code source sur ta machine sont reflétées automatiquement dans le conteneur.

Pour l'arrêter : `Ctrl+C`, puis `docker compose down`.

Sans docker-compose, en Docker "brut" :

```bash
docker build -t expense-tracker-web .
docker run -p 5173:5173 -v "$(pwd)":/app -v /app/node_modules expense-tracker-web
```

**Build de production (optionnel)** — fichiers statiques servis par nginx, sans Node dans l'image finale :

```bash
docker build -f Dockerfile.prod -t expense-tracker-web:prod .
docker run -p 8080:80 expense-tracker-web:prod
```

### Option B — avec Node/npm installés en local

```bash
cd expense-tracker-web
npm install
npm run dev
```

L'app est alors disponible sur `http://localhost:5173`.

## Structure du projet

```
src/
  data/categories.js       catégories fixes (id, label, couleur)
  utils/format.js          formatage montants/dates, regroupement par jour
  hooks/useExpenses.js      état + persistance localStorage
  components/
    ExpenseForm.jsx         formulaire de saisie rapide
    ExpenseList.jsx          liste groupée par jour
  App.jsx                    assemble le total du mois + formulaire + liste
  main.jsx                   point d'entrée React
```

## Prochaines étapes possibles

- Brancher le backend Node.js déjà créé (`expense-tracker-backend`) pour synchroniser entre appareils
- Édition d'une dépense existante
- Budgets par catégorie, graphiques, détection de dépenses récurrentes
- Portage en app iOS (SwiftUI) une fois le comportement validé ici
