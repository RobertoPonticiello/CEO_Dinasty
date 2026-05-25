import Dexie from 'dexie';
export class DynastyDB extends Dexie {
    saves;
    completedRuns;
    settings;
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
