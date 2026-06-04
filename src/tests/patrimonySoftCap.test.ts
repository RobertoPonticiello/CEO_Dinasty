// Test: il patrimonio può superare 100 (fino al hard cap), ma classe sociale,
// success-check ed eligibilità lo trattano come fermo a 100.
import { describe, expect, it } from 'vitest';
import { applyChoice, computeSuccessChance } from '../game/choiceResolver';
import { socialClass, patrimonyForLogic, matchesStatRequirements } from '../game/gameUtils';
import { baseState, mkCard } from './_helpers';

describe('Patrimonio — soft cap a 100', () => {
  it('il valore reale può superare 100', () => {
    const state = baseState({ patrimony: 95 });
    const card = mkCard({
      id: 'c',
      choices: [
        { id: 'a', label: 'A', effects: { patrimony: 60, timeYears: 1 } },
        { id: 'b', label: 'B', effects: { timeYears: 1 } },
      ],
    });
    expect(applyChoice(state, card, card.choices[0]).patrimony).toBe(155);
  });

  it('patrimonyForLogic satura a 100', () => {
    expect(patrimonyForLogic(155)).toBe(100);
    expect(patrimonyForLogic(80)).toBe(80);
  });

  it('socialClass resta 10 oltre 100', () => {
    expect(socialClass(155)).toBe(10);
    expect(socialClass(1000)).toBe(10);
  });

  it('un requisito maxPatrimony:100 resta soddisfatto con patrimonio 150', () => {
    const state = baseState({ patrimony: 150 });
    expect(matchesStatRequirements({ maxPatrimony: 100 }, state)).toBe(true);
  });

  it('il success-check non sfora oltre il contributo di 100', () => {
    const check = { baseChance: 0, difficulty: 0, statModifiers: { patrimony: 1 } };
    const at150 = computeSuccessChance(check, baseState({ patrimony: 150 }));
    const at100 = computeSuccessChance(check, baseState({ patrimony: 100 }));
    expect(at150).toBe(at100);
  });
});
