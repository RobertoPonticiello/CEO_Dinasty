// Test sistemi Debito + Banner emblema + Nerf skills + NPC trigger.
import { describe, expect, it } from 'vitest';
import { applyChoice } from '../game/choiceResolver';
import { selectWeightedCard } from '../game/cardSelection';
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

  it('decay: -1 patrimonio per CARTA giocata se debt > 0', () => {
    const state = baseState({ patrimony: 50, debt: 25 });
    const cardLong = mkCard({
      id: 'c1',
      choices: [
        { id: 'a', label: 'Anni', effects: { timeYears: 4 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, cardLong, cardLong.choices[0]).patrimony).toBe(49);
  });

  it('counter cardsSinceLastRepayOffer cresce di 1 a ogni carta se debt > 0', () => {
    const state = baseState({ patrimony: 50, debt: 20, cardsSinceLastRepayOffer: 2 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).cardsSinceLastRepayOffer).toBe(3);
  });
});

describe('Selector — carta repay forzata', () => {
  it('dopo 5 carte con debt > 0 forza la repay-card', () => {
    const cards = getAllCards();
    const state = baseState({
      patrimony: 50, debt: 20,
      cardsSinceLastRepayOffer: 5,
      flags: ['emblem_indebted'],
      age: 35, status: 'employee',
    });
    expect(selectWeightedCard(cards, state)?.id).toBe('ext_debt_repay_window_01');
  });

  it('sotto la soglia (4) NON forza la repay-card', () => {
    const cards = getAllCards();
    const state = baseState({
      patrimony: 50, debt: 20,
      cardsSinceLastRepayOffer: 4,
      flags: ['emblem_indebted'],
      age: 35, status: 'employee',
    });
    expect(selectWeightedCard(cards, state, () => 0)?.id).not.toBe('ext_debt_repay_window_01');
  });
});

describe('Banner emblema', () => {
  it('quando viene aggiunto un emblema, pendingEmblemBanner viene settato', () => {
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'Prestito', effects: { timeYears: 1 }, flagsAdd: ['education_debt'] },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    const next = applyChoice(baseState({ patrimony: 50 }), card, card.choices[0]);
    expect(next.pendingEmblemBanner).toBe('emblem_indebted');
  });

  it('non si setta se l\'emblema era già presente', () => {
    const state = baseState({ patrimony: 50, debt: 20, flags: ['emblem_indebted'] });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).pendingEmblemBanner).toBeNull();
  });

  it('sblocca emblema_maturity automaticamente a età ≥ 50', () => {
    const state = baseState({ age: 49, skills: 3 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { timeYears: 2 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    const next = applyChoice(state, card, card.choices[0]);
    expect(next.flags).toContain('emblem_maturity');
    expect(next.pendingEmblemBanner).toBe('emblem_maturity');
  });
});

describe('Nerf skills — rendimenti decrescenti', () => {
  it('skills 0-3 → 100% del gain', () => {
    const state = baseState({ skills: 0 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { skills: 2, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).skills).toBe(2);
  });

  it('skills 4-5 → 50% del gain (2 → 1)', () => {
    const state = baseState({ skills: 5 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { skills: 2, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).skills).toBe(6);
  });

  it('skills 8+ → micro-gain sparisce (delta 2 → 0)', () => {
    const state = baseState({ skills: 8 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { skills: 2, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    // 2 * 0.1 = 0.2 → < 1 e current >= 8 → 0 (severa)
    expect(applyChoice(state, card, card.choices[0]).skills).toBe(8);
  });

  it('le penalità (delta negativo) non sono ridotte', () => {
    const state = baseState({ skills: 9 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { skills: -2, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).skills).toBe(7);
  });
});

describe('Nerf reputazione — rendimenti decrescenti', () => {
  it('reputazione 5 → 50% (delta 2 → 1)', () => {
    const state = baseState({ reputation: 5 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { reputation: 2, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).reputation).toBe(6);
  });

  it('reputazione 9 → micro-gain sparisce', () => {
    const state = baseState({ reputation: 9 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { reputation: 2, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).reputation).toBe(9);
  });

  it('penalità reputazione applicate al 100%', () => {
    const state = baseState({ reputation: 9 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { reputation: -3, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).reputation).toBe(6);
  });
});

describe('NPC encounters (pack 12)', () => {
  it('contiene la storyline duchess', () => {
    const cards = getAllCards();
    expect(cards.find((c) => c.id === 'npc_duchess_meet_01')).toBeDefined();
    expect(cards.find((c) => c.id === 'npc_duchess_chat_01')).toBeDefined();
    expect(cards.find((c) => c.id === 'npc_duchess_proposal_01')).toBeDefined();
  });

  it('proposta della duchessa richiede flag interest', () => {
    const cards = getAllCards();
    const proposal = cards.find((c) => c.id === 'npc_duchess_proposal_01');
    expect(proposal?.requirements?.flagsAll).toContain('duchess_interest');
  });

  it('la proposta della duchessa spawna un erede', () => {
    const cards = getAllCards();
    const proposal = cards.find((c) => c.id === 'npc_duchess_proposal_01');
    const marryChoice = proposal?.choices.find((c) => c.id === 'marry_her');
    expect(marryChoice?.spawnHeir).toBe(true);
  });

  it('la prima carta della duchessa è eleggibile solo se ricco + reputato + età 26-45 + non sposato', () => {
    const cards = getAllCards();
    const tooYoung = baseState({ age: 22, patrimony: 50, reputation: 6, status: 'manager' });
    expect(selectWeightedCard([cards.find((c) => c.id === 'npc_duchess_meet_01')!], tooYoung)).toBeNull();
    const okState = baseState({ age: 32, patrimony: 50, reputation: 6, status: 'manager' });
    expect(selectWeightedCard([cards.find((c) => c.id === 'npc_duchess_meet_01')!], okState)?.id).toBe('npc_duchess_meet_01');
  });
});
