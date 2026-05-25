// Peso di una carta: weightBase + somma modifier matching.
// Supporta: flag, notFlag, stat, lifePhase, status, trajectory.
// Anti-snowball: contributo extra a tag late-game quando patrimony è alto.
import type { Card, GameState, StatKey, WeightModifier } from './gameTypes';
import { compareOp, getLifePhase, socialClass } from './gameUtils';
import { ENTERPRISE_BUFF_TAGS } from './gameConstants';

export function applyModifier(mod: WeightModifier, state: GameState): number {
  switch (mod.type) {
    case 'flag':
      return state.flags.includes(mod.flag) ? mod.add : 0;
    case 'notFlag':
      return state.flags.includes(mod.flag) ? 0 : mod.add;
    case 'stat': {
      // Pseudo-stat "socialClass" non è dentro state direttamente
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
      // Default: bonus proporzionale alla presenza
      return v > 0 ? mod.add : 0;
    }
  }
}

// Tag set per anti-snowball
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

export function getCardWeight(card: Card, state: GameState): number {
  let w = card.weightBase;
  if (card.weightModifiers) {
    for (const mod of card.weightModifiers) w += applyModifier(mod, state);
  }
  w += antiSnowballBonus(card, state);

  // Cooldown morbido: carte già viste recentemente in questa generazione hanno peso ridotto
  const recentlySeen = state.cardHistory.slice(-8).some(
    (h) => h.cardId === card.id && h.generation === state.generation,
  );
  if (recentlySeen) w *= 0.25;

  // Patrimony alto + classe sociale alta: piccolo bias verso carte high-stake
  if (state.patrimony >= 70 && socialClass(state.patrimony) >= 7) {
    const sourceBlock = card.sourceBlock ?? 0;
    if (sourceBlock >= 8) w += 1;
  }

  // Modalità IMPRESA attiva: bonus per carte buff/perk
  if (state.enterpriseMode.active) {
    const tags = card.tags ?? [];
    if (tags.some((t) => ENTERPRISE_BUFF_TAGS.includes(t))) w += 4;
  }

  return Math.max(0, w);
}
