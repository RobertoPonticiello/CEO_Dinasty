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
