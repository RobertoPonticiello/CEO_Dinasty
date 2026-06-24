// Applica una scelta allo stato corrente — funzione pura.
// Pipeline: effetti → flag → debito → trajectory → spawnHeir → status →
//           successCheck → branchEffects → advanceTime → decay debito →
//           enterprise mode → history → runStats → vittoria → morti.
import type {
  BranchEffects, Card, CharacterStatus, Choice, GameState, StatusTransition, SuccessCheck,
  TrajectoryKey, ExitReason,
} from './gameTypes';
import {
  clampStat, evaluateRequirements, naturalDeathChance,
  heirPatrimonyAfterSuccession, heirReputationAfterSuccession, socialClass,
  patrimonyForLogic,
} from './gameUtils';
import {
  STUDENT_TRANSITION_AGE,
  DEBT_FLAG_AMOUNTS, EMBLEM_DEBT,
  EMBLEM_MATURITY, hasMaturity,
  DYNASTY_PERSISTENT_FLAGS, HEIR_PREPARED_FLAGS, HEIR_SHELTERED_FLAGS,
} from './gameConstants';

export type RngFn = () => number;

/**
 * Curva a rendimenti decrescenti per stat su scala 0-10.
 * - Delta +1: SEMPRE applicato fino a stat 9 (sotto il cap). I micro-incrementi
 *   sono il sale narrativo del gioco — illuminare una pill e poi non cambiare
 *   il valore rompe la causalità percepita dal giocatore.
 * - Delta +2+: applicata la curva (0-3:100% · 4-5:50% · 6-7:25% · 8+:10%) per
 *   evitare snowball a fine partita, con minimo di 1 punto se la stat lascia
 *   ancora margine.
 * - Penalità (delta < 0): sempre al 100%, niente sconti.
 */
function scaleStat0to10Gain(current: number, delta: number): number {
  if (delta <= 0) return delta;
  // Delta piccoli (+1) sempre applicati: l'utente deve vedere il movimento
  // che la pill ha promesso. L'unico caso in cui +1 viene ignorato è quando
  // la stat è già satura (>=10).
  if (delta === 1) return current >= 10 ? 0 : 1;
  // Curva di smorzamento per gain >= 2.
  let factor: number;
  if (current <= 3) factor = 1.0;
  else if (current <= 5) factor = 0.5;
  else if (current <= 7) factor = 0.25;
  else factor = 0.1;
  const scaled = delta * factor;
  if (scaled < 1) {
    // current >= 8 e gain piccolo → nulla (anti-snowball).
    if (current >= 8) return 0;
    // Sotto 8, almeno 1 punto se la pill prometteva un cambiamento.
    return 1;
  }
  return Math.round(scaled);
}

function scaleSkillsGain(current: number, delta: number): number {
  return scaleStat0to10Gain(current, delta);
}

function scaleReputationGain(current: number, delta: number): number {
  return scaleStat0to10Gain(current, delta);
}

function applyEffectsToState(state: GameState, choice: Choice): GameState {
  const eff = choice.effects;
  const skillsDelta = scaleSkillsGain(state.skills, eff.skills ?? 0);
  const reputationDelta = scaleReputationGain(state.reputation, eff.reputation ?? 0);
  return {
    ...state,
    mentalHealth: clampStat('mentalHealth', state.mentalHealth + (eff.mentalHealth ?? 0)),
    patrimony:    clampStat('patrimony',    state.patrimony    + (eff.patrimony ?? 0)),
    reputation:   clampStat('reputation',   state.reputation   + reputationDelta),
    skills:       clampStat('skills',       state.skills       + skillsDelta),
  };
}

function applyBranchEffects(state: GameState, eff: BranchEffects | undefined): GameState {
  if (!eff) return state;
  const skillsDelta = scaleSkillsGain(state.skills, eff.skills ?? 0);
  const reputationDelta = scaleReputationGain(state.reputation, eff.reputation ?? 0);
  const next: GameState = {
    ...state,
    mentalHealth: clampStat('mentalHealth', state.mentalHealth + (eff.mentalHealth ?? 0)),
    patrimony:    clampStat('patrimony',    state.patrimony    + (eff.patrimony ?? 0)),
    reputation:   clampStat('reputation',   state.reputation   + reputationDelta),
    skills:       clampStat('skills',       state.skills       + skillsDelta),
  };
  if (eff.flagsAdd?.length || eff.flagsRemove?.length) {
    const set = new Set(next.flags);
    eff.flagsAdd?.forEach((f) => set.add(f));
    eff.flagsRemove?.forEach((f) => set.delete(f));
    return { ...next, flags: [...set] };
  }
  return next;
}

function applyFlags(state: GameState, choice: Choice): GameState {
  if (!choice.flagsAdd?.length && !choice.flagsRemove?.length) return state;
  const set = new Set(state.flags);
  choice.flagsAdd?.forEach((f) => set.add(f));
  choice.flagsRemove?.forEach((f) => set.delete(f));
  return { ...state, flags: [...set] };
}

/**
 * Se la scelta aggiunge flag di debito, accumula `debt`.
 * Se aggiunge flag di repay, riduce `debt`.
 * Aggiorna anche l'emblema visivo INDEBITATO.
 */
function applyDebtFromFlags(state: GameState, choice: Choice): GameState {
  let debt = state.debt;
  let lastDebtRepayAge = state.lastDebtRepayAge;
  let cardsSinceLastRepayOffer = state.cardsSinceLastRepayOffer;
  let patrimony = state.patrimony;
  let didRepay = false;

  // Incremento
  for (const f of choice.flagsAdd ?? []) {
    const amount = DEBT_FLAG_AMOUNTS[f];
    if (amount && amount > 0) debt += amount;
  }
  // Repay esplicito tramite flag standardizzati:
  //   debt_repay_full      → azzera
  //   debt_repay_partial   → -10
  //   debt_repay_minimal   → -5
  for (const f of choice.flagsAdd ?? []) {
    if (f === 'debt_repay_full')    { debt = 0; lastDebtRepayAge = state.age; didRepay = true; }
    if (f === 'debt_repay_partial') { debt = Math.max(0, debt - 10); lastDebtRepayAge = state.age; didRepay = true; }
    if (f === 'debt_repay_minimal') { debt = Math.max(0, debt - 5);  lastDebtRepayAge = state.age; didRepay = true; }
  }

  // Counter "carte dall'ultima offerta di repay":
  // - reset a 0 se è appena stata fatta una repay
  // - reset a 0 se la carta corrente è la repay-card stessa (vediamo dopo via cardId nello store)
  if (didRepay) cardsSinceLastRepayOffer = 0;

  // Emblema indebitato (flag virtuale gestita dal motore)
  const flagsSet = new Set(state.flags);
  if (debt > 0) flagsSet.add(EMBLEM_DEBT);
  else flagsSet.delete(EMBLEM_DEBT);

  return { ...state, debt, lastDebtRepayAge, cardsSinceLastRepayOffer, patrimony, flags: [...flagsSet] };
}

/**
 * Decadimento del patrimonio dovuto al debito.
 * Regola: -1 patrimonio per OGNI CARTA giocata mentre `debt > 0`,
 * indipendentemente da quanti anni costi la scelta.
 */
function applyDebtDecay(state: GameState): GameState {
  if (state.debt <= 0) return state;
  const newPatrimony = clampStat('patrimony', state.patrimony - 1);
  return { ...state, patrimony: newPatrimony };
}

function applyTrajectory(state: GameState, choice: Choice): GameState {
  if (!choice.trajectoryEffects) return state;
  const next = { ...state.trajectoryScores };
  for (const [key, delta] of Object.entries(choice.trajectoryEffects) as Array<[TrajectoryKey, number]>) {
    const cur = next[key] ?? 0;
    next[key] = Math.max(0, cur + (delta ?? 0));
  }
  return { ...state, trajectoryScores: next };
}

function resolveStatusTransition(transition: StatusTransition, state: GameState): CharacterStatus | null {
  if ('type' in transition && transition.type === 'conditional') {
    for (const rule of transition.rules) {
      if ('if' in rule) {
        if (evaluateRequirements(rule.if, state)) return rule.to;
      } else {
        return rule.elseTo;
      }
    }
    return null;
  }
  if ('to' in transition) return transition.to;
  return null;
}

function applyStatusTransition(state: GameState, choice: Choice): GameState {
  // statusSet ha precedenza se presente (alias diretto usato in alcuni pack)
  if (choice.statusSet) return { ...state, status: choice.statusSet };
  if (!choice.statusTransition) return state;
  const next = resolveStatusTransition(choice.statusTransition, state);
  if (!next) return state;
  return { ...state, status: next };
}

function advanceTime(state: GameState, choice: Choice): GameState {
  const yearsCost = Math.max(0, choice.effects.timeYears ?? 0);
  // Erosione patrimonio dovuta al debito: -1 a carta (la scelta è "1 carta giocata")
  const eroded = applyDebtDecay(state);
  const newAge = eroded.age + yearsCost;
  let newStatus = eroded.status;
  if (eroded.status === 'child' && newAge >= STUDENT_TRANSITION_AGE) newStatus = 'student';
  return { ...eroded, age: newAge, status: newStatus };
}

function applyHeir(state: GameState, choice: Choice): GameState {
  if (!choice.spawnHeir || state.heir.exists) return state;
  return { ...state, heir: { exists: true, bornAtParentAge: state.age } };
}

function appendHistory(state: GameState, card: Card, choice: Choice, shownAtAge: number, outcome?: 'success' | 'failure'): GameState {
  return {
    ...state,
    cardHistory: [...state.cardHistory, {
      cardId: card.id,
      shownAtAge: Math.floor(shownAtAge),
      generation: state.generation,
      choiceId: choice.id,
      outcome,
    }],
  };
}

function updateRunStats(state: GameState): GameState {
  return {
    ...state,
    runStats: {
      maxPatrimony: Math.max(state.runStats.maxPatrimony, state.patrimony),
      maxReputation: Math.max(state.runStats.maxReputation, state.reputation),
      generationsReached: Math.max(state.runStats.generationsReached, state.generation),
    },
  };
}

/**
 * Aggiunge l'emblema MATURITÀ quando il personaggio raggiunge skills > 7
 * oppure età >= 50. È un trigger one-way: una volta sbloccato, resta.
 * Sblocca anche la visibilità dei numeri sulle statistiche.
 */
function syncMaturityEmblem(state: GameState): GameState {
  const mature = hasMaturity(state.skills, state.age);
  const has = state.flags.includes(EMBLEM_MATURITY);
  if (mature && !has) {
    return { ...state, flags: [...state.flags, EMBLEM_MATURITY] };
  }
  return state;
}

/**
 * Confronta i flag prima/dopo: se un emblema (prefix "emblem_") è nuovo,
 * lo registra in `pendingEmblemBanner` per la UI.
 */
function detectNewEmblem(before: GameState, after: GameState): GameState {
  const wasBefore = new Set(before.flags);
  const newEmblem = after.flags.find((f) => f.startsWith('emblem_') && !wasBefore.has(f));
  if (newEmblem) return { ...after, pendingEmblemBanner: newEmblem };
  return after;
}

function checkExit(state: GameState): ExitReason | null {
  if (state.mentalHealth <= 0) return 'mental_collapse';
  if (state.patrimony <= 0) return 'economic_collapse';
  if (state.reputation <= 0) return 'social_death';
  if (state.age >= 100) return 'natural_death';
  return null;
}

// ─── successCheck (weighted) ─────────────────────────────────

export function computeSuccessChance(check: SuccessCheck, state: GameState): number {
  let chance = check.baseChance - check.difficulty;
  const m = check.statModifiers ?? {};
  if (m.skills !== undefined)       chance += (m.skills ?? 0)       * state.skills;
  if (m.reputation !== undefined)   chance += (m.reputation ?? 0)   * state.reputation;
  if (m.mentalHealth !== undefined) chance += (m.mentalHealth ?? 0) * state.mentalHealth;
  if (m.patrimony !== undefined)    chance += (m.patrimony ?? 0)    * patrimonyForLogic(state.patrimony);
  if (m.socialClass !== undefined)  chance += (m.socialClass ?? 0)  * socialClass(state.patrimony);
  if (check.flagModifiers) {
    const flagSet = new Set(state.flags);
    for (const fm of check.flagModifiers) {
      if (flagSet.has(fm.flag)) chance += fm.add;
    }
  }
  const min = check.minChance ?? 5;
  const max = check.maxChance ?? 95;
  return Math.max(min, Math.min(max, Math.round(chance)));
}

// ─── Entry point ─────────────────────────────────────────────

export function applyChoice(state: GameState, card: Card, choice: Choice, rng: RngFn = Math.random): GameState {
  let s = state;
  const shownAtAge = state.age;
  let outcome: 'success' | 'failure' | undefined;

  // 1) effetti stat base
  s = applyEffectsToState(s, choice);
  // 2) flag base
  s = applyFlags(s, choice);
  // 3) debito (incremento/repay derivati dai flag base)
  s = applyDebtFromFlags(s, choice);
  // 4) trajectoryEffects
  s = applyTrajectory(s, choice);
  // 5) spawn heir
  s = applyHeir(s, choice);
  // 6) statusTransition / statusSet
  s = applyStatusTransition(s, choice);
  // 7) successCheck con relativi branchEffects
  if (choice.successCheck) {
    const chance = computeSuccessChance(choice.successCheck, s);
    const roll = rng() * 100;
    if (roll <= chance) {
      outcome = 'success';
      s = applyBranchEffects(s, choice.successEffects);
    } else {
      outcome = 'failure';
      s = applyBranchEffects(s, choice.failureEffects);
    }
    // Anche i branchEffects possono aver aggiunto flag di debito
    if (choice.successEffects?.flagsAdd || choice.failureEffects?.flagsAdd) {
      s = applyDebtFromFlags(s, {
        ...choice,
        flagsAdd: outcome === 'success' ? choice.successEffects?.flagsAdd : choice.failureEffects?.flagsAdd,
        flagsRemove: undefined,
      });
    }
  }
  // 8) avanza tempo (include erosione patrimonio da debito)
  s = advanceTime(s, choice);
  // 8b) Counter per la carta repay: incrementa di 1 ogni carta giocata mentre c'è debito.
  // Se la carta corrente è la repay-card stessa, il counter viene azzerato in applyDebtFromFlags
  // SE è stato eseguito un repay; altrimenti la riproponiamo di nuovo dopo 5 carte.
  if (s.debt > 0 && card.id !== 'ext_debt_repay_window_01') {
    s = { ...s, cardsSinceLastRepayOffer: s.cardsSinceLastRepayOffer + 1 };
  } else if (card.id === 'ext_debt_repay_window_01') {
    s = { ...s, cardsSinceLastRepayOffer: 0 };
  }
  // 9) history
  s = appendHistory(s, card, choice, shownAtAge, outcome);
  // 10) run stats
  s = updateRunStats(s);
  // 11) sync emblema Maturità (skills > 7 OR età >= 50)
  s = syncMaturityEmblem(s);
  // 11b) calcola pendingEmblemBanner (nuovo emblema apparso rispetto allo stato iniziale)
  s = detectNewEmblem(state, s);
  // 12) feedback educativo + outcome ultimo
  s = { ...s, lastEducationalFeedback: choice.educationalFeedback ?? null, lastOutcome: outcome ?? null };

  // La dinastia non vince mai: il gioco prosegue all'infinito finché la casata
  // non si estingue (morte del personaggio senza erede). Le funzioni di vittoria
  // restano nel codice come riferimento ma non vengono usate.

  // 12) Esiti deterministici
  let exit = checkExit(s);

  // 13) Morte naturale dopo i 70
  if (!exit && s.age >= 70 && s.gameStatus === 'playing') {
    const chance = naturalDeathChance(s.age);
    if (chance >= 1 || rng() < chance) exit = 'natural_death';
  }

  if (exit) {
    // Stato di transizione: la UI mostra la death card prima di portarti
    // a game_over o succession. La scelta finale è fatta da finalizeDeath.
    return { ...s, gameStatus: 'dying', exitReason: exit };
  }

  return s;
}

/**
 * Chiude la transizione `dying` → game_over (se nessun erede) o succession (se erede).
 * Chiamata dallo store quando l'utente tap "Continua" sulla death card.
 */
export function finalizeDeath(state: GameState): GameState {
  if (state.gameStatus !== 'dying') return state;
  if (state.heir.exists) return { ...state, gameStatus: 'succession' };
  return { ...state, gameStatus: 'game_over' };
}

// ─── Successione ─────────────────────────────────────────────
export function performSuccession(state: GameState): GameState {
  if (state.gameStatus !== 'succession' || !state.heir.exists) return state;
  const heirAge = Math.max(0, state.age - (state.heir.bornAtParentAge ?? 0));
  const newPatrimony = heirPatrimonyAfterSuccession(state.patrimony);
  const newReputation = heirReputationAfterSuccession(state.reputation);
  const nextGen = state.generation + 1;

  // ── Memoria dinastica ──────────────────────────────────────
  // Le istituzioni (family office, fondazioni, regole, ombre del cognome)
  // sopravvivono alla persona e passano alla generazione successiva.
  const prevFlags = new Set(state.flags);
  const inheritedFlags = new Set<string>(
    DYNASTY_PERSISTENT_FLAGS.filter((f) => prevFlags.has(f)),
  );
  // Il nuovo personaggio ha appena ereditato: le carte da "erede" si attivano.
  inheritedFlags.add('succession_recent');
  // Se la generazione precedente ha costruito un'impresa, l'erede la riceve.
  if (
    prevFlags.has('startup_founded') ||
    state.status === 'founder' ||
    state.status === 'ceo'
  ) {
    inheritedFlags.add('family_business_inherited');
  }
  // Come è stato cresciuto l'erede decide come INIZIA la sua storia:
  // un erede formato parte con competenze e carte da "custode";
  // un erede protetto parte ingenuo e attira le carte da "privilegiato".
  const heirWasPrepared = HEIR_PREPARED_FLAGS.some((f) => prevFlags.has(f));
  const heirWasSheltered = HEIR_SHELTERED_FLAGS.some((f) => prevFlags.has(f));
  if (heirWasPrepared) inheritedFlags.add('well_prepared_inheritor');
  else if (heirWasSheltered) inheritedFlags.add('sheltered_inheritor');
  const startingSkills = heirWasPrepared ? 2 : 0;
  return {
    ...state,
    gameStatus: 'playing',
    exitReason: null,
    generation: nextGen,
    dynasty: { ...state.dynasty, generation: nextGen },
    age: heirAge,
    // Margine di sicurezza: l'erede nasce ai 30-40 e va subito in fase building,
    // dove le carte aggressive (capo tossico, promozioni, ecc.) erodono velocemente
    // la salute mentale. Senza margine, muore di mental_collapse prima di riuscire
    // a pescare una carta che spawna un nuovo erede e la dinastia si estingue.
    mentalHealth: 8,
    patrimony: newPatrimony,
    reputation: newReputation,
    skills: startingSkills,
    // Status iniziale coerente con l'età alla successione, altrimenti
    // un erede 50enne resterebbe 'unemployed' e poche carte sarebbero eleggibili.
    status:
      heirAge < 14 ? 'child' :
      heirAge < 19 ? 'student' :
      heirAge < 26 ? 'unemployed' :
      heirAge < 65 ? 'employee' :
      'retired',
    flags: [...inheritedFlags],
    trajectoryScores: { founder: 0, corporate: 0, leverage: 0, reputation: 0, ethical: 0, heir: 0 },
    heir: { exists: false },
    cardHistory: state.cardHistory,
    currentCardId: undefined,
    lastEducationalFeedback: null,
    lastOutcome: null,
    runStats: {
      maxPatrimony: Math.max(state.runStats.maxPatrimony, newPatrimony),
      maxReputation: Math.max(state.runStats.maxReputation, newReputation),
      generationsReached: Math.max(state.runStats.generationsReached, nextGen),
    },
    // L'erede non eredita debito.
    debt: 0,
    lastDebtRepayAge: null,
    cardsSinceLastRepayOffer: 0,
    pendingEmblemBanner: null,
  };
}
