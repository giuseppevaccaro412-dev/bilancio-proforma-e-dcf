# ============================================================================
#  Build deterministica per Railway.
#  L'applicazione è un bundle già compilato: non esiste una fase di build del
#  frontend, si installa soltanto Express e si avvia il server.
# ============================================================================
FROM node:20-slim

WORKDIR /app

# 1) Dipendenze — si usa `npm install` e non `npm ci`: quest'ultimo cancella
#    l'intera cartella node_modules e su Railway va in conflitto con la cache
#    montata su /app/node_modules/.cache (errore EBUSY, exit code 240).
COPY package.json package-lock.json* ./
RUN npm install --omit=dev --no-audit --no-fund

# 2) Codice applicativo
COPY . .

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "server.js"]
