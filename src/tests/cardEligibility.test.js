import { describe, expect, it } from 'vitest';
import { isCardEligible, passesCooldown } from '../game/cardEligibility';
import { baseState, mkCard } from './_helpers';
describe('isCardEligible', () => {
    it('rispetta minPatrimony', () => {
        const card = mkCard({ id: 'c', requirements: { minPatrimony: 50 } });
        expect(isCardEligible(card, baseState({ patrimony: 30 }))).toBe(false);
        expect(isCardEligible(card, baseState({ patrimony: 60 }))).toBe(true);
    });
    it('rispetta lifePhases', () => {
        const card = mkCard({ id: 'c', lifePhases: ['formation'] });
        expect(isCardEligible(card, baseState({ age: 5 }))).toBe(false);
        expect(isCardEligible(card, baseState({ age: 22 }))).toBe(true);
    });
    it('rispetta statusRequired', () => {
        const card = mkCard({ id: 'c', statusRequired: ['student'] });
        expect(isCardEligible(card, baseState({ status: 'child' }))).toBe(false);
        expect(isCardEligible(card, baseState({ status: 'student' }))).toBe(true);
    });
    it('any: almeno un ramo deve essere vero', () => {
        const card = mkCard({
            id: 'c',
            requirements: {
                any: [
                    { minSkills: 5 },
                    { flagsAny: ['elite_school'] },
                ],
            },
        });
        expect(isCardEligible(card, baseState({ skills: 0, flags: [] }))).toBe(false);
        expect(isCardEligible(card, baseState({ skills: 5 }))).toBe(true);
        expect(isCardEligible(card, baseState({ skills: 0, flags: ['elite_school'] }))).toBe(true);
    });
    it('rispetta flagsAll e flagsNone', () => {
        const all = mkCard({ id: 'c', requirements: { flagsAll: ['a', 'b'] } });
        expect(isCardEligible(all, baseState({ flags: ['a'] }))).toBe(false);
        expect(isCardEligible(all, baseState({ flags: ['a', 'b'] }))).toBe(true);
        const none = mkCard({ id: 'd', requirements: { flagsNone: ['x'] } });
        expect(isCardEligible(none, baseState({ flags: ['x'] }))).toBe(false);
        expect(isCardEligible(none, baseState({ flags: [] }))).toBe(true);
    });
    it('rispetta flagsAny', () => {
        const card = mkCard({ id: 'c', requirements: { flagsAny: ['exit_done', 'startup_success'] } });
        expect(isCardEligible(card, baseState({ flags: [] }))).toBe(false);
        expect(isCardEligible(card, baseState({ flags: ['startup_success'] }))).toBe(true);
    });
    it('rispetta hasHeir: true', () => {
        const card = mkCard({ id: 'c', requirements: { hasHeir: true } });
        expect(isCardEligible(card, baseState({ heir: { exists: false } }))).toBe(false);
        expect(isCardEligible(card, baseState({ heir: { exists: true, bornAtParentAge: 30 } }))).toBe(true);
    });
    it('rispetta hasHeir: false', () => {
        const card = mkCard({ id: 'c', requirements: { hasHeir: false } });
        expect(isCardEligible(card, baseState({ heir: { exists: true, bornAtParentAge: 30 } }))).toBe(false);
        expect(isCardEligible(card, baseState({ heir: { exists: false } }))).toBe(true);
    });
});
describe('passesCooldown', () => {
    it('blocca la carta se maxOccurrences è raggiunto in questa generazione', () => {
        const card = mkCard({ id: 'c', maxOccurrences: 1 });
        const state = baseState({
            cardHistory: [{ cardId: 'c', shownAtAge: 5, generation: 1, choiceId: 'a' }],
        });
        expect(passesCooldown(card, state)).toBe(false);
    });
    it('blocca la carta se cooldownYears non è ancora passato', () => {
        const card = mkCard({ id: 'c', cooldownYears: 5, maxOccurrences: null });
        const state = baseState({
            age: 12,
            cardHistory: [{ cardId: 'c', shownAtAge: 10, generation: 1 }],
        });
        expect(passesCooldown(card, state)).toBe(false);
        expect(passesCooldown(card, baseState({ age: 16, cardHistory: state.cardHistory }))).toBe(true);
    });
    it('non conta occorrenze di altre generazioni', () => {
        const card = mkCard({ id: 'c', maxOccurrences: 1 });
        const state = baseState({
            generation: 2,
            cardHistory: [{ cardId: 'c', shownAtAge: 5, generation: 1 }],
        });
        expect(passesCooldown(card, state)).toBe(true);
    });
});
