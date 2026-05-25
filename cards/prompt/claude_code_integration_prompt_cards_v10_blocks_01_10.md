# Prompt Claude Code — Integrazione Content Packs 01-10

Parti dal codice esistente e integra il file combinato `dynasty_ceo_content_packs_01_10_combined.json`.

Questo aggiornamento aggiunge il Blocco 10: **Alta Ricchezza, Family Office e Dinastia Dominante**.

## Nuove logiche da supportare

Il motore carte deve gestire correttamente carte di late game con:

- `minPatrimony` elevato, soprattutto 70, 80, 90 e 100.
- `minReputation` elevato per accesso a politica, reputazione istituzionale e vittoria.
- `hasHeir` come requisito per carte di successione e vittoria.
- `hasHeir: false` per carte di rischio vittoria senza continuità.
- `flagsAny` nei requisiti, utile per carte recovery dopo eventi alternativi come `forced_breakup` o `orderly_breakup`.
- `statusSet` nelle scelte, per esempio `retired`.
- `successCheck`, `successEffects`, `failureEffects` anche in carte di regolazione, crisi sistemiche, documentari, acquisizioni e scommesse di capitale.

## Requisiti schema

Aggiorna lo Zod schema dei requisiti per includere almeno:

```ts
minPatrimony?: number
maxPatrimony?: number
minReputation?: number
maxReputation?: number
minSkills?: number
maxSkills?: number
minMentalHealth?: number
maxMentalHealth?: number
hasHeir?: boolean
flags?: string[]
flagsAny?: string[]
flagsNot?: string[]
```

La logica di eligibility deve interpretare:

- `flags`: tutti i flag devono essere presenti.
- `flagsAny`: almeno uno deve essere presente.
- `flagsNot`: nessuno deve essere presente.
- `hasHeir: true`: serve un erede.
- `hasHeir: false`: serve assenza di erede.

## Late game e vittoria

La condizione di vittoria resta:

```text
patrimony >= 100
reputation >= 8
heir.exists = true
status = playing
```

Il Blocco 10 include anche la carta `wealth_final_victory_gate_01`, che deve apparire quando la dinastia è già nelle condizioni narrative per vincere.

Quando una scelta aggiunge il flag `victory_dynasty_dominant`, imposta `gameStatus = "victory"` se le condizioni numeriche sono rispettate.

## Anti-snowball

Con patrimonio alto, aumenta il peso delle carte con tag:

- `regulation`
- `antitrust`
- `public_power`
- `succession_pressure`
- `concentration_risk`
- `governance`

Regola consigliata:

```ts
if (patrimony >= 80) addWeightForTags(["regulation", "public_power", "succession_pressure"], 3)
if (patrimony >= 90) addWeightForTags(["antitrust", "systemic_risk", "oligarchy"], 5)
```

## UI

Per le carte high wealth, mostra bene:

- Classe sociale
- Presenza erede
- Rischio pubblico / regolatorio
- Effetti qualitativi, non solo numerici
- Feedback educativo breve dopo la scelta

## Test da aggiungere

Aggiungi test Vitest per:

1. eligibility con `hasHeir: false`.
2. eligibility con `flagsAny`.
3. vittoria tramite `victory_dynasty_dominant`.
4. comparsa carte late game solo con patrimonio alto.
5. successCheck con flag modifier positivi e negativi.
6. statusSet verso `retired`.
7. anti-snowball weight bonus per patrimonio >= 80 e >= 90.

## File contenuti

Usa preferibilmente il file combinato:

`dynasty_ceo_content_packs_01_10_combined.json`

Oppure carica i singoli content pack in ordine e concatenane le carte.

Non rompere compatibilità con i blocchi precedenti.
