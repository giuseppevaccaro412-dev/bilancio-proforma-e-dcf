# Bilancio pro-forma e valutazione DCF

Analisi prospettica e valutazione del capitale economico: ingestione dei file
prodotti dai moduli a monte (riclassificazione SP, CE, rendiconto finanziario,
qualità del bilancio, sintesi redditività/solvibilità), previsione delle vendite,
assumption, bilancio pro-forma, valutazione DCF *asset side* ed *equity side* con
quadratura e valore terminale a crescita vincolata.

L'applicazione è un **bundle già compilato e autonomo** (React incluso nel file):
non esiste una fase di build del frontend e non c'è alcuna chiamata verso servizi
esterni — tutti i calcoli avvengono nel browser. Il progetto aggiunge soltanto un
piccolo server Express che serve la pagina ed espone l'healthcheck richiesto da
Railway.

---

## Deploy su Railway (dalla dashboard, senza CLI)

1. Scompatta lo zip e carica **questa cartella** in un repository GitHub
   (una cartella = un servizio Railway).
2. Su [railway.app](https://railway.app) → **New Project** → *Deploy from GitHub
   repo* → seleziona il repository.
3. Railway legge `railway.json` e costruisce l'immagine con il **Dockerfile**
   incluso (`npm install` → `node server.js`). Non serve impostare nulla a mano:
   né Build Command né Start Command.
4. **Variables**: nessuna variabile obbligatoria. `PORT` la imposta Railway da
   sé e il server la legge automaticamente.
5. **Settings → Networking → Generate Domain** per ottenere l'indirizzo pubblico.

### Deploy con la CLI (alternativa)

```bash
npm i -g @railway/cli
railway login
railway init
railway up
railway domain
```

---

## Esecuzione in locale

```bash
npm install
npm start        # http://localhost:3000
```

---

## Endpoint del server

| Metodo | Percorso      | Descrizione |
|--------|---------------|-------------|
| GET    | `/api/health` | stato del servizio (healthcheck di Railway) |
| GET    | `/*`          | file statici da `public/`, con fallback su `index.html` |

---

## Struttura

```
bilancio-proforma-dcf/
├── Dockerfile            build usata da Railway
├── package.json
├── package-lock.json
├── railway.json          configurazione build/avvio per Railway
├── nixpacks.toml         usata solo se si sceglie il builder Nixpacks
├── server.js             Express: file statici + /api/health
├── .env.example
└── public/
    └── index.html        l'applicazione completa (React già compilato)
```

## Aggiornare l'applicazione

Il contenuto applicativo è tutto in `public/index.html`. Per pubblicare una
nuova versione basta sostituire quel file e rifare il deploy: nient'altro nel
progetto va toccato.

---

## Risoluzione dei problemi

### La pagina resta bianca

Verifica nei log che compaia `Server in ascolto sulla porta …` e apri
`/api/health`: deve rispondere `{"ok":true}`. Se risponde ma la pagina è vuota,
controlla che `public/index.html` sia stato effettivamente incluso nel
repository (non deve finire in `.gitignore`).

### Railway non trova il comando di avvio

Il progetto non ha una fase di build del frontend. Su **Settings → Build** il
*Build Command* deve restare **vuoto**; lo *Start Command*, se impostato, deve
essere `node server.js`.
