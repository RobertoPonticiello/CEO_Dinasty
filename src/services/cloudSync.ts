// Cloud sync OPZIONALE. Se le env Supabase non sono presenti, tutto è no-op.
import type { GameState } from '../game/gameTypes';

const SUPA_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPA_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export function isCloudEnabled(): boolean {
  return !!(SUPA_URL && SUPA_KEY);
}

export async function syncSaveToCloud(_state: GameState): Promise<{ ok: boolean; reason?: string }> {
  if (!isCloudEnabled()) return { ok: false, reason: 'cloud-disabled' };
  return { ok: false, reason: 'not-implemented' };
}

export async function loadCloudSave(): Promise<GameState | null> {
  if (!isCloudEnabled()) return null;
  return null;
}

export async function submitLeaderboardScore(_payload: {
  family: string;
  generations: number;
  maxPatrimony: number;
  maxReputation: number;
  outcome: 'victory' | 'game_over';
}): Promise<{ ok: boolean }> {
  if (!isCloudEnabled()) return { ok: false };
  return { ok: false };
}
