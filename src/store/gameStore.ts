import { create } from 'zustand';
import type { Card, GameState } from '../game/gameTypes';
import { DEFAULT_INITIAL_STATE, FAMILY_MOTTOS, FAMILY_NAMES } from '../game/gameConstants';
import { selectWeightedCard } from '../game/cardSelection';
import { applyChoice as resolverApplyChoice, performSuccession, finalizeDeath } from '../game/choiceResolver';
import { getAllCards } from '../game/contentLoader';
import { loadLatestGame, saveGame, deleteSave, hasSave, archiveCompletedRun } from '../services/saves';
import { syncSaveToCloud } from '../services/cloudSync';

export type Screen = 'start' | 'game' | 'dying' | 'succession' | 'game_over' | 'victory' | 'archive' | 'cv';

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
  dismissEmblemBanner(): void;
  acknowledgeDeath(): Promise<void>;
  /** Archivia la run conclusa (no-op se non sei in 'dying'/'game_over') e avvia subito una nuova partita.
   *  Usato dalla DeathScreen quando l'utente swipea destra senza erede: evita
   *  il flash di GameOverScreen fra archivio e nuovo gioco. */
  acknowledgeAndStartNewGame(): Promise<void>;
  /** Archivia la run conclusa e torna al menù iniziale. */
  acknowledgeAndGoToStart(): Promise<void>;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function decideScreen(state: GameState | null): Screen {
  if (!state) return 'start';
  if (state.gameStatus === 'game_over') return 'game_over';
  if (state.gameStatus === 'victory') return 'victory';
  if (state.gameStatus === 'dying') return 'dying';
  if (state.gameStatus === 'succession') return 'succession';
  return 'game';
}

// Avanza tempo fino a trovare una carta eleggibile.
// Necessario perché la fase di vita 0-13 può avere "anni vuoti".
// FALLBACK: se nessuna carta si trova entro il limite, forza la morte naturale
// per evitare la "schermata nera" (currentCard = null in stato playing).
function drawNextWithFastForward(state: GameState): { card: Card | null; state: GameState } {
  if (state.gameStatus !== 'playing') return { card: null, state };
  const allCards = getAllCards();
  let working = state;
  let card = selectWeightedCard(allCards, working);
  let safety = 0;
  while (!card && working.age < 100 && safety < 120) {
    const newAge = working.age + 1;
    let nextStatus = working.status;
    if (nextStatus === 'child' && newAge >= 14) nextStatus = 'student';
    // Promozione difensiva: se siamo bloccati senza carte per molto tempo,
    // proviamo a portare lo status verso uno più "fertile" di carte.
    if (safety > 40 && nextStatus === 'unemployed' && newAge >= 26) nextStatus = 'employee';
    if (safety > 70 && newAge >= 65 && nextStatus === 'employee') nextStatus = 'retired';
    working = { ...working, age: newAge, status: nextStatus };
    card = selectWeightedCard(allCards, working);
    safety++;
  }
  // Fallback: nessuna carta trovata → chiudi la vita pulitamente con morte naturale.
  if (!card && working.gameStatus === 'playing') {
    console.warn('[gameStore] Nessuna carta eleggibile dopo fast-forward', {
      age: working.age, status: working.status, generation: working.generation,
    });
    working = { ...working, gameStatus: 'dying', exitReason: 'natural_death' };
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

  dismissEmblemBanner() {
    const { gameState } = get();
    if (!gameState) return;
    set({ gameState: { ...gameState, pendingEmblemBanner: null } });
  },

  /**
   * Conclude la transizione 'dying': finalizza in game_over o succession,
   * pesca la prossima carta (se succession) e archivia la run (se game_over).
   */
  async acknowledgeDeath() {
    const { gameState } = get();
    if (!gameState || gameState.gameStatus !== 'dying') return;
    const finalized = finalizeDeath(gameState);
    set({
      gameState: finalized,
      currentCard: null,
      screen: decideScreen(finalized),
    });
    await get().save();
    if (finalized.gameStatus === 'game_over' || finalized.gameStatus === 'victory') {
      try { await archiveCompletedRun(finalized); } catch { /* ignore */ }
    }
  },

  /**
   * Finalizza la run conclusa (archivio in background) e avvia una nuova partita
   * in UNA sola transizione visibile, senza far mai vedere la schermata Game Over.
   */
  async acknowledgeAndStartNewGame() {
    const { gameState } = get();
    if (gameState && gameState.gameStatus === 'dying') {
      const finalized = finalizeDeath(gameState);
      // Archivio + save in background (non blocchiamo l'UI).
      void (async () => {
        try { await saveGame(finalized); } catch { /* ignore */ }
        if (finalized.gameStatus === 'game_over' || finalized.gameStatus === 'victory') {
          try { await archiveCompletedRun(finalized); } catch { /* ignore */ }
        }
      })();
    }
    // Avvia nuova partita immediatamente (un solo render fra dying e game).
    get().startNewGame();
  },

  async acknowledgeAndGoToStart() {
    const { gameState } = get();
    if (gameState && gameState.gameStatus === 'dying') {
      const finalized = finalizeDeath(gameState);
      void (async () => {
        try { await saveGame(finalized); } catch { /* ignore */ }
        if (finalized.gameStatus === 'game_over' || finalized.gameStatus === 'victory') {
          try { await archiveCompletedRun(finalized); } catch { /* ignore */ }
        }
      })();
    }
    set({ screen: 'start' });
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
