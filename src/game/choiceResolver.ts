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
} from './gameUtils';
import {
  VICTORY_THRESHOLDS, STUDENT_TRANSITION_AGE, VICTORY_FLAG,
  DEBT_FLAG_AMOUNTS, DEBT_ANNUAL_INTEREST_RATE, EMBLEM_DEBT, EMBLEM_ENTERPRISE,
  ENTERPRISE_STATUSES, ENTERPRISE_MAX_FAILED_CHECKS, ENTERPRISE_TEST_TAGS,
  EMBLEM_MATURITY, hasMaturity,
} from './gameConstants';

export type RngFn = () => number;

function applyEffectsToState(state: GameState, choice: Choice): GameState {
  const eff = choice.effects;
  return {
    ...state,
    mentalHealth: clampStat('mentalHealth', state.mentalHealth + (eff.mentalHealth ?? 0)),
    patrimony:    clampStat('patrimony',    state.patrimony    + (eff.patrimony ?? 0)),
    reputation:   clampStat('reputation',   state.reputation   + (eff.reputation ?? 0)),
    skills:       clampStat('skills',       state.skills       + (eff.skills ?? 0)),
  };
}

function applyBranchEffects(state: GameState, eff: BranchEffects | undefined): GameState {
  if (!eff) return state;
  const next: GameState = {
    ...state,
    mentalHealth: clampStat('mentalHealth', state.mentalHealth + (eff.mentalHealth ?? 0)),
    patrimony:    clampStat('patrimony',    state.patrimony    + (eff.patrimony ?? 0)),
    reputation:   clampStat('reputation',   state.reputation   + (eff.reputation ?? 0)),
    skills:       clampStat('skills',       state.skills       + (eff.skills ?? 0)),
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
  let patrimony = state.patrimony;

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
    if (f === 'debt_repay_full')    { debt = 0; lastDebtRepayAge = state.age; }
    if (f === 'debt_repay_partial') { debt = Math.max(0, debt - 10); lastDebtRepayAge = state.age; }
    if (f === 'debt_repay_minimal') { debt = Math.max(0, debt - 5);  lastDebtRepayAge = state.age; }
  }

  // Emblema indebitato (flag virtuale gestita dal motore)
  const flagsSet = new Set(state.flags);
  if (debt > 0) flagsSet.add(EMBLEM_DEBT);
  else flagsSet.delete(EMBLEM_DEBT);

  return { ...state, debt, lastDebtRepayAge, patrimony, flags: [...flagsSet] };
}

/**
 * Decadimento del patrimonio dovuto al debito: applicato durante `advanceTime`.
 * patrimony -= round(debt * interest * years), max debt residuo.
 */
function applyDebtDecay(state: GameState, yearsCost: number): GameState {
  if (state.debt <= 0 || yearsCost <= 0) return state;
  const erosion = Math.round(state.debt * DEBT_ANNUAL_INTEREST_RATE * yearsCost);
  if (erosion <= 0) return state;
  const newPatrimony = clampStat('patrimony', state.patrimony - erosion);
  return { ...state, patrimony: newPatrimony };
}

/**
 * Aggiorna lo stato Modalità IMPRESA in base a:
 * - status corrente (founder/ceo attivano la modalità)
 * - outcome dell'eventuale successCheck su carte con tag enterprise
 */
function updateEnterpriseMode(state: GameState, card: Card, outcome: 'success' | 'failure' | undefined): GameState {
  let mode = { ...state.enterpriseMode };
  const flags = new Set(state.flags);

  // Entrata automatica
  if (!mode.active && ENTERPRISE_STATUSES.includes(state.status)) {
    mode = { active: true, sinceAge: state.age, stage: mode.stage ?? 'idea', failedChecks: 0 };
  }

  // Uscita per cambio status non-impresa
  if (mode.active && !ENTERPRISE_STATUSES.includes(state.status)) {
    mode = { active: false, sinceAge: null, stage: null, failedChecks: 0 };
  }

  // Tracking fallimenti durante l'impresa
  if (mode.active && outcome) {
    const isEnterpriseTest = (card.tags ?? []).some((t) => ENTERPRISE_TEST_TAGS.includes(t));
    if (isEnterpriseTest) {
      if (outcome === 'failure') {
        mode = { ...mode, failedChecks: mode.failedChecks + 1 };
        // Soglia raggiunta → exit forzato dell'impresa
        if (mode.failedChecks >= ENTERPRISE_MAX_FAILED_CHECKS) {
          mode = { active: false, sinceAge: null, stage: null, failedChecks: 0 };
          flags.add('enterprise_forced_exit');
        }
      } else {
        // reset contatore al successo
        mode = { ...mode, failedChecks: 0 };
      }
    }
  }

  // Emblema visivo
  if (mode.active) flags.add(EMBLEM_ENTERPRISE);
  else flags.delete(EMBLEM_ENTERPRISE);

  return { ...state, enterpriseMode: mode, flags: [...flags] };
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
  // Erosione patrimonio dovuta al debito (PRIMA dell'avanzamento età)
  const eroded = applyDebtDecay(state, yearsCost);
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

function checkExit(state: GameState): ExitReason | null {
  if (state.mentalHealth <= 0) return 'mental_collapse';
  if (state.patrimony <= 0) return 'economic_collapse';
  if (state.reputation <= 0) return 'social_death';
  if (state.age >= 100) return 'natural_death';
  return null;
}

function checkVictoryNumeric(state: GameState): boolean {
  return state.patrimony >= VICTORY_THRESHOLDS.patrimony
      && state.reputation >= VICTORY_THRESHOLDS.reputation
      && state.heir.exists;
}

function checkVictoryFlag(state: GameState): boolean {
  return state.flags.includes(VICTORY_FLAG)
      && state.patrimony >= VICTORY_THRESHOLDS.patrimony
      && state.reputation >= VICTORY_THRESHOLDS.reputation
      && state.heir.exists;
}

// ─── successCheck (weighted) ─────────────────────────────────

export function computeSuccessChance(check: SuccessCheck, state: GameState): number {
  let chance = check.baseChance - check.difficulty;
  const m = check.statModifiers ?? {};
  if (m.skills !== undefined)       chance += (m.skills ?? 0)       * state.skills;
  if (m.reputation !== undefined)   chance += (m.reputation ?? 0)   * state.reputation;
  if (m.mentalHealth !== undefined) chance += (m.mentalHealth ?? 0) * state.mentalHealth;
  if (m.patrimony !== undefined)    chance += (m.patrimony ?? 0)    * state.patrimony;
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
  // 9) Modalità IMPRESA: aggiorna in base a status corrente e outcome
  s = updateEnterpriseMode(s, card, outcome);
  // 10) history
  s = appendHistory(s, card, choice, shownAtAge, outcome);
  // 11) run stats
  s = updateRunStats(s);
  // 11b) sync emblema Maturità (skills > 7 OR età >= 50)
  s = syncMaturityEmblem(s);
  // 12) feedback educativo + outcome ultimo
  s = { ...s, lastEducationalFeedback: choice.educationalFeedback ?? null, lastOutcome: outcome ?? null };

  // 11) Vittoria — sia per flag esplicito (victory_dynasty_dominant) sia numerica.
  if (s.gameStatus === 'playing' && (checkVictoryFlag(s) || checkVictoryNumeric(s))) {
    return { ...s, gameStatus: 'victory' };
  }

  // 12) Esiti deterministici
  let exit = checkExit(s);

  // 13) Morte naturale dopo i 70
  if (!exit && s.age >= 70 && s.gameStatus === 'playing') {
    const chance = naturalDeathChance(s.age);
    if (chance >= 1 || rng() < chance) exit = 'natural_death';
  }

  if (exit) {
    if (s.heir.exists) return { ...s, gameStatus: 'succession', exitReason: exit };
    return { ...s, gameStatus: 'game_over', exitReason: exit };
  }

  return s;
}

// ─── Successione ─────────────────────────────────────────────
export function performSuccession(state: GameState): GameState {
  if (state.gameStatus !== 'succession' || !state.heir.exists) return state;
  const heirAge = Math.max(0, state.age - (state.heir.bornAtParentAge ?? 0));
  const newPatrimony = heirPatrimonyAfterSuccession(state.patrimony);
  const newReputation = heirReputationAfterSuccession(state.reputation);
  const nextGen = state.generation + 1;
  return {
    ...state,
    gameStatus: 'playing',
    exitReason: null,
    generation: nextGen,
    dynasty: { ...state.dynasty, generation: nextGen },
    age: heirAge,
    mentalHealth: 5,
    patrimony: newPatrimony,
    reputation: newReputation,
    skills: 0,
    status: heirAge < 14 ? 'child' : heirAge < 19 ? 'student' : 'unemployed',
    flags: [],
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
    // L'erede non eredita debito né modalità impresa.
    debt: 0,
    lastDebtRepayAge: null,
    enterpriseMode: { active: false, sinceAge: null, stage: null, failedChecks: 0 },
  };
}
