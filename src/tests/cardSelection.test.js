import { describe, expect, it } from 'vitest';
import { selectWeightedCard } from '../game/cardSelection';
import { getAllCards } from '../game/contentLoader';
import { baseState, mkCard } from './_helpers';
describe('selectWeightedCard', () => {
    it('ritorna null se nessuna carta è eleggibile', () => {
        const card = mkCard({ id: 'c', requirements: { minPatrimony: 9999 } });
        expect(selectWeightedCard([card], baseState())).toBeNull();
    });
    it('seleziona deterministicamente in base al rng', () => {
        const a = mkCard({ id: 'a', weightBase: 1 });
        const b = mkCard({ id: 'b', weightBase: 9 });
        expect(selectWeightedCard([a, b], baseState(), () => 0)?.id).toBe('a');
        expect(selectWeightedCard([a, b], baseState(), () => 0.5)?.id).toBe('b');
    });
    it('estrae una carta valida dal bundle 01-10 per età 6 / status child', () => {
        const cards = getAllCards();
        expect(cards.length).toBeGreaterThanOrEqual(350);
        const card = selectWeightedCard(cards, baseState({ age: 6, status: 'child' }));
        expect(card).not.toBeNull();
    });
    it('carte late-game appaiono solo con patrimonio alto', () => {
        const cards = getAllCards();
        // Carta del block 10 con minPatrimony 100 deve essere visibile solo se patrimony è altissimo
        const lateCard = cards.find((c) => c.id === 'wealth_final_victory_gate_01');
        expect(lateCard).toBeDefined();
        // Stato medio non la pesca mai
        const lowState = baseState({ age: 50, status: 'ceo', patrimony: 40, reputation: 5 });
        expect(selectWeightedCard([lateCard], lowState)).toBeNull();
        // Stato compatibile sì
        const highState = baseState({
            age: 60, status: 'ceo', patrimony: 100, reputation: 9,
            heir: { exists: true, bornAtParentAge: 30 },
        });
        expect(selectWeightedCard([lateCard], highState)).not.toBeNull();
    });
});
