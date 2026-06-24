# Dynasty CEO — Guida al motore e ai dati delle carte

Questo documento spiega come leggere [`cards_catalog.md`](cards_catalog.md) e come funziona internamente il motore che sceglie le carte da mostrare al giocatore. Riferimento per revisione manuale del bilanciamento.

---

## 1. Variabili di stato del personaggio

In ogni momento il personaggio corrente ha quattro **stat** principali:

| Stat | Scala | Significato |
|---|---|---|
| `mentalHealth` | 0-10 | Salute mentale. A 0 muore di `mental_collapse`. |
| `patrimony` | 0-1.000.000 | Denaro. A 0 muore di `economic_collapse`. **Soft cap a 100:** sopra 100 il valore continua a salire ma per la classe sociale, il peso delle carte e i requisiti vale come 100. |
| `reputation` | 0-10 | Reputazione pubblica. A 0 muore di `social_death`. |
| `skills` | 0-10 | Competenze accumulate. |

Inoltre:
- `age` cresce a ogni carta di un valore pari al `timeYears` della scelta fatta. A 100 anni morte naturale automatica.
- `status` (child, student, unemployed, employee, manager, executive, founder, ceo, investor, public_figure, retired). Filtra quali carte sono eleggibili.
- `flags` array di stringhe persistenti per generazione. Sono il sistema di **memoria narrativa** del gioco.
- `trajectoryScores` 6 valori (founder, corporate, leverage, reputation, ethical, heir). Si accumulano nel tempo.
- `heir.exists` boolean. Determina se la morte porta a successione o estinzione.
- `debt` capitale dovuto. Eroda il patrimonio di -1 per ogni carta giocata mentre `debt > 0`.

### Curva di scaling per gain piccoli (mentalHealth, reputation, skills)

Per evitare snowball a fine partita, i **guadagni ≥ 2** sui valori 0-10 sono smorzati:

| Stat corrente | Fattore applicato al gain |
|---|---|
| 0-3 | 100% |
| 4-5 | 50% |
| 6-7 | 25% |
| 8+ | 10% |

- **Guadagno +1**: SEMPRE applicato fino a stat = 10 (non viene mai cancellato).
- **Penalità (delta negativi)**: applicate sempre al 100%.
- **Patrimony**: nessuna curva di smorzamento, è un numero "reale".

---

## 2. Fasi di vita (`lifePhase`)

Calcolata automaticamente dall'età. Ogni carta può limitare le fasi in cui appare.

| Fase | Età | Note |
|---|---|---|
| `dynastic_childhood` | 0-13 | status iniziale `child`, promosso a `student` a 14 anni. |
| `adolescence` | 14-18 | scuole superiori. |
| `formation` | 19-25 | università e primo lavoro. |
| `building` | 26-40 | costruzione della carriera. |
| `consolidation` | 41-65 | maturità professionale. |
| `legacy` | 66-80 | trasmissione patrimoniale. |
| `decline` | 81-100 | vecchiaia. |

---

## 3. Pipeline di selezione della carta successiva

Ad ogni turno di gioco viene scelta UNA carta dal motore. La pipeline è:

```
1. Trigger forzato: repay-card del debito (se debt > 0 e cardsSinceLastRepayOffer >= 5)
   ├─ se applicabile → ritorna quella carta immediatamente (ignora cooldown e pesatura)
   └─ altrimenti procede al punto 2

2. Per ogni carta del bundle (~540):
   ├─ isCardEligible(card, state):
   │   ├─ lifePhase del personaggio è in `card.lifePhases`?
   │   ├─ `card.statusRequired` contiene il `status` attuale?
   │   └─ `card.requirements` (stat, flag, eredità) sono soddisfatti?
   ├─ passesCooldown(card, state):
   │   ├─ `maxOccurrences`: la carta è già apparsa più di N volte in questa generazione?
   │   └─ `cooldownYears`: sono passati abbastanza anni dall'ultima apparizione?
   ├─ getCardWeight(card, state):
   │   ├─ weightBase
   │   ├─ + somma di weightModifiers che matchano
   │   ├─ + antiSnowballBonus (tag late-game se patrimony alto)
   │   ├─ × ANTI_REPEAT_PENALTY (0.05)^n se la carta è apparsa nella finestra delle ultime 24
   │   └─ + 1 se patrimony ≥ 70 + socialClass ≥ 7 + sourceBlock ≥ 8 (bias high-stake)
   └─ se peso > 0, aggiungi alla lista candidati

3. Estrazione random ponderata fra i candidati (weighted choice).
   └─ se nessun candidato: fast-forward dell'età finché non ne emerge uno o forzato natural_death.
```

### Fallback "schermata nera"

Se per qualche motivo nessuna carta è eleggibile (rare combinazioni di status/età/flag), lo store avanza l'anno di 1 e ritenta. Dopo 120 tentativi forza `gameStatus: 'dying'` con `natural_death` per evitare il blocco dell'UI.

---

## 4. Come leggere il catalogo

Ogni carta in [`cards_catalog.md`](cards_catalog.md) è documentata con questo schema:

### Intestazione

```
### `ID_carta` — Titolo
**Speaker** *(Ruolo)*    ← opzionale, se presente
> testo narrativo della carta
```

### Tabella metadati

| Campo | Significato |
|---|---|
| **Fasi di vita** | Fasi in cui la carta può apparire. `*qualsiasi*` = nessun filtro. |
| **Status richiesto** | Lista dei `CharacterStatus` accettati. |
| **Requisiti** | Vincoli su età/stat/flag/eredità. Devono essere TUTTI soddisfatti perché la carta sia eleggibile. |
| **Peso pesca** | `base N · +X se condizione · ...` — più alto = più probabile. |
| **Limiti** | cooldown (anni minimi fra apparizioni) · max occorrenze per generazione · priorità (A=alta, B=media, C=bassa, indicativa per il design). |
| **Tag** | Etichette tematiche, usate per anti-snowball e categorizzazione. |
| **Storyline** | Raggruppamento narrativo (es. `arc_cofounder`). |

### Scelte (sempre 2: A a sinistra, B a destra)

Ogni scelta è una sezione con:

| Campo | Significato |
|---|---|
| **Effetti diretti** | Delta sulle stat, sempre applicati (con la curva di smorzamento per ≥2). Formato `+1M -3P +2S 1y` = +1 mentale, -3 patrimonio, +2 skill, 1 anno trascorso. |
| **Flag accesi** | Flag aggiunti allo stato. Persistono fino alla fine della generazione. |
| **Flag spenti** | Flag rimossi (alcune carte permettono di "redimersi"). |
| **Traiettorie** | Modifica ai 6 trajectoryScores. |
| **Nuovo status** | Cambio di `CharacterStatus` (es. da `manager` a `unemployed`). |
| **Genera erede** | Se "SÌ", crea l'erede salvando l'età attuale come `bornAtParentAge`. |
| **Success check** | Se presente, la scelta è probabilistica. `base N%` è la chance effettiva (baseChance - difficulty). `mod stat:` chiamato dal sistema con il valore della stat moltiplicato per il modifier. `mod flag:` chiamato se il flag è presente. Il risultato viene clampato fra `min%` e `max%`. |
| **↳ Se riesce** | Effetti aggiuntivi in caso di successo del roll. |
| **↳ Se fallisce** | Effetti aggiuntivi in caso di fallimento del roll. |
| **Feedback educativo** | Tooltip-insight mostrato dopo la scelta (icona lampadina nel footer). |

### Convenzioni nel testo

- `+1M` = +1 mentalHealth, `-3P` = -3 patrimony, `+2S` = +2 skills, `+1R` = +1 reputation
- `1y` = 1 anno, `6m` = 6 mesi (timeYears < 1)
- `—` = nessun valore impostato
- `*qualsiasi*` = nessun vincolo
- `∞` = nessun limite (per maxOccurrences)

---

## 5. Sistema dei flag

I flag sono il **cuore narrativo** del gioco: stringhe che vengono accese dalle scelte e che condizionano altre carte molto più avanti nella partita.

### Cicli di vita dei flag

- **Accesi** da `flags.add` o `flagsAdd` di una scelta.
- **Spenti** da `flags.remove` o `flagsRemove` (raro, usato per redenzioni).
- **Persistono** per tutta la generazione corrente.
- **Resettati** alla successione: l'erede parte con `flags: []`.

### Famiglie di flag rilevanti

| Categoria | Esempi | Effetto |
|---|---|---|
| **Emblemi** | `emblem_indebted`, `emblem_maturity` | Visibili nell'header UI come badge. Sbloccano funzionalità (es. `emblem_maturity` mostra i numeri sulle stat). |
| **Debito** | `education_debt`, `leverage_taken`, ... | Triggerano accumulo di `debt` (vedi `DEBT_FLAG_AMOUNTS`). |
| **Repay** | `debt_repay_full`, `debt_repay_partial`, `debt_repay_minimal` | Riducono `debt`. |
| **Callback narrativi** | `helped_unlucky_kid`, `met_train_stranger`, `backed_ex_cofounder`, ... | Sbloccano carte successive che riprendono il personaggio o la situazione. |
| **Stati medici/personali** | `burnout_risk`, `health_warning_ignored`, `has_affair` | Aumentano il peso di carte avverse o gating su drammi. |
| **Strategici** | `startup_founded`, `controlled_narrative`, `family_board`, ... | Tracciano traiettoria di carriera, condizionano altri segmenti. |

### Convenzioni di naming

- `verbo_oggetto`: `bought_childhood_home`, `refused_political_donor`
- `aggettivo_personaggio`: `disciplined_founder`, `aggressive_capital`
- `evento_done`: `acquihire_done`, `exit_done`
- `emblem_X`: emblemi visivi (badge UI)

---

## 6. Vita, morte, successione

### Morte
Quattro cause possibili (`ExitReason`):
- `mental_collapse` → mentalHealth ≤ 0
- `economic_collapse` → patrimony ≤ 0
- `social_death` → reputation ≤ 0
- `natural_death` → età ≥ 100 OPPURE chance crescente dopo i 70

Le chance di morte naturale dopo i 70 sono:
- 70-79: 5% / anno
- 80-89: 12% / anno
- 90-99: 25% / anno
- ≥100: 100%

### Sequenza di fine vita

```
[stato: playing]
    ↓ stat va a 0 oppure rolling natural_death
[stato: dying]                ← DeathScreen swipeable
    ↓ swipe destro
    ├─ con erede:    [stato: succession] → SuccessionScreen → torna a playing (gen +1)
    └─ senza erede:  [stato: game_over]  → archivia run → nuova partita
```

### Cosa eredita l'erede

| Campo | Valore alla successione |
|---|---|
| `age` | `(età alla morte) - bornAtParentAge` (l'erede ha l'età "anagrafica") |
| `mentalHealth` | **8** (fresco, margine di sicurezza per fase building aggressiva) |
| `patrimony` | `heirPatrimonyAfterSuccession(patrimony_genitore)` (taglio successorio in base alla classe sociale) |
| `reputation` | `heirReputationAfterSuccession(rep_genitore)` (converge verso 5) |
| `skills` | **0** (sempre da costruire) |
| `status` | dipende dall'età: <14 child · <19 student · <26 unemployed · <65 employee · 65+ retired |
| `flags` | **[]** (azzerati) |
| `trajectoryScores` | tutti a 0 |
| `debt` | 0 (gli eredi non ereditano il debito) |
| `cardHistory` | preservato (per anti-repeat cross-generazione) |
| `runStats` | preservato e aggiornato |

### Vittoria

**Il gioco non finisce mai per vittoria.** La dinastia prosegue all'infinito finché qualcuno non muore senza eredi. (Le costanti `VICTORY_THRESHOLDS` e `VICTORY_FLAG` esistono nel codice ma non sono più usate; restano per compatibilità con i save vecchi).

---

## 7. UI e UX

- **Swipe binario**: ogni carta ha esattamente 2 scelte (A a sinistra, B a destra). Carte con 3+ scelte sono vietate (un test guard-rail lo verifica al deploy).
- **Etichette di scelta**: appaiono come stampigliature in alto durante lo swipe (stile Tinder).
- **Indicatori di impatto** (pill colorate): si illuminano quando trascini la card per anticipare quali stat verranno toccate.
- **Numeri stat**: nascosti di default. Si sbloccano con l'emblema **Maturità** (skills > 7 OR età ≥ 50).
- **Frecce direzionali (↑/↓)** sulle pill: anch'esse sbloccate dalla Maturità. Senza, l'utente vede *quale* stat è impattata ma non *in che modo*.
- **Lampadina nel footer**: si accende se l'ultima scelta ha sbloccato un educationalFeedback. Tap per leggerlo.
- **Tempo (⏳)**: sempre visibile, mostra quanti anni costa la scelta.

---

## 8. File JSON dei pack

I pack sono in `src/content/`:

| File | Contenuto |
|---|---|
| `dynasty_ceo_content_packs_01_10_normalized.json` | Bundle ufficiale, blocchi 01-10. ~355 carte, copre tutte le fasi e gli archetipi di carriera. |
| `dynasty_ceo_block_11_extensions.json` | Sistema debito + callback narrativi base. |
| `dynasty_ceo_block_12_encounters.json` | NPC ricorrenti (duchessa, primo amore, mentore svizzero, ecc.) con catene di flag per costruire relazioni romantiche/professionali. |
| `dynasty_ceo_block_13_variety.json` | Slice of life: hobby, viaggi, salute, amicizie tardive. |
| `dynasty_ceo_block_14_bonus_callbacks.json` | 17 bonus pesati sul contesto (burnout warning, market crash tip, ecc.). |
| `dynasty_ceo_block_15_bonus_extended.json` | 20 bonus su tutte le fasi con bivi morali. |
| `dynasty_ceo_block_16_variety_xl.json` | 31 carte distribuite su tutte le fasi per rompere la saturazione. |
| `dynasty_ceo_block_17_childhood_bonus.json` | 18 carte d'infanzia (la fase più trascurata pre-pack) + 14 bonus per altre fasi. |
| `dynasty_ceo_block_18_adolescence_decline_bonus.json` | 12 adolescenza + 7 declino + 15 bonus rari. |
| `dynasty_ceo_block_19_narrative_arcs.json` | 25 archi narrativi a 2-3 atti che danno seguito ai flag piantati nei pack bonus. |

Per aggiungere un nuovo pack: 1) crea il JSON in `src/content/`, 2) importalo in `src/game/contentLoader.ts`, 3) aggiungilo all'array `RAW_PACKS`.

---

## 9. Test guard-rail

Tre test in `src/tests/` proteggono il contenuto:

1. **contentSchema.test.ts**: tutte le carte di tutti i pack devono parsare con lo schema Zod canonical-1.0.0.
2. **contentSchema.test.ts**: tutte le carte devono avere **esattamente 2 scelte** (gameplay swipe-only).
3. **choiceResolver.test.ts**: la condizione di vittoria non scatta mai (il gioco prosegue all'infinito).

Se rompi una di queste invarianti, i test falliscono prima del build.
