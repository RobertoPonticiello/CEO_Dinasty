import { create } from 'zustand';
import type { Card, GameState } from '../game/gameTypes';
import { DEFAULT_INITIAL_STATE, FAMILY_MOTTOS, FAMILY_NAMES } from '../game/gameConstants';
import { selectWeightedCard } from '../game/cardSelection';
import { applyChoice as resolverApplyChoice, performSuccession } from '../game/choiceResolver';
import { getAllCards } from '../game/contentLoader';
import { loadLatestGame, saveGame, deleteSave, hasSave, archiveCompletedRun } from '../services/saves';
import { syncSaveToCloud } from '../services/cloudSync';

export type Screen = 'start' | 'game' | 'succession' | 'game_over' | 'victory' | 'archive' | 'cv';

interface GameStore {
  gameState: GameState | null;
  currentCard: Card | null;
  isLoading: boolean;
  hasExistingSave: boolean;
  screen: Screen;
  init(): Promise<void>;
  startNewGame(family?: string, motto?: string): void;
  continueGame(): Promise<void>;
  makeChoice(choiceId: string): Promise<void>;
  performSuccessionNow(): void;
  goToArchive(): void;
  goToStart(): void;
  goToCV(): void;
  goToGame(): void;
  resetGame(): Promise<void>;
  save(): Promise<void>;
  dismissFeedback(): void;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function decideScreen(state: GameState | null): Screen {
  if (!state) return 'start';
  if (state.gameStatus === 'game_over') return 'game_over';
  if (state.gameStatus === 'victory') return 'victory';
  if (state.gameStatus === 'succession') return 'succession';
  return 'game';
}

// Avanza tempo fino a trovare una carta eleggibile.
// Necessario perché la fase di vita 0-13 può avere "anni vuoti".
function drawNextWithFastForward(state: GameState): { card: Card | null; state: GameState } {
  if (state.gameStatus !== 'playing') return { card: null, state };
  const allCards = getAllCards();
  let working = state;
  let card = selectWeightedCard(allCards, working);
  let safety = 0;
  while (!card && working.age < 100 && safety < 120) {
    const newAge = working.age + 1;
    // Promozione automatica child→student a 14, e poi student→unemployed se serve a 19
    let nextStatus = working.status;
    if (nextStatus === 'child' && newAge >= 14) nextStatus = 'student';
    working = { ...working, age: newAge, status: nextStatus };
    card = selectWeightedCard(allCards, working);
    safety++;
  }
  return { card, state: working };
}

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: null,
  currentCard: null,
  isLoading: true,
  hasExistingSave: false,
  screen: 'start',

  async init() {
    set({ isLoading: true });
    try {
      // Forza il parse dei content pack subito (per intercettare errori in dev)
      getAllCards();
      const exists = await hasSave();
      set({ hasExistingSave: exists, isLoading: false });
    } catch (err) {
      console.warn('[store] init failed', err);
      set({ isLoading: false });
    }
  },

  startNewGame(family, motto) {
    const fam = family ?? pickRandom(FAMILY_NAMES);
    const mott = motto ?? pickRandom(FAMILY_MOTTOS);
    const yearNow = new Date().getFullYear();
    const fresh = DEFAULT_INITIAL_STATE(fam, mott, yearNow);
    const { card, state: advanced } = drawNextWithFastForward(fresh);
    const stateWithCard: GameState = { ...advanced, currentCardId: card?.id };
    set({ gameState: stateWithCard, currentCard: card, screen: decideScreen(stateWithCard) });
    void get().save();
  },

  async continueGame() {
    set({ isLoading: true });
    try {
      const loaded = await loadLatestGame();
      if (!loaded) {
        set({ isLoading: false });
        get().startNewGame();
        return;
      }
      const { card, state: advanced } = drawNextWithFastForward(loaded);
      set({
        gameState: { ...advanced, currentCardId: card?.id },
        currentCard: card,
        screen: decideScreen(advanced),
        isLoading: false,
      });
    } catch (err) {
      console.warn('[store] continueGame failed', err);
      set({ isLoading: false });
      get().startNewGame();
    }
  },

  async makeChoice(choiceId) {
    const { gameState, currentCard } = get();
    if (!gameState || !currentCard) return;
    const choice = currentCard.choices.find((c) => c.id === choiceId);
    if (!choice) return;
    const postChoice = resolverApplyChoice(gameState, currentCard, choice);
    const { card: nextCard, state: nextState } = drawNextWithFastForward(postChoice);
    const stateWithCard: GameState = { ...nextState, currentCardId: nextCard?.id };
    set({
      gameState: stateWithCard,
      currentCard: nextCard,
      screen: decideScreen(stateWithCard),
    });
    await get().save();
    if (stateWithCard.gameStatus === 'game_over' || stateWithCard.gameStatus === 'victory') {
      try { await archiveCompletedRun(stateWithCard); } catch { /* ignore */ }
    }
  },

  performSuccessionNow() {
    const { gameState } = get();
    if (!gameState || gameState.gameStatus !== 'succession') return;
    const postSucc = performSuccession(gameState);
    const { card: nextCard, state: nextState } = drawNextWithFastForward(postSucc);
    const stateWithCard: GameState = { ...nextState, currentCardId: nextCard?.id };
    set({
      gameState: stateWithCard,
      currentCard: nextCard,
      screen: decideScreen(stateWithCard),
    });
    void get().save();
  },

  dismissFeedback() {
    const { gameState } = get();
    if (!gameState) return;
    set({ gameState: { ...gameState, lastEducationalFeedback: null } });
  },

  goToArchive() { set({ screen: 'archive' }); },
  goToStart() { set({ screen: 'start' }); },
  goToCV() { set({ screen: 'cv' }); },
  goToGame() {
    const { gameState } = get();
    if (gameState) set({ screen: decideScreen(gameState) });
  },

  async resetGame() {
    try { await deleteSave(); } catch { /* ignore */ }
    set({ gameState: null, currentCard: null, screen: 'start', hasExistingSave: false });
  },

  async save() {
    const { gameState } = get();
    if (!gameState) return;
    try {
      await saveGame(gameState);
      set({ hasExistingSave: true });
      void syncSaveToCloud(gameState);
    } catch (err) {
      console.warn('[store] save failed', err);
    }
  },
}));
