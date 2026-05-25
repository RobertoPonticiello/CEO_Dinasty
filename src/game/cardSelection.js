import { isCardEligible, passesCooldown } from './cardEligibility';
import { getCardWeight } from './cardWeights';
export function selectWeightedCard(cards, state, rng = Math.random) {
    const candidates = [];
    for (const card of cards) {
        if (!isCardEligible(card, state))
            continue;
        if (!passesCooldown(card, state))
            continue;
        const w = getCardWeight(card, state);
        if (w <= 0)
            continue;
        candidates.push({ card, weight: w });
    }
    if (candidates.length === 0)
        return null;
    const total = candidates.reduce((acc, c) => acc + c.weight, 0);
    let r = rng() * total;
    for (const c of candidates) {
        r -= c.weight;
        if (r <= 0)
            return c.card;
    }
    return candidates[candidates.length - 1].card;
}
// Helper esposto per UI/debug
export function listEligibleWithWeights(cards, state) {
    return cards
        .filter((c) => isCardEligible(c, state) && passesCooldown(c, state))
        .map((c) => ({ card: c, weight: getCardWeight(c, state) }))
        .filter((x) => x.weight > 0);
}
