# Claude Code — Integrazione Content Pack Dynasty CEO 01-07

Integra i content pack JSON di Dynasty CEO nel motore carte esistente. Questa versione include anche il Blocco 7 — Costruttore Etico.

## Nuove logiche da supportare

- Trajectory `ethical` come realtà emergente, non modalità selezionabile.
- Carte che premiano o penalizzano scelte sostenibili tramite flag come `trusted_brand`, `patient_capital`, `benefit_company`, `stakeholder_board`, `mission_drift`, `internal_accountability`.
- Carte etiche possono apparire come storyline primaria o secondaria accanto a founder, corporate, reputation, debt, heir.
- Il motore deve aumentare il peso delle carte con pool/tag `ethical` quando `trajectoryScores.ethical >= 4`, e ancora di più sopra 8.
- Alcune carte riducono crescita immediata ma aumentano reputazione, salute mentale, governance o protezione futura. Non trattarle come scelte deboli: sono tradeoff intenzionali.

## Requisiti tecnici

1. Carica tutti i content pack JSON da una directory `src/content/packs`.
2. Valida con Zod schema coerente con campi: id, title, pool, storyline, beat, tags, lifePhases, statusRequired, requirements, weightBase, weightModifiers, cooldownYears, maxOccurrences, priority, text, choices, educationalConcepts.
3. Supporta `weightModifiers` di tipo `trajectory`, `flag`, `stat`. Se `add` è negativo, riduci il peso ma non sotto 0.
4. Supporta `requirements` booleani come `hasHeir`.
5. Supporta `statusTransition` nelle scelte.
6. Applica `effects`, `flagsAdd`, `trajectoryEffects`, `educationalFeedback` dopo ogni scelta.
7. Usa cooldown, maxOccurrences e history per evitare ripetizione.
8. Mostra feedback educativo breve solo dopo scelte con `educationalFeedback`, possibilmente in un toast/drawer non invasivo.
9. Aggiorna la UI con preview qualitativa, non solo numeri.

## Nota di design

Il Blocco 7 insegna che la crescita sostenibile ha costi reali ma può produrre fiducia, resilienza e protezione reputazionale. Non deve diventare moralismo: le scelte etiche devono avere costi e rischi, mentre le scelte aggressive devono restare tentanti.

## Test minimi da aggiungere

- Una carta ethical aumenta di peso se `trajectoryScores.ethical` è alto.
- `mission_drift` aumenta peso delle carte di crisi etica.
- `trusted_brand` aumenta peso delle carte reward/community.
- Una scelta con `trajectoryEffects.ethical` aggiorna correttamente lo score.
- Una scelta che aggiunge `benefit_company` o `stakeholder_board` influenza carte successive.


---

# Aggiornamento v8 — Blocco 8 Crisis Systems

Integra anche `dynasty_ceo_content_pack_block_08_crisis_systems.json` o il combinato `dynasty_ceo_content_packs_01_08_combined.json`.

## Nuova logica trasversale: crisi prima del collasso

Il Blocco 8 contiene carte ad alta priorita per gestire stati critici di salute mentale, patrimonio e reputazione. Il motore deve aumentare fortemente il peso delle carte `pool: crisis` quando:

```text
mentalHealth <= 1 -> crisi mentale
patrimony <= 5 -> crisi economica
reputation <= 1 -> crisi reputazionale
```

Quando una di queste soglie e attiva, la selezione carte deve rispettare questa priorita:

```text
1. Uscita/collasso se variabile <= 0
2. Carte crisis con requisiti compatibili
3. Carte di recovery/intervention
4. Beat storyline attiva
5. Carte ordinarie
```

## Supporto nuovi requisiti

Assicurati che il parser supporti questi campi gia presenti nei pack:

- `maxMentalHealth`
- `maxPatrimony`
- `maxReputation`
- `minReputation`
- `minPatrimony`
- `hasHeir`
- `anyFlags`
- `flagsAdd`
- `flagsRemove`
- `successCheck`
- `successEffects`
- `failureEffects`

## Regola importante

Le carte crisi non devono essere soluzioni gratuite. Devono salvare la run ma imporre tradeoff: perdita di patrimonio, reputazione, tempo, status, controllo o opportunita future.

## Event log

Quando una carta crisi viene risolta, salva nel log:

- tipo crisi: mentale/economica/reputazionale
- scelta presa
- variabile salvata
- costo pagato
- eventuale flag di recovery (`recovered_from_crisis`, `near_default_history`, `social_death_near_miss`, ecc.)

## Achievement suggeriti

Aggiungi supporto opzionale per badge:

- `Antifragile`: sopravvivi a una crisi e ottieni `personal_risk_rules`
- `Quasi default`: ottieni `near_default_history` ma non collassi
- `Ritorno pubblico`: ottieni `social_death_near_miss` e poi `reputation_rebuilt`
- `Salute prima`: ottieni `mental_health_plan` prima del collasso

## Test aggiuntivi

Aggiungi test Vitest per:

1. Le carte crisi pesano di piu quando una variabile e critica.
2. `maxMentalHealth`, `maxPatrimony`, `maxReputation` filtrano correttamente.
3. Le carte con `hasHeir: true` appaiono solo se esiste un erede.
4. `successCheck` applica correttamente success/failure effects.
5. Una scelta con `flagsRemove` rimuove i flag indicati.
6. Le carte crisis non ignorano cooldown e maxOccurrences.


---

# Aggiornamento Blocco 9 — Famiglia, Erede e Successione

Integra anche il file `dynasty_ceo_content_pack_block_09_family_heir_succession.json` oppure il combinato `dynasty_ceo_content_packs_01_09_combined.json`.

## Nuove logiche richieste

1. Le carte del Blocco 9 devono avere peso maggiore quando:
   - `hasHeir = false` e `age >= 45`;
   - `hasHeir = true` e `age >= 50`;
   - `patrimony >= 50`;
   - `lifePhase` è `consolidation`, `legacy` o `decline`;
   - sono presenti flag come `succession_ignored`, `family_neglected`, `spoiled_heir`, `multiple_heirs`, `late_heir`.

2. Il motore deve trattare questi flag come ad alta importanza dinastica:
   - `has_heir`
   - `heir_prepared`
   - `spoiled_heir`
   - `late_heir`
   - `succession_planned`
   - `succession_structured`
   - `family_governance`
   - `successor_named`
   - `smooth_transition`
   - `dynasty_institutionalized`

3. Quando una scelta aggiunge `has_heir`, aggiorna anche lo stato strutturato dell'erede:

```ts
heir.exists = true
heir.bornAtParentAge = currentAge
```

Se la scelta contiene `late_heir`, conserva il flag per aumentare le carte di rischio successorio e la probabilità di erede giovane alla successione.

4. Alla morte/uscita del personaggio, calcola:

```ts
heirAge = parentAgeAtExit - heir.bornAtParentAge
```

Poi applica la successione esistente.

5. I flag di pianificazione devono modificare il costo successione:

```ts
if flags include succession_structured or succession_cost_reduced: reduce succession cost by 5, min 0
if flags include succession_ignored or succession_conflict_risk: increase succession cost by 5
if flags include illiquid_inheritance and not succession_liquidity_ready: increase succession cost by 5
if flags include family_governance: reduce risk of post-succession negative cards
```

6. Le carte con tag `succession` devono diventare prioritarie in `legacy` e `decline`, ma non devono sostituire completamente crisi urgenti. Ordine priorità:
   - uscita/morte;
   - crisi critica;
   - successione urgente;
   - storyline attiva;
   - vita ordinaria.

7. Aggiorna i test Vitest con casi per:
   - nascita erede e `bornAtParentAge`;
   - erede nato tardi;
   - calcolo `heirAge`;
   - riduzione costo successione con `succession_structured`;
   - aumento costo successione con `succession_ignored`;
   - game over se non esiste erede;
   - successione se esiste erede;
   - vittoria con `dynasty_institutionalized`, patrimonio alto, reputazione alta ed erede presente.
