# Image de développement : installe les dépendances et lance le serveur Vite
# avec hot-reload. Le code source est monté en volume (voir docker-compose.yml),
# donc cette image n'a pas besoin d'être reconstruite à chaque modification.

FROM node:24-alpine

WORKDIR /app

# Copié séparément pour profiter du cache Docker : si package.json ne change
# pas, npm install n'est pas relancé à chaque build.
COPY package.json package-lock.json* ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]
