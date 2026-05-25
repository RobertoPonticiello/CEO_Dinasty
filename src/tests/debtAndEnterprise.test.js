import { describe, expect, it } from 'vitest';
import { applyChoice } from '../game/choiceResolver';
import { getAllCards } from '../game/contentLoader';
import { baseState, mkCard } from './_helpers';
describe('Sistema Debito', () => {
    it('contrarre debito imposta emblem_indebted e debt > 0', () => {
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'Prestito', effects: { timeYears: 1 }, flagsAdd: ['education_debt'] },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(baseState({ patrimony: 50 }), card, card.choices[0]);
        expect(next.debt).toBe(15);
        expect(next.flags).toContain('emblem_indebted');
    });
    it('decay annuale del patrimonio: -8% di debt × anni', () => {
        const state = baseState({ patrimony: 50, debt: 25 });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'Anni', effects: { timeYears: 4 } },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        // erosione = round(25 * 0.08 * 4) = 8 → 50 - 8 = 42
        expect(next.patrimony).toBe(42);
    });
    it('debt_repay_full azzera il debito e rimuove l\'emblema', () => {
        const state = baseState({ patrimony: 60, debt: 30, flags: ['emblem_indebted'] });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'Estingui', effects: { patrimony: -20, timeYears: 1 }, flagsAdd: ['debt_repay_full'] },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.debt).toBe(0);
        expect(next.flags).not.toContain('emblem_indebted');
        expect(next.lastDebtRepayAge).toBe(state.age);
    });
    it('debt_repay_partial riduce -10 e mantiene emblema se > 0', () => {
        const state = baseState({ patrimony: 60, debt: 30, flags: ['emblem_indebted'] });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'Parziale', effects: { patrimony: -10, timeYears: 1 }, flagsAdd: ['debt_repay_partial'] },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.debt).toBe(20);
        expect(next.flags).toContain('emblem_indebted');
    });
});
describe('Modalità IMPRESA', () => {
    it('si attiva quando status diventa founder', () => {
        const state = baseState({ status: 'student', age: 24 });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'Fondo', effects: { timeYears: 1 }, statusSet: 'founder' },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.enterpriseMode.active).toBe(true);
        expect(next.enterpriseMode.sinceAge).toBeGreaterThanOrEqual(24);
        expect(next.flags).toContain('emblem_enterprise_mode');
    });
    it('si disattiva quando status torna employee', () => {
        const state = baseState({
            status: 'founder', age: 35,
            enterpriseMode: { active: true, sinceAge: 30, stage: 'idea', failedChecks: 0 },
            flags: ['emblem_enterprise_mode'],
        });
        const card = mkCard({
            id: 'c',
            choices: [
                { id: 'a', label: 'Mi arrendo', effects: { timeYears: 1 }, statusSet: 'employee' },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0]);
        expect(next.enterpriseMode.active).toBe(false);
        expect(next.flags).not.toContain('emblem_enterprise_mode');
    });
    it('2 successCheck falliti consecutivi → exit forzato', () => {
        const state = baseState({
            status: 'founder', age: 32,
            enterpriseMode: { active: true, sinceAge: 30, stage: 'mvp', failedChecks: 1 },
            flags: ['emblem_enterprise_mode'],
        });
        const card = mkCard({
            id: 'c',
            tags: ['startup', 'founder'],
            choices: [
                {
                    id: 'a', label: 'Tento',
                    effects: { timeYears: 1 },
                    successCheck: { baseChance: 0, difficulty: 50 },
                    successEffects: { patrimony: 10 },
                    failureEffects: { patrimony: -5 },
                },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        // rng=0.99 → fallisce
        const next = applyChoice(state, card, card.choices[0], () => 0.99);
        expect(next.enterpriseMode.active).toBe(false);
        expect(next.flags).toContain('enterprise_forced_exit');
    });
    it('un successo resetta il contatore failedChecks', () => {
        const state = baseState({
            status: 'founder', age: 32,
            enterpriseMode: { active: true, sinceAge: 30, stage: 'mvp', failedChecks: 1 },
            flags: ['emblem_enterprise_mode'],
        });
        const card = mkCard({
            id: 'c',
            tags: ['startup'],
            choices: [
                {
                    id: 'a', label: 'Tento',
                    effects: { timeYears: 1 },
                    successCheck: { baseChance: 100, difficulty: 0 },
                    successEffects: { patrimony: 5 },
                    failureEffects: { patrimony: -5 },
                },
                { id: 'b', label: 'B', effects: { timeYears: 1 } },
            ],
        });
        const next = applyChoice(state, card, card.choices[0], () => 0);
        expect(next.enterpriseMode.active).toBe(true);
        expect(next.enterpriseMode.failedChecks).toBe(0);
    });
});
describe('Carta repay debito', () => {
    it('compare nel pack 11 ed è eleggibile solo con emblem_indebted', () => {
        const cards = getAllCards();
        const repay = cards.find((c) => c.id === 'ext_debt_repay_window_01');
        expect(repay).toBeDefined();
        expect(repay?.requirements?.flagsAny).toContain('emblem_indebted');
        expect(repay?.cooldownYears).toBe(5);
    });
});
