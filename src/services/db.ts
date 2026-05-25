import Dexie, { type Table } from 'dexie';
import type { GameState, EventLogEntry } from '../game/gameTypes';

export interface SaveRow {
  id: string;
  createdAt: number;
  updatedAt: number;
  version: number;
  gameState: GameState;
}

export interface CompletedRunRow {
  id: string;
  endedAt: number;
  outcome: 'victory' | 'game_over';
  generations: number;
  maxPatrimony: number;
  maxReputation: number;
  exitReason: string | null;
  family: string;
  log: EventLogEntry[];
}

export interface SettingsRow {
  key: string;
  value: unknown;
}

export class DynastyDB extends Dexie {
  saves!: Table<SaveRow, string>;
  completedRuns!: Table<CompletedRunRow, string>;
  settings!: Table<SettingsRow, string>;

  constructor() {
    super('dynasty-ceo');
    // Schema v2: nuova forma di GameState. I save v1 vengono ignorati.
    this.version(2).stores({
      saves: 'id, updatedAt',
      completedRuns: 'id, endedAt, outcome',
      settings: 'key',
    });
  }
}

export const db = new DynastyDB();

export const SAVE_VERSION = 2;
