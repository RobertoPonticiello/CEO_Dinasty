import { describe, expect, it } from 'vitest';
import { antiSnowballBonus, getCardWeight } from '../game/cardWeights';
import { baseState, mkCard } from './_helpers';
describe('getCardWeight', () => {
    it('weightBase senza modifiers', () => {
        const card = mkCard({ id: 'c', weightBase: 7 });
        expect(getCardWeight(card, baseState())).toBe(7);
    });
    it('modifier type=flag', () => {
        const card = mkCard({
            id: 'c', weightBase: 5,
            weightModifiers: [{ type: 'flag', flag: 'elite_school', add: 3 }],
        });
        expect(getCardWeight(card, baseState({ flags: [] }))).toBe(5);
        expect(getCardWeight(card, baseState({ flags: ['elite_school'] }))).toBe(8);
    });
    it('modifier type=notFlag', () => {
        const card = mkCard({
            id: 'c', weightBase: 5,
            weightModifiers: [{ type: 'notFlag', flag: 'has_degree', add: 4 }],
        });
        expect(getCardWeight(card, baseState({ flags: [] }))).toBe(9);
        expect(getCardWeight(card, baseState({ flags: ['has_degree'] }))).toBe(5);
    });
    it('modifier type=stat', () => {
        const card = mkCard({
            id: 'c', weightBase: 5,
            weightModifiers: [
                { type: 'stat', stat: 'reputation', operator: '>=', value: 5, add: 3 },
                { type: 'stat', stat: 'patrimony', operator: '<=', value: 20, add: 2 },
            ],
        });
        expect(getCardWeight(card, baseState({ reputation: 4, patrimony: 50 }))).toBe(5);
        expect(getCardWeight(card, baseState({ reputation: 5, patrimony: 50 }))).toBe(8);
        expect(getCardWeight(card, baseState({ reputation: 6, patrimony: 10 }))).toBe(10);
    });
    it('modifier type=lifePhase', () => {
        const card = mkCard({
            id: 'c', weightBase: 2,
            weightModifiers: [{ type: 'lifePhase', lifePhase: 'legacy', add: 5 }],
        });
        expect(getCardWeight(card, baseState({ age: 30 }))).toBe(2); // building
        expect(getCardWeight(card, baseState({ age: 72 }))).toBe(7); // legacy
    });
    it('modifier type=status', () => {
        const card = mkCard({
            id: 'c', weightBase: 2,
            weightModifiers: [{ type: 'status', status: 'manager', add: 3 }],
        });
        expect(getCardWeight(card, baseState({ status: 'employee' }))).toBe(2);
        expect(getCardWeight(card, baseState({ status: 'manager' }))).toBe(5);
    });
    it('modifier type=trajectory', () => {
        const card = mkCard({
            id: 'c', weightBase: 2,
            weightModifiers: [{ type: 'trajectory', trajectory: 'founder', operator: '>=', value: 3, add: 4 }],
        });
        const low = baseState();
        expect(getCardWeight(card, low)).toBe(2);
        const high = baseState();
        high.trajectoryScores.founder = 5;
        expect(getCardWeight(card, high)).toBe(6);
    });
    it('peso minimo è 0', () => {
        const card = mkCard({
            id: 'c', weightBase: 1,
            weightModifiers: [{ type: 'flag', flag: 'x', add: -100 }],
        });
        expect(getCardWeight(card, baseState({ flags: ['x'] }))).toBe(0);
    });
});
describe('antiSnowballBonus', () => {
    it('aggiunge bonus per tag late-game quando patrimony >= 80', () => {
        const card = mkCard({ id: 'c', tags: ['regulation'] });
        expect(antiSnowballBonus(card, baseState({ patrimony: 70 }))).toBe(0);
        expect(antiSnowballBonus(card, baseState({ patrimony: 80 }))).toBe(3);
    });
    it('aggiunge ulteriore bonus per tag extreme quando patrimony >= 90', () => {
        const card = mkCard({ id: 'c', tags: ['antitrust', 'regulation'] });
        expect(antiSnowballBonus(card, baseState({ patrimony: 80 }))).toBe(3); // solo high
        expect(antiSnowballBonus(card, baseState({ patrimony: 95 }))).toBe(8); // 3 + 5
    });
    it('non aggiunge bonus per carte senza tag rilevanti', () => {
        const card = mkCard({ id: 'c', tags: ['family'] });
        expect(antiSnowballBonus(card, baseState({ patrimony: 95 }))).toBe(0);
    });
});
