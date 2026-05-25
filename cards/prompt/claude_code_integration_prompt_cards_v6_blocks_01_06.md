# Claude Code — Integrazione Content Packs Dynasty CEO v6

Parti dal codice dell'app già esistente e integra i content pack JSON fino al Blocco 6.

## File contenuti da importare

- `dynasty_ceo_content_pack_block_01.json`
- `dynasty_ceo_content_pack_block_02_founder.json`
- `dynasty_ceo_content_pack_block_03_corporate.json`
- `dynasty_ceo_content_pack_block_04_debt_empire.json`
- `dynasty_ceo_content_pack_block_05_reputation_as_capital.json`
- `dynasty_ceo_content_pack_block_06_wealthy_heir_incompetent.json`

In alternativa puoi usare direttamente:
- `dynasty_ceo_content_packs_01_06_combined.json`

## Nuova storyline introdotta

Il Blocco 6 introduce `wealthy_heir_incompetent`.

Questa storyline NON deve essere una modalità selezionabile. Deve emergere quando il personaggio ha:
- patrimonio alto, indicativamente `patrimony >= 60`
- skills basse, indicativamente `skills <= 3`
- successione recente o status da erede implicito
- flag come `succession_recent`, `wealthy_heir_identity`, `asset_map_requested`, `passive_heir`, `unprepared_successor`

## Regole specifiche da supportare

### 1. Requisiti per carte da erede ricco
Supporta questi requisiti già presenti nei JSON:

- `minPatrimony`
- `maxPatrimony`
- `minSkills`
- `maxSkills`
- `minReputation`
- `requiredFlags`
- `requiredFlagsAny`

Se `requiredFlagsAny` è presente, basta che almeno un flag sia presente.

### 2. Pesi morbidi
Continua a supportare `weightModifiers` con:
- `type: "flag"`
- `type: "stat"`
- `type: "trajectory"`

Il Blocco 6 usa spesso modificatori su:
- `passive_heir`
- `unprepared_successor`
- `asset_map_requested`
- `headline_wealth_focus`
- `family_board`
- `earned_competence`
- `wealth_concentrated`

### 3. Erede ricco come traiettoria emergente
Aggiorna la logica dei trajectory score:

- scelte che consumano capitale senza competenza aumentano `heir`
- scelte che introducono governance, studio e steward mindset aumentano `ethical`
- scelte che usano credito familiare aumentano `leverage`
- scelte che finanziano startup familiari aumentano `founder`
- scelte pubbliche aumentano `reputation`

### 4. Status transition
Alcune carte del Blocco 6 possono trasformare il personaggio:
- `heir_name_funded_startup_01` può portare a `statusTransition: "founder"`

Supporta `statusTransition` su ogni choice.

### 5. Success check
Alcune scelte del Blocco 6 usano `successCheck`, `successEffects`, `failureEffects`.
Applica la stessa formula già usata nei blocchi precedenti:

```ts
chance =
  baseChance
  + skills * skillMultiplier
  + reputation * reputationMultiplier
  + socialClass * socialClassMultiplier
  - difficulty
```

Clamp tra 5 e 95.

### 6. Nuovi concetti educativi
Aggiungi al dizionario concetti:
- inherited_wealth
- illiquidity
- wealth_structure
- advisor_risk
- governance
- stewardship
- privilege_trap
- concentration_risk
- succession_conflict
- family_governance
- capital_allocation
- wealth_preservation

Il feedback educativo deve restare breve e contestuale, mostrato dopo la scelta quando presente.

### 7. Anti-ripetizione
Rispetta:
- `cooldownYears`
- `maxOccurrences`
- penalità per tag apparsi troppo spesso negli ultimi eventi

Le carte di stile/lifestyle del Blocco 6 non devono comparire troppe volte di seguito.

### 8. Interazioni con altri blocchi
Il Blocco 6 deve collegarsi a:

- Blocco 2 Founder tramite `family_funded_startup`, `startup_founded`, `founder`
- Blocco 4 Debt tramite `family_credit_line`, `leveraged`
- Blocco 5 Reputation tramite `heir_public_role`, `dynasty_respected`, `vanity_philanthropy`
- Blocco 9 futuro Successione tramite `succession_culture`, `heir_prepared`, `next_heir_financial_training`
- Blocco 10 futuro Family Office tramite `family_office`, `institutionalized_wealth`

## Test da aggiungere

Aggiungi test per:
1. Una carta con `requiredFlagsAny` appare se almeno un flag è presente.
2. Un erede con patrimonio alto e skills basse vede aumentare il peso delle carte `wealthy_heir_incompetent`.
3. `statusTransition` porta correttamente da employee/student/investor a founder.
4. Le scelte con `successCheck` applicano success/failure effects.
5. `maxOccurrences` blocca carte lifestyle ripetute.
6. Le carte con `maxSkills` non appaiono quando skills è troppo alto.
7. Il trajectory score `heir` aumenta dopo scelte di privilegio/passività.
8. Il trajectory score `ethical` aumenta dopo scelte di stewardship/governance.
9. Le carte con `family_office` non appaiono se non rispettano patrimonio/skills.
10. I feedback educativi vengono salvati nell'event log.

## Obiettivo finale

Il gioco deve far emergere una traiettoria tipo:
"Ho ereditato soldi, ma non competenze. Se li consumo, la dinastia decade. Se studio, governo e strutturo il capitale, posso diventare custode del patrimonio."

Non trasformare il blocco in una lezione. Le conseguenze devono insegnare.
