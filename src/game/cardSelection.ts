// Pesca ponderata della prossima carta.
// Pipeline: forced (debt repay window) → eligible → cooldown → weight → weighted random.
import type { Card, GameState } from './gameTypes';
import { isCardEligible, passesCooldown } from './cardEligibility';
import { getCardWeight } from './cardWeights';
import { DEBT_REPAY_CARD_ID, DEBT_REPAY_CARD_INTERVAL } from './gameConstants';

export type RngFn = () => number;

/**
 * Trigger speciale per la repay-card: se ci sono debiti attivi e sono passate
 * almeno DEBT_REPAY_CARD_INTERVAL carte dall'ultima offerta, la carta repay
 * viene forzata (ignora cooldown standard, ignora pesatura).
 */
function forcedRepayCard(cards: Card[], state: GameState): Card | null {
  if (state.debt <= 0) return null;
  if (state.cardsSinceLastRepayOffer < DEBT_REPAY_CARD_INTERVAL) return null;
  const repay = cards.find((c) => c.id === DEBT_REPAY_CARD_ID);
  if (!repay) return null;
  // Verifica solo i requirements/lifePhase, NON il cooldown standard.
  if (!isCardEligible(repay, state)) return null;
  return repay;
}

export function selectWeightedCard(
  cards: Card[],
  state: GameState,
  rng: RngFn = Math.random,
): Card | null {
  // 1) trigger forzato: repay card
  const forced = forcedRepayCard(cards, state);
  if (forced) return forced;

  // 2) pesca ponderata standard
  const candidates: { card: Card; weight: number }[] = [];
  for (const card of cards) {
    if (!isCardEligible(card, state)) continue;
    if (!passesCooldown(card, state)) continue;
    const w = getCardWeight(card, state);
    if (w <= 0) continue;
    candidates.push({ card, weight: w });
  }
  if (candidates.length === 0) return null;

  const total = candidates.reduce((acc, c) => acc + c.weight, 0);
  let r = rng() * total;
  for (const c of candidates) {
    r -= c.weight;
    if (r <= 0) return c.card;
  }
  return candidates[candidates.length - 1].card;
}

// Helper esposto per UI/debug
export function listEligibleWithWeights(cards: Card[], state: GameState) {
  return cards
    .filter((c) => isCardEligible(c, state) && passesCooldown(c, state))
    .map((c) => ({ card: c, weight: getCardWeight(c, state) }))
    .filter((x) => x.weight > 0);
}
