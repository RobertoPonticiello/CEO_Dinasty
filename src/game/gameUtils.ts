// Utility pure: clamp, fase di vita, classe sociale, compare, eligibility flag/stat/heir.
import type { GameState, LifePhase, Operator, RequirementBlock, SocialClass, StatKey } from './gameTypes';
import { STAT_RANGES, SUCCESSION_COSTS, NATURAL_DEATH_CHANCES, PATRIMONY_SOFT_CAP } from './gameConstants';

export function clampStat(key: StatKey, value: number): number {
  const r = STAT_RANGES[key];
  return Math.max(r.min, Math.min(r.max, Math.round(value)));
}

/**
 * Valore del patrimonio "ai fini logici": classe sociale, peso delle carte,
 * eligibilità e success-check trattano qualunque patrimonio ≥ 100 come 100.
 * Il valore reale può comunque crescere (fino al hard cap) per il display.
 */
export function patrimonyForLogic(patrimony: number): number {
  return Math.min(patrimony, PATRIMONY_SOFT_CAP);
}

export function getLifePhase(age: number): LifePhase {
  if (age <= 13) return 'dynastic_childhood';
  if (age <= 18) return 'adolescence';
  if (age <= 25) return 'formation';
  if (age <= 40) return 'building';
  if (age <= 65) return 'consolidation';
  if (age <= 80) return 'legacy';
  return 'decline';
}

export function socialClass(patrimony: number): SocialClass {
  if (patrimony >= 100) return 10;
  if (patrimony <= 0) return 0;
  return Math.max(0, Math.min(10, Math.floor(patrimony / 10))) as SocialClass;
}

export function compareOp(a: number, op: Operator, b: number): boolean {
  switch (op) {
    case '>':  return a > b;
    case '>=': return a >= b;
    case '<':  return a < b;
    case '<=': return a <= b;
    case '==': return a === b;
    case '!=': return a !== b;
  }
}

export function successionCost(parentSocialClass: SocialClass): number {
  return SUCCESSION_COSTS[parentSocialClass] ?? 0;
}

export function heirPatrimonyAfterSuccession(parentPatrimony: number): number {
  const cost = successionCost(socialClass(parentPatrimony));
  return Math.max(1, parentPatrimony - cost);
}

export function heirReputationAfterSuccession(parentRep: number): number {
  if (parentRep === 5) return 5;
  if (parentRep > 5) return Math.max(5, parentRep - 2);
  return Math.min(5, parentRep + 2);
}

export function naturalDeathChance(age: number): number {
  if (age >= 100) return 1;
  for (const band of NATURAL_DEATH_CHANCES) {
    if (age >= band.from && age <= band.to) return band.chance;
  }
  return 0;
}

// ─── Requirement evaluation ──────────────────────────────────

export function matchesStatRequirements(req: RequirementBlock, state: GameState): boolean {
  // Per i requisiti il patrimonio vale "logico" (cap a 100): una carta con
  // maxPatrimony:100 deve restare eleggibile anche con patrimonio reale 150.
  const pat = patrimonyForLogic(state.patrimony);
  if (req.minAge !== undefined && state.age < req.minAge) return false;
  if (req.maxAge !== undefined && state.age > req.maxAge) return false;
  if (req.minPatrimony !== undefined && pat < req.minPatrimony) return false;
  if (req.maxPatrimony !== undefined && pat > req.maxPatrimony) return false;
  if (req.minReputation !== undefined && state.reputation < req.minReputation) return false;
  if (req.maxReputation !== undefined && state.reputation > req.maxReputation) return false;
  if (req.minSkills !== undefined && state.skills < req.minSkills) return false;
  if (req.maxSkills !== undefined && state.skills > req.maxSkills) return false;
  if (req.minMentalHealth !== undefined && state.mentalHealth < req.minMentalHealth) return false;
  if (req.maxMentalHealth !== undefined && state.mentalHealth > req.maxMentalHealth) return false;
  return true;
}

export function matchesFlagRequirements(req: RequirementBlock, state: GameState): boolean {
  const flags = new Set(state.flags);
  if (req.flagsAll && req.flagsAll.some((f) => !flags.has(f))) return false;
  if (req.flagsAny && !req.flagsAny.some((f) => flags.has(f))) return false;
  if (req.flagsNone && req.flagsNone.some((f) => flags.has(f))) return false;
  return true;
}

export function matchesHeirRequirement(req: RequirementBlock, state: GameState): boolean {
  if (req.hasHeir === undefined) return true;
  return req.hasHeir === state.heir.exists;
}

export function evaluateRequirements(req: RequirementBlock | undefined, state: GameState): boolean {
  if (!req) return true;
  // Vincoli del blocco esterno devono passare (semantica AND).
  if (!matchesStatRequirements(req, state)) return false;
  if (!matchesFlagRequirements(req, state)) return false;
  if (!matchesHeirRequirement(req, state)) return false;
  // Se c'è `any`, almeno un blocco interno deve passare.
  if (req.any && req.any.length > 0) {
    return req.any.some((branch) => evaluateRequirements(branch, state));
  }
  return true;
}
