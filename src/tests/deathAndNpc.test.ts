// Test: death sequence + NPC glow + integrità pack aggiuntivi.
import { describe, expect, it } from 'vitest';
import { applyChoice, finalizeDeath } from '../game/choiceResolver';
import { getAllCards } from '../game/contentLoader';
import { getNpcGlow } from '../components/game/npcStyles';
import { baseState, mkCard } from './_helpers';

describe('Death sequence', () => {
  it('un collasso passa a gameStatus="dying" (non subito a game_over)', () => {
    const state = baseState({ mentalHealth: 1, age: 40 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'Crollo', effects: { mentalHealth: -3, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    const next = applyChoice(state, card, card.choices[0]);
    expect(next.gameStatus).toBe('dying');
    expect(next.exitReason).toBe('mental_collapse');
  });

  it('finalizeDeath → game_over se senza erede', () => {
    const state = baseState({
      gameStatus: 'dying', exitReason: 'mental_collapse',
      heir: { exists: false },
    });
    const next = finalizeDeath(state);
    expect(next.gameStatus).toBe('game_over');
  });

  it('finalizeDeath → succession se con erede', () => {
    const state = baseState({
      gameStatus: 'dying', exitReason: 'natural_death',
      heir: { exists: true, bornAtParentAge: 35 },
    });
    const next = finalizeDeath(state);
    expect(next.gameStatus).toBe('succession');
  });

  it('no-op se non in dying', () => {
    const state = baseState({ gameStatus: 'playing' });
    expect(finalizeDeath(state)).toBe(state);
  });
});

describe('NPC glow', () => {
  it('una carta della duchessa ha glow burgundy', () => {
    const cards = getAllCards();
    const card = cards.find((c) => c.id === 'npc_duchess_meet_01');
    expect(card).toBeDefined();
    const glow = getNpcGlow(card!);
    expect(glow).not.toBeNull();
    expect(glow!.color).toBe('#9B3850');
  });

  it('una carta non-NPC ritorna null', () => {
    const cards = getAllCards();
    const generic = cards.find((c) => c.storyline === 'foundation');
    expect(generic).toBeDefined();
    expect(getNpcGlow(generic!)).toBeNull();
  });

  it('Lorenzo (uni_friend) ha glow verde', () => {
    const cards = getAllCards();
    const card = cards.find((c) => c.id === 'npc_uni_friend_meet_01');
    const glow = getNpcGlow(card!);
    expect(glow?.rgb).toBe('74,140,90');
  });
});

describe('Fix carte famiglia/erede (spawnHeir mancanti)', () => {
  it('family_child_question_01 → have_child accende spawnHeir', () => {
    const cards = getAllCards();
    const card = cards.find((c) => c.id === 'family_child_question_01');
    const choice = card?.choices.find((c) => c.id === 'have_child');
    expect(choice?.spawnHeir).toBe(true);
  });

  it('family_late_parenthood_01 → late_heir accende spawnHeir', () => {
    const cards = getAllCards();
    const card = cards.find((c) => c.id === 'family_late_parenthood_01');
    const choice = card?.choices.find((c) => c.id === 'late_heir');
    expect(choice?.spawnHeir).toBe(true);
  });

  it('family_adoption_successor_01 → adopt_successor accende spawnHeir', () => {
    const cards = getAllCards();
    const card = cards.find((c) => c.id === 'family_adoption_successor_01');
    const choice = card?.choices.find((c) => c.id === 'adopt_successor');
    expect(choice?.spawnHeir).toBe(true);
  });
});

describe('Pack 13 variety', () => {
  it('contiene le carte di varietà', () => {
    const cards = getAllCards();
    expect(cards.find((c) => c.id === 'var_health_checkup_01')).toBeDefined();
    expect(cards.find((c) => c.id === 'var_legacy_writing_01')).toBeDefined();
    expect(cards.find((c) => c.id === 'var_decline_visit_01')).toBeDefined();
  });

  it('var_decline_visit_01 richiede erede', () => {
    const cards = getAllCards();
    const card = cards.find((c) => c.id === 'var_decline_visit_01');
    expect(card?.requirements?.hasHeir).toBe(true);
  });
});
