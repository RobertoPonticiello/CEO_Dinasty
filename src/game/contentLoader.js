// Carica il bundle normalized 01-10 + eventuali pack extra futuri.
// Usa il parser canonico in contentSchema.ts.
import { parseBundle } from './contentSchema';
import bundle01_10 from '../content/dynasty_ceo_content_packs_01_10_normalized.json';
import block11_extensions from '../content/dynasty_ceo_block_11_extensions.json';
// Aggiungere nuovi bundle qui:
const RAW_PACKS = [bundle01_10, block11_extensions];
function isDev() {
    try {
        return Boolean(import.meta.env?.DEV);
    }
    catch {
        return false;
    }
}
export function loadAllCards(rawPacks = RAW_PACKS) {
    const out = [];
    const seen = new Set();
    for (const raw of rawPacks) {
        let parsed;
        try {
            parsed = parseBundle(raw);
        }
        catch (err) {
            const msg = `[contentLoader] Bundle non valido: ${err.message}`;
            if (isDev())
                throw new Error(msg);
            console.error(msg);
            continue;
        }
        for (const card of parsed.cards) {
            if (seen.has(card.id)) {
                const msg = `[contentLoader] Carta duplicata id="${card.id}" nel bundle "${parsed.bundleId}"`;
                if (isDev())
                    throw new Error(msg);
                console.error(msg);
                continue;
            }
            seen.add(card.id);
            out.push(card);
        }
    }
    return out;
}
// Lazy singleton — costo di parse pagato una sola volta.
let _allCards = null;
export function getAllCards() {
    if (!_allCards)
        _allCards = loadAllCards();
    return _allCards;
}
export function _resetContentCache() {
    _allCards = null;
}
// Per test che vogliono pack arbitrari
export function loadCardsFromRaw(rawPacks) {
    return loadAllCards(rawPacks);
}
