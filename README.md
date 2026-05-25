# Dynasty CEO

Gioco narrativo dinastico a carte. Local-first, pronto per web, iOS e Android.

## Stack

- Vite + React + TypeScript
- Tailwind CSS (utility) + design system "Vetro" inline
- Zustand (stato globale)
- Dexie.js (save offline in IndexedDB)
- Zod (validazione carte/save)
- Vitest (test del game engine)
- Capacitor (build iOS/Android)
- lucide-react (icone — riserva per future schermate)

## Setup

```bash
npm install
npm run dev        # apre http://localhost:5173
npm test           # esegue i test del motore
npm run build      # build production in dist/
npm run preview    # serve la build
```

## Capacitor (iOS/Android)

```bash
npm run build
npm run cap:add:ios       # solo la prima volta — richiede Xcode su macOS
npm run cap:add:android   # solo la prima volta — richiede Android Studio
npm run cap:sync          # dopo ogni rebuild web
npm run cap:open:ios
npm run cap:open:android
```

I progetti nativi (`/ios`, `/android`) sono in `.gitignore`: vengono generati localmente da `cap add`.

## Backend opzionale (Supabase)

Il gioco funziona **senza** Supabase. Per attivare in futuro cloud save / leaderboard:

1. copia `.env.example` in `.env`
2. compila `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`

Se le variabili sono assenti, `src/services/cloudSync.ts` resta no-op senza rompere l'app.

## Struttura

```
src/
  app/App.tsx                # router minimale single-screen
  game/                      # engine puro (testabile)
    types.ts constants.ts
    cards.ts                 # 40+ carte in italiano
    engine.ts selectors.ts formulas.ts random.ts validation.ts
  store/gameStore.ts         # Zustand
  services/                  # Dexie + cloud opzionale
    db.ts saves.ts cloudSync.ts
  components/
    game/                    # primitives Vetro + Stat/Card/Choice/EventLog
    screens/                 # Start, Game, Succession, GameOver, Victory, Archive
  styles/globals.css
  tests/                     # vitest

legacy/                      # prototipo HTML+JSX originale (per riferimento)
```

## Regole rapide

- 4 stat: salute mentale 0-10, patrimonio 0-100, reputazione 0-10, skills 0-10
- Classi sociali = `floor(patrimonio/10)`, 100 = classe 10
- Cambio classe → +/- 1 reputazione e +/- 1 mente
- Successione: nuovo personaggio con mente 5, skills 0, patrimonio meno costo dinastico, rep che converge a 5
- Game over: stat ≤ 0 oppure età ≥ 100 senza erede
- Vittoria: patrimonio ≥ 100 + rep ≥ 8 + erede esistente

## Cose lasciate fuori dall'MVP

- Login utente (predisposto, no UI)
- Sincronizzazione cloud reale (modulo stub)
- Leaderboard remota
- Analytics
- Editor di carte
- Selezione esplicita del cognome (oggi è random dal pool — facile aggiungere prompt)
- Achievements / unlock
- Audio
- Animazione di transizione tra schermate (oggi cross-fade implicito)
