import { DEFAULT_INITIAL_STATE } from '../game/gameConstants';
export function baseState(overrides = {}) {
    const s = DEFAULT_INITIAL_STATE('Test', 'M', 2026);
    return { ...s, ...overrides };
}
export function mkCard(partial) {
    return {
        title: partial.title ?? 'T',
        text: partial.text ?? 'X',
        weightBase: partial.weightBase ?? 5,
        choices: partial.choices ?? [
            { id: 'a', label: 'A', effects: { timeYears: 1 } },
            { id: 'b', label: 'B', effects: { timeYears: 1 } },
        ],
        ...partial,
    };
}
