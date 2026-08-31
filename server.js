/* ============================================================================
   SERVER DI PRODUZIONE — Express
   ----------------------------------------------------------------------------
   L'applicazione «Bilancio pro-forma e valutazione DCF» è un bundle già
   compilato e autonomo (React incluso) che vive per intero in
   public/index.html: non esiste una fase di build e non c'è nessuna chiamata
   di rete verso servizi esterni. Il server si limita quindi a due cose:

     1. servire la cartella public/ come sito statico;
     2. esporre GET /api/health per l'healthcheck di Railway.

   Ogni percorso non corrispondente a un file restituisce index.html, così la
   navigazione interna dell'applicazione continua a funzionare anche su
   ricaricamento della pagina.
   ========================================================================== */

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/health", (_req, res) => res.json({ ok: true }));

/* ---------------------------------------------------------------------------
   File statici + fallback
   ------------------------------------------------------------------------ */
const PUBBLICA = path.join(__dirname, "public");

app.use(
  express.static(PUBBLICA, {
    index: "index.html",
    /* Il bundle è un unico file: si preferisce una cache breve, così un nuovo
       deploy è visibile senza svuotare la cache del browser. */
    maxAge: "5m",
  })
);

app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ errore: "Endpoint non trovato" });
  res.sendFile(path.join(PUBBLICA, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server in ascolto sulla porta ${PORT}`);
});
