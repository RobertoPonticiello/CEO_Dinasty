import { db, SAVE_VERSION } from './db';
const PRIMARY_ID = 'primary';
function uuid() {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto)
        return crypto.randomUUID();
    return 'save-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
export async function saveGame(state) {
    const now = Date.now();
    const existing = await db.saves.get(PRIMARY_ID);
    const row = {
        id: PRIMARY_ID,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
        version: SAVE_VERSION,
        gameState: state,
    };
    await db.saves.put(row);
    return row;
}
export async function loadLatestGame() {
    const row = await db.saves.get(PRIMARY_ID);
    if (!row)
        return null;
    // Save version mismatch → ignora (no migration in MVP)
    if (row.version !== SAVE_VERSION)
        return null;
    return row.gameState;
}
export async function deleteSave() {
    await db.saves.delete(PRIMARY_ID);
}
export async function hasSave() {
    const row = await db.saves.get(PRIMARY_ID);
    if (!row)
        return false;
    return row.version === SAVE_VERSION;
}
function logFromHistory(state) {
    return state.cardHistory.map((h) => ({
        id: uuid(),
        generation: h.generation,
        age: h.shownAtAge,
        cardId: h.cardId,
        cardTitle: h.cardId,
        choiceId: h.choiceId,
        choiceLabel: h.choiceId,
        kind: 'choice',
    }));
}
export async function archiveCompletedRun(state) {
    if (state.gameStatus !== 'game_over' && state.gameStatus !== 'victory')
        return;
    const row = {
        id: uuid(),
        endedAt: Date.now(),
        outcome: state.gameStatus === 'victory' ? 'victory' : 'game_over',
        generations: state.runStats.generationsReached,
        maxPatrimony: state.runStats.maxPatrimony,
        maxReputation: state.runStats.maxReputation,
        exitReason: state.exitReason ?? null,
        family: state.dynasty.family,
        log: logFromHistory(state),
    };
    await db.completedRuns.put(row);
}
export async function listCompletedRuns() {
    return db.completedRuns.orderBy('endedAt').reverse().toArray();
}
