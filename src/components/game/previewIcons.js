export const STAT_COLORS = {
    mentalHealth: '#7BA0C4',
    patrimony: '#C9A86A',
    reputation: '#D97757',
    skills: '#8FB48A',
};
export const STAT_SHORT = {
    mentalHealth: 'MENTE',
    patrimony: 'PATR.',
    reputation: 'REP.',
    skills: 'SKILL',
};
export const STAT_KEYS = ['mentalHealth', 'patrimony', 'reputation', 'skills'];
// Mappa direzione qualitativa → glyph
export function directionToGlyph(dir) {
    if (typeof dir === 'number') {
        if (dir >= 4)
            return '↑↑';
        if (dir > 0)
            return '↑';
        if (dir <= -4)
            return '↓↓';
        if (dir < 0)
            return '↓';
        return '·';
    }
    switch (dir) {
        case 'up': return '↑';
        case 'up2': return '↑↑';
        case 'down': return '↓';
        case 'down2': return '↓↓';
        case 'flat': return '·';
        case 'unknown': return '?';
        case 'risk': return '⚠';
        case 'low': return '⏳';
        case 'medium': return '⏳⏳';
        case 'high': return '⏳⏳⏳';
        case 'very_high': return '⏳⏳⏳⏳';
        default: return '·';
    }
}
export function isStatKey(k) {
    return STAT_KEYS.includes(k);
}
// Da effects numerici a preview map (fallback se la carta non ha preview esplicita).
export function effectsToPreview(effects) {
    const out = {};
    for (const k of STAT_KEYS) {
        const v = effects[k];
        if (v === undefined || v === 0)
            continue;
        if (v >= 4)
            out[k] = 'up2';
        else if (v > 0)
            out[k] = 'up';
        else if (v <= -4)
            out[k] = 'down2';
        else if (v < 0)
            out[k] = 'down';
    }
    return out;
}
