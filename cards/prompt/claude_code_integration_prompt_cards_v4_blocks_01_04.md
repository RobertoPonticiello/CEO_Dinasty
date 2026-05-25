# Prompt Claude Code — Integrazione Content Pack Dynasty CEO Blocchi 01-04

Parti dal codice dell'app esistente e integra i content pack JSON di Dynasty CEO. Ora i blocchi disponibili sono:

- Blocco 1: Foundation / origine e formazione
- Blocco 2: Founder Ossessivo
- Blocco 3: Scalatore Corporate
- Blocco 4: Impero a Debito

Usa il file combinato `dynasty_ceo_content_packs_01_04_combined.json` oppure importa i singoli content pack separatamente.

## Obiettivo

Collegare le schede al motore di gioco con pesca randomica ponderata, requisiti duri, modificatori di peso, cooldown, maxOccurrences, flag, status transition, effetti numerici, successCheck e feedback educativo.

## Nuove regole specifiche del Blocco 4

Il Blocco 4 introduce gestione patrimoniale tramite debito e leva finanziaria. Il motore deve supportare:

- flag di debito: `credit_line`, `leveraged`, `mortgage`, `overleveraged`, `bridge_loan`, `default_warning`, `personal_guarantee`;
- flag di liquidità: `liquidity_buffer`, `illiquidity_risk`, `emergency_fund`;
- flag di asset: `first_property`, `second_property`, `asset_illiquid`, `cashflow_positive`, `wealth_concentrated`;
- shock: tassi in aumento, mercato in discesa, cigno nero, banca che chiede garanzie;
- recovery: `deleveraging_plan`, `debt_restructured`, `credit_repaired`, `debt_wisdom`;
- successione con debiti: `heir_inherits_complex_debt`, `debt_map_prepared`, `heir_financially_trained`.

## Interpretazione gameplay

Il debito non deve essere trattato come malus automatico. Deve essere un acceleratore:

```text
Debito + cash flow positivo + liquidità = crescita sostenibile
Debito + illiquidità + tassi + salute mentale bassa = fragilità / collasso
```

Aumenta il peso delle carte del blocco 4 quando:

- `trajectoryScores.leverage` è alto;
- il personaggio ha `credit_line`, `mortgage`, `overleveraged`, `asset_illiquid`;
- patrimonio >= 20;
- status è `investor`, `ceo`, `founder`, `manager`;
- fase vita è `building`, `consolidation`, `legacy`.

Aumenta molto il peso delle carte crisi se:

- `overleveraged` è presente;
- `cashflow_pressure` è presente;
- `variable_rate_exposure` è presente;
- patrimonio <= 15;
- salute mentale <= 3;
- reputazione <= 3.

## Success check

Le scelte con `successCheck` devono usare la formula già definita:

```text
chance = baseChance + skills * skillMultiplier + reputation * reputationMultiplier + socialClass * socialClassMultiplier - difficulty + flagBonuses
```

Clamp tra 5 e 95.

## Requisiti

Supporta nei requisiti almeno:

- `minPatrimony`, `maxPatrimony`
- `minReputation`, `maxReputation`
- `minSkills`, `maxSkills`
- `requiredFlags`
- `requiredFlagsAny`
- `blockedFlags`

## Effetti

Ogni scelta può applicare:

- effetti su stats: patrimony, mentalHealth, reputation, skills, timeYears
- `flagsAdd`
- `flagsRemove`
- `trajectoryEffects`
- `statusTransition`
- `successEffects` / `failureEffects`

## UI

Mostra i preview qualitativi già inclusi nelle carte. Non mostrare necessariamente i numeri precisi prima della scelta. Dopo la scelta, puoi mostrare log sintetico con effetti effettivi e feedback educativo.

## Test richiesti

Aggiungi test per:

1. import corretto dei 4 pack;
2. nessun ID carta duplicato;
3. carte debt non appaiono senza requisiti minimi;
4. `overleveraged` aumenta peso di carte crisi debito;
5. `liquidity_buffer` migliora success chance su shock di mercato;
6. `default_warning` può portare a default/collasso se patrimonio basso;
7. statusTransition verso `investor` da carta `debt_from_employee_to_investor_01`;
8. successCheck con flagBonuses positivi e negativi;
9. cooldown impedisce ripetizione troppo ravvicinata;
10. educationalFeedback viene salvato nel log eventi dopo la scelta.

## Nota di design

Non trasformare il gioco in una dashboard finanziaria. Le carte del debito devono restare narrative, con scelte semplici ma conseguenze sistemiche. Il giocatore deve imparare liquidità, leva, tassi, garanzie e cash flow attraverso eventi, non lezioni lunghe.
