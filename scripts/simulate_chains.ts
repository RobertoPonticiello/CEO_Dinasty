/**
 * Chain-coverage simulation: plays full runs with the real engine and
 * measures how much the deck reacts to the player's history.
 *
 *   npx tsx scripts/simulate_chains.ts
 */
import { loadAllCards } from '../src/game/contentLoader';
import { selectWeightedCard } from '../src/game/cardSelection';
import { applyChoice, finalizeDeath, performSuccession } from '../src/game/choiceResolver';
import { DEFAULT_INITIAL_STATE } from '../src/game/gameConstants';
import type { Card, GameState } from '../src/game/gameTypes';

// Deterministic LCG so the report is reproducible.
function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

const cards = loadAllCards();
console.log(`Loaded ${cards.length} cards.`);

function reqFlags(card: Card): { all: string[]; any: string[] } {
  const all: string[] = [];
  const any: string[] = [];
  const walk = (r?: typeof card.requirements) => {
    if (!r) return;
    all.push(...(r.flagsAll ?? []));
    any.push(...(r.flagsAny ?? []));
    (r.any ?? []).forEach(walk);
  };
  walk(card.requirements);
  return { all, any };
}

function isHistoryInfluenced(card: Card, state: GameState): boolean {
  const flags = new Set(state.flags);
  const { all, any } = reqFlags(card);
  if (all.some((f) => flags.has(f))) return true;
  if (any.some((f) => flags.has(f))) return true;
  for (const m of card.weightModifiers ?? []) {
    if (m.type === 'flag' && flags.has(m.flag)) return true;
  }
  return false;
}

const RUNS = 300;
let stalls = 0;
let totalCards = 0;
let influenced = 0;
let gen2Influenced = 0;
let gen2Cards = 0;
let maxGen = 1;
const consequencePlays = new Map<string, number>();
let successionMemoryOk = 0;
let successions = 0;

for (let run = 0; run < RUNS; run++) {
  const rng = makeRng(1000 + run * 7919);
  let state = DEFAULT_INITIAL_STATE('Sim', 'In silico', 2026);
  for (let step = 0; step < 400; step++) {
    if (state.gameStatus === 'dying') {
      state = finalizeDeath(state);
      continue;
    }
    if (state.gameStatus === 'succession') {
      const before = state.flags;
      state = performSuccession(state);
      successions++;
      if (state.flags.includes('succession_recent')) successionMemoryOk++;
      void before;
      continue;
    }
    if (state.gameStatus !== 'playing') break;
    const card = selectWeightedCard(cards, state, rng);
    if (!card) { stalls++; break; }
    totalCards++;
    const hit = isHistoryInfluenced(card, state);
    if (hit) influenced++;
    if (state.generation >= 2) {
      gen2Cards++;
      if (hit) gen2Influenced++;
    }
    if (card.id.startsWith('cons_')) {
      consequencePlays.set(card.id, (consequencePlays.get(card.id) ?? 0) + 1);
    }
    const choice = card.choices[Math.floor(rng() * card.choices.length)];
    state = applyChoice(state, card, choice, rng);
    maxGen = Math.max(maxGen, state.generation);
  }
}

console.log(`\nRuns: ${RUNS} · stalls (no eligible card): ${stalls}`);
console.log(`Cards drawn: ${totalCards} (avg ${(totalCards / RUNS).toFixed(1)}/run) · max generation: ${maxGen}`);
console.log(`HISTORY-INFLUENCED draws: ${influenced} (${((100 * influenced) / totalCards).toFixed(1)}%)`);
if (gen2Cards > 0) {
  console.log(`  └ generation 2+: ${((100 * gen2Influenced) / gen2Cards).toFixed(1)}% of ${gen2Cards} draws`);
}
console.log(`Successions: ${successions} · with dynasty memory seeded: ${successionMemoryOk}`);
console.log(`\nBlock-20 consequence cards played:`);
const sorted = [...consequencePlays.entries()].sort((a, b) => b[1] - a[1]);
for (const [id, n] of sorted) console.log(`  ${String(n).padStart(4)}× ${id}`);
const totalCons = sorted.reduce((a, [, n]) => a + n, 0);
console.log(`  TOTAL: ${totalCons} (${(totalCons / RUNS).toFixed(2)} per run)`);
