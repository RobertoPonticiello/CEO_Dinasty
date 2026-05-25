// Verifica se una carta è eleggibile rispetto allo stato corrente:
// lifePhases + statusRequired + requirements (con `any`).
import type { Card, CardHistoryEntry, GameState } from './gameTypes';
import { evaluateRequirements, getLifePhase } from './gameUtils';

export function isCardEligible(card: Card, state: GameState): boolean {
  // 1) lifePhases
  if (card.lifePhases && card.lifePhases.length > 0) {
    const phase = getLifePhase(state.age);
    if (!card.lifePhases.includes(phase)) return false;
  }

  // 2) statusRequired
  if (card.statusRequired && card.statusRequired.length > 0) {
    if (!card.statusRequired.includes(state.status)) return false;
  }

  // 3) requirements (con `any` ricorsivo)
  if (!evaluateRequirements(card.requirements, state)) return false;

  return true;
}

// Quante volte la carta è già apparsa in questa generazione
export function occurrenceCount(card: Card, history: CardHistoryEntry[], currentGeneration: number): number {
  return history.filter((h) => h.cardId === card.id && h.generation === currentGeneration).length;
}

// Ultima età di apparizione in questa generazione, oppure -Infinity
export function lastShownAge(card: Card, history: CardHistoryEntry[], currentGeneration: number): number {
  let last = -Infinity;
  for (const h of history) {
    if (h.cardId === card.id && h.generation === currentGeneration) {
      if (h.shownAtAge > last) last = h.shownAtAge;
    }
  }
  return last;
}

export function passesCooldown(card: Card, state: GameState): boolean {
  if (card.maxOccurrences != null) {
    const count = occurrenceCount(card, state.cardHistory, state.generation);
    if (count >= card.maxOccurrences) return false;
  }
  if (card.cooldownYears != null) {
    const last = lastShownAge(card, state.cardHistory, state.generation);
    if (last !== -Infinity && state.age - last < card.cooldownYears) return false;
  }
  return true;
}
