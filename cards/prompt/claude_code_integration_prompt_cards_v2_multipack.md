# Prompt per Claude Code — Integrazione content pack multipli in Dynasty CEO

## Contesto

Sto costruendo una web app / mobile app narrativo-sistemica chiamata **Dynasty CEO**.
Il gioco usa schede evento pescate tramite requisiti, pesi, status, flag, età, variabili e traiettorie narrative.

Ho questi content pack JSON:

```text
dynasty_ceo_content_pack_block_01.json
dynasty_ceo_content_pack_block_02_founder.json
```

Devi integrarli nel motore carte in modo estendibile. In futuro aggiungerò altri pack con lo stesso schema.

## Obiettivo

1. Caricare tutti i content pack presenti in `src/content/`.
2. Validarli con Zod.
3. Unire le carte in un unico catalogo runtime.
4. Filtrare le carte tramite requisiti duri.
5. Calcolare un peso finale usando `weightBase`, `weightModifiers`, storyline attiva, status, crisi e history.
6. Pescare con random ponderato.
7. Applicare scelte, effetti immediati, status transition, trajectory effects, flags, successCheck, successEffects e failureEffects.
8. Salvare history, cooldown e maxOccurrences.
9. Mostrare in UI le preview qualitative, non solo i numeri.
10. Mostrare educationalFeedback solo dopo la scelta, in modo breve e non invasivo.

## Campi da supportare

Ogni carta contiene almeno:

```ts
id: string;
title: string;
pool: string[];
storyline: string;
beat: string;
tags: string[];
lifePhases: LifePhase[];
statusRequired: CharacterStatus[];
requirements: Requirements;
weightBase: number;
weightModifiers: WeightModifier[];
cooldownYears: number | null;
maxOccurrences: number | null;
priority: "A" | "B" | "C";
text: string;
choices: Choice[];
educationalConcepts: string[];
```

Ogni scelta può contenere:

```ts
id: string;
label: string;
effects: Partial<Record<StatKey | "timeYears", number>>;
preview: Record<string, string>;
flagsAdd?: string[];
flagsRemove?: string[];
trajectoryEffects?: Partial<Record<TrajectoryKey, number>>;
statusTransition?: { to: CharacterStatus };
educationalFeedback?: string;
successCheck?: SuccessCheck;
successEffects?: ChoiceOutcomeEffects;
failureEffects?: ChoiceOutcomeEffects;
```

`ChoiceOutcomeEffects` deve poter contenere:

```ts
mentalHealth?: number;
patrimony?: number;
reputation?: number;
skills?: number;
timeYears?: number;
flagsAdd?: string[];
flagsRemove?: string[];
statusTransition?: { to: CharacterStatus };
trajectoryEffects?: Partial<Record<TrajectoryKey, number>>;
```

## Requisiti da supportare

Supporta:

```ts
minAge, maxAge,
minPatrimony, maxPatrimony,
minReputation, maxReputation,
minSkills, maxSkills,
minMentalHealth, maxMentalHealth,
flagsAll, flagsAny, flagsNone,
any: Requirements[]
```

`any` significa che almeno uno dei blocchi interni deve essere soddisfatto.

## Weight modifiers

Supporta questi tipi:

```ts
{ type: "stat", stat: StatKey, operator: ">=" | "<=" | ">" | "<" | "==", value: number, add: number }
{ type: "flag", flag: string, add: number }
{ type: "notFlag", flag: string, add: number }
```

Peso finale:

```ts
weightFinal = weightBase + sum(matching weightModifiers) + contextualBonuses - repetitionPenalty
```

Aggiungi bonus contestuali consigliati:

- +3 se card.storyline coincide con primaryReality.
- +1/+2 se coincide con secondaryReality.
- +5 alle carte crisis se una variabile è in soglia critica.
- -5 se una carta con tag simile è apparsa negli ultimi 2 eventi, salvo carte crisi.
- non scendere sotto peso 0.

## Success check

Le schede del Blocco 2 usano `successCheck` con formato:

```ts
interface SuccessCheck {
  type: "weighted";
  baseChance: number;
  difficulty: number;
  statModifiers: {
    skills?: number;
    reputation?: number;
    socialClass?: number;
  };
  flagModifiers?: { flag: string; add: number }[];
}
```

Formula:

```ts
chance = baseChance
  + state.skills * statModifiers.skills
  + state.reputation * statModifiers.reputation
  + socialClass(state.patrimony) * statModifiers.socialClass
  + sum(flag modifiers presenti)
  - difficulty

chance = clamp(chance, 5, 95)
```

Se il tiro riesce:

```ts
applica effects immediati + successEffects
```

Se fallisce:

```ts
applica effects immediati + failureEffects
```

Il risultato deve entrare nell'event log.

## Store e gameplay

Quando il giocatore sceglie:

1. Applica effects immediati.
2. Risolvi eventuale successCheck.
3. Applica successEffects o failureEffects.
4. Applica statusTransition.
5. Aggiungi/rimuovi flag.
6. Aggiorna trajectoryScores.
7. Aumenta age con timeYears totale.
8. Clamp stats.
9. Controlla cambio classe sociale.
10. Controlla crisi, uscita, successione, game over e vittoria.
11. Aggiorna cardHistory.
12. Autosave con Dexie.
13. Pesca nuova carta.

## Test minimi

Crea test Vitest per:

- validazione dei due pack.
- caricamento multipack senza ID duplicati.
- filtering per status/lifePhase.
- requirements con `any`.
- flagsAll/flagsAny/flagsNone.
- weightModifiers stat/flag/notFlag.
- cooldown e maxOccurrences.
- successCheck clamp 5/95.
- applicazione successEffects/failureEffects.
- statusTransition founder → ceo → investor.
- educationalFeedback salvato nell'ultimo event log.

## Vincolo design

Non trasformare il gioco in un gestionale.
Le carte devono restare narrative. La UI deve usare `preview` per mostrare effetti qualitativi:

```text
Patrimonio ↑
Reputazione ↑↑
Salute mentale ↓
Rischio ⚠
Tempo ⏳
```

I numeri possono restare disponibili in debug/dev mode, ma non devono dominare l'esperienza.
