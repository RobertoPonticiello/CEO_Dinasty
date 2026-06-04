// Peso di una carta: weightBase + somma modifier matching.
// Supporta: flag, notFlag, stat, lifePhase, status, trajectory.
// Anti-snowball: contributo extra a tag late-game quando patrimony è alto.
// Anti-repeat: forte penalizzazione delle carte già viste recentemente.
import type { Card, GameState, StatKey, WeightModifier } from './gameTypes';
import { compareOp, getLifePhase, socialClass } from './gameUtils';

export function applyModifier(mod: WeightModifier, state: GameState): number {
  switch (mod.type) {
    case 'flag':
      return state.flags.includes(mod.flag) ? mod.add : 0;
    case 'notFlag':
      return state.flags.includes(mod.flag) ? 0 : mod.add;
    case 'stat': {
      const v = state[mod.stat as StatKey];
      return compareOp(v, mod.operator, mod.value) ? mod.add : 0;
    }
    case 'lifePhase':
      return getLifePhase(state.age) === mod.lifePhase ? mod.add : 0;
    case 'status':
      return state.status === mod.status ? mod.add : 0;
    case 'trajectory': {
      const v = state.trajectoryScores[mod.trajectory] ?? 0;
      if (mod.operator && mod.value !== undefined) {
        return compareOp(v, mod.operator, mod.value) ? mod.add : 0;
      }
      return v > 0 ? mod.add : 0;
    }
  }
}

const TAGS_LATE_HIGH = new Set([
  'regulation', 'public_power', 'succession_pressure', 'governance',
]);
const TAGS_LATE_EXTREME = new Set([
  'antitrust', 'systemic_risk', 'oligarchy', 'concentration_risk',
]);

export function antiSnowballBonus(card: Card, state: GameState): number {
  const tags = card.tags ?? [];
  let bonus = 0;
  if (state.patrimony >= 80 && tags.some((t) => TAGS_LATE_HIGH.has(t))) bonus += 3;
  if (state.patrimony >= 90 && tags.some((t) => TAGS_LATE_EXTREME.has(t))) bonus += 5;
  return bonus;
}

/** Quanto indietro guardiamo nella history per l'anti-repeat. */
const ANTI_REPEAT_WINDOW = 24;
/** Penalty moltiplicativa applicata se la carta è già apparsa nella finestra. */
const ANTI_REPEAT_PENALTY = 0.05;

export function getCardWeight(card: Card, state: GameState): number {
  let w = card.weightBase;
  if (card.weightModifiers) {
    for (const mod of card.weightModifiers) w += applyModifier(mod, state);
  }
  w += antiSnowballBonus(card, state);

  // Anti-repeat: se la carta è apparsa nelle ultime ANTI_REPEAT_WINDOW di QUESTA generazione,
  // viene quasi azzerata (peso × 0.05). Più volte appare, più pesante è la penalità.
  const recent = state.cardHistory.slice(-ANTI_REPEAT_WINDOW);
  const seenCount = recent.filter(
    (h) => h.cardId === card.id && h.generation === state.generation,
  ).length;
  if (seenCount > 0) {
    w *= Math.pow(ANTI_REPEAT_PENALTY, seenCount);
  }

  // Patrimony alto + classe sociale alta: piccolo bias verso carte high-stake
  if (state.patrimony >= 70 && socialClass(state.patrimony) >= 7) {
    const sourceBlock = card.sourceBlock ?? 0;
    if (sourceBlock >= 8) w += 1;
  }

  return Math.max(0, w);
}
