import { describe, expect, it } from 'vitest';
import { applyChoice, computeSuccessChance, performSuccession } from '../game/choiceResolver';
import { baseState, mkCard } from './_helpers';
describe('applyChoice — effetti, clamp, flag, trajectory', () => {
    it('applica effetti e clampa', () => {
        const state = baseState({ mentalHealth: 5, patrimony: 10, reputation: 5, skills: 0 });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { mentalHealth: -7, patrimony: 200, timeYears: 1 } },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.mentalHealth).toBe(0);
        expect(next.patrimony).toBe(100);
    });
    it('aggiunge/rimuove flag senza duplicare', () => {
        const state = baseState({ flags: ['x', 'y'] });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { timeYears: 1 }, flagsAdd: ['x', 'z'], flagsRemove: ['y'] },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect([...next.flags].sort()).toEqual(['x', 'z']);
    });
    it('incrementa trajectoryScores', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { timeYears: 1 }, trajectoryEffects: { founder: 3, corporate: 1 } },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(baseState(), card, card.choices[0]);
        expect(next.trajectoryScores.founder).toBe(3);
        expect(next.trajectoryScores.corporate).toBe(1);
    });
});
describe('applyChoice — status', () => {
    it('statusTransition diretta', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { timeYears: 1 }, statusTransition: { to: 'employee' } },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        expect(applyChoice(baseState({ status: 'student', age: 22 }), card, card.choices[0]).status).toBe('employee');
    });
    it('statusSet diretto verso retired', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { timeYears: 1 }, statusSet: 'retired' },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        expect(applyChoice(baseState({ status: 'ceo', age: 68 }), card, card.choices[0]).status).toBe('retired');
    });
    it('statusTransition condizionale con if/elseTo', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                {
                    id: 'a', label: 'A', effects: { timeYears: 1 },
                    statusTransition: {
                        type: 'conditional',
                        rules: [
                            { if: { minSkills: 2 }, to: 'founder' },
                            { elseTo: 'unemployed' },
                        ],
                    },
                },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        expect(applyChoice(baseState({ status: 'student', skills: 3 }), card, card.choices[0]).status).toBe('founder');
        expect(applyChoice(baseState({ status: 'student', skills: 0 }), card, card.choices[0]).status).toBe('unemployed');
    });
    it('promozione automatica child → student al 14esimo anno', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { timeYears: 2 } },
                { id: 'b', label: 'B', effects: { timeYears: 2 } },
            ],
        });
        const next = applyChoice(baseState({ status: 'child', age: 13 }), card, card.choices[0]);
        expect(next.age).toBe(15);
        expect(next.status).toBe('student');
    });
});
describe('applyChoice — vittoria e morti', () => {
    it('vittoria numerica quando patrimony>=100, reputation>=8, erede esiste', () => {
        const state = baseState({
            patrimony: 95, reputation: 8, heir: { exists: true, bornAtParentAge: 30 }, age: 60,
        });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { patrimony: 10, timeYears: 1 } },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.gameStatus).toBe('victory');
    });
    it('vittoria via flag victory_dynasty_dominant (con condizioni numeriche)', () => {
        const state = baseState({
            patrimony: 100, reputation: 9, heir: { exists: true, bornAtParentAge: 35 }, age: 70,
        });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { timeYears: 1 }, flagsAdd: ['victory_dynasty_dominant'] },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        expect(applyChoice(state, card, card.choices[0]).gameStatus).toBe('victory');
    });
    it('game_over senza erede su mental_collapse', () => {
        const state = baseState({ mentalHealth: 1, age: 40 });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { mentalHealth: -3, timeYears: 1 } },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.gameStatus).toBe('game_over');
        expect(next.exitReason).toBe('mental_collapse');
    });
    it('succession con erede', () => {
        const state = baseState({
            patrimony: 1, age: 40, heir: { exists: true, bornAtParentAge: 30 },
        });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'A', effects: { patrimony: -5, timeYears: 1 } },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        expect(applyChoice(state, card, card.choices[0]).gameStatus).toBe('succession');
    });
    it('salva entry in cardHistory con shownAtAge pre-avanzamento', () => {
        const state = baseState({ age: 20, generation: 2 });
        const card = mkCard({ id: 'card-x' });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.cardHistory).toHaveLength(1);
        expect(next.cardHistory[0]).toMatchObject({
            cardId: 'card-x', choiceId: 'a', generation: 2, shownAtAge: 20,
        });
    });
});
describe('applyChoice — successCheck', () => {
    const successCheck = {
        baseChance: 50, difficulty: 0,
        statModifiers: { skills: 5, reputation: 2, socialClass: 2 },
        flagModifiers: [{ flag: 'lucky', add: 20 }, { flag: 'cursed', add: -30 }],
        minChance: 5, maxChance: 95,
    };
    it('computeSuccessChance somma stat modifiers', () => {
        // 50 + 5*3 + 2*5 + 2*4 = 50 + 15 + 10 + 8 = 83
        const state = baseState({ skills: 3, reputation: 5, patrimony: 40 });
        expect(computeSuccessChance(successCheck, state)).toBe(83);
    });
    it('computeSuccessChance applica flagModifiers positivi e negativi', () => {
        const base = baseState({ skills: 0, reputation: 0, patrimony: 0 });
        // base = 50
        expect(computeSuccessChance(successCheck, base)).toBe(50);
        expect(computeSuccessChance(successCheck, { ...base, flags: ['lucky'] })).toBe(70);
        expect(computeSuccessChance(successCheck, { ...base, flags: ['cursed'] })).toBe(20);
    });
    it('computeSuccessChance clampa fra minChance e maxChance', () => {
        const sc = { baseChance: 200, difficulty: 0, minChance: 5, maxChance: 95 };
        expect(computeSuccessChance(sc, baseState())).toBe(95);
        expect(computeSuccessChance({ ...sc, baseChance: -100 }, baseState())).toBe(5);
    });
    it('applyChoice applica successEffects su success (rng=0)', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                {
                    id: 'a', label: 'A',
                    effects: { timeYears: 1 },
                    successCheck: { baseChance: 100, difficulty: 0, minChance: 5, maxChance: 95 },
                    successEffects: { patrimony: 10, flagsAdd: ['traction_signal'] },
                    failureEffects: { patrimony: -10 },
                },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(baseState({ patrimony: 30 }), card, card.choices[0], () => 0);
        expect(next.patrimony).toBe(40);
        expect(next.flags).toContain('traction_signal');
        expect(next.lastOutcome).toBe('success');
    });
    it('applyChoice applica failureEffects su failure (rng=0.99)', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                {
                    id: 'a', label: 'A',
                    effects: { timeYears: 1 },
                    successCheck: { baseChance: 0, difficulty: 50, minChance: 5, maxChance: 95 },
                    successEffects: { patrimony: 10 },
                    failureEffects: { patrimony: -5, flagsAdd: ['fundraising_failed'] },
                },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(baseState({ patrimony: 30 }), card, card.choices[0], () => 0.99);
        expect(next.patrimony).toBe(25);
        expect(next.flags).toContain('fundraising_failed');
        expect(next.lastOutcome).toBe('failure');
    });
});
describe('performSuccession', () => {
    it('crea nuovo personaggio con stat fresche', () => {
        const state = baseState({
            gameStatus: 'succession',
            generation: 2, dynasty: { ...baseState().dynasty, generation: 2 },
            age: 75, mentalHealth: 0, patrimony: 80, reputation: 9, skills: 8,
            heir: { exists: true, bornAtParentAge: 40 },
            exitReason: 'natural_death',
        });
        const next = performSuccession(state);
        expect(next.gameStatus).toBe('playing');
        expect(next.generation).toBe(3);
        expect(next.age).toBe(35);
        expect(next.mentalHealth).toBe(5);
        expect(next.skills).toBe(0);
        expect(next.patrimony).toBe(70);
        expect(next.reputation).toBe(7);
        expect(next.heir.exists).toBe(false);
    });
});
