import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// CVScreen — la storia del personaggio in formato curriculum.
// Mostra: identità, stat con valori numerici espliciti, emblemi, fase di vita,
// timeline scelte chiave raggruppate per fase, sezioni educational.
import { useMemo } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassPanel, GlassButton, toRoman } from '../game/VetroChrome';
import { EmblemsRow } from '../game/Emblems';
import { socialClass, getLifePhase } from '../../game/gameUtils';
import { SOCIAL_CLASSES } from '../../game/gameConstants';
import { getAllCards } from '../../game/contentLoader';
const STAT_META = {
    mentalHealth: { label: 'Salute mentale', color: '#7BA0C4', max: 10 },
    patrimony: { label: 'Patrimonio', color: '#C9A86A', max: 100 },
    reputation: { label: 'Reputazione', color: '#D97757', max: 10 },
    skills: { label: 'Skills', color: '#8FB48A', max: 10 },
};
const STATUS_LABEL = {
    child: 'Infanzia', student: 'Studente', unemployed: 'In cerca',
    employee: 'Dipendente', manager: 'Manager', executive: 'Executive',
    founder: 'Founder', ceo: 'CEO', investor: 'Investitore',
    public_figure: 'Personalità pubblica', retired: 'Ritirato',
};
const PHASE_LABEL = {
    dynastic_childhood: 'Fase dinastica (0-13)',
    adolescence: 'Adolescenza (14-18)',
    formation: 'Formazione (19-25)',
    building: 'Costruzione (26-40)',
    consolidation: 'Consolidamento (41-65)',
    legacy: 'Legacy (66-80)',
    decline: 'Declino (81-100)',
};
const PHASE_ORDER = [
    'dynastic_childhood', 'adolescence', 'formation', 'building', 'consolidation', 'legacy', 'decline',
];
export function CVScreen() {
    const gameState = useGameStore((s) => s.gameState);
    const goToGame = useGameStore((s) => s.goToGame);
    const cardsById = useMemo(() => {
        const map = new Map();
        for (const c of getAllCards())
            map.set(c.id, c);
        return map;
    }, []);
    if (!gameState) {
        return (_jsxs(VetroBackdrop, { mood: "archive", children: [_jsx("div", { className: "safe-top" }), _jsx("div", { style: { padding: '40vh 24px', textAlign: 'center' }, className: "serif", children: _jsx("span", { style: { fontStyle: 'italic', color: 'rgba(234,230,221,0.6)' }, children: "Nessuna partita attiva." }) })] }));
    }
    // Raggruppa la cardHistory della generazione corrente per fase di vita.
    const currentGen = gameState.generation;
    const entriesByPhase = new Map();
    for (const e of gameState.cardHistory) {
        if (e.generation !== currentGen)
            continue;
        const phase = getLifePhase(e.shownAtAge);
        const list = entriesByPhase.get(phase) ?? [];
        list.push({ entry: e, card: cardsById.get(e.cardId) });
        entriesByPhase.set(phase, list);
    }
    const sc = socialClass(gameState.patrimony);
    const trajectory = Object.entries(gameState.trajectoryScores)
        .filter(([, v]) => v > 0)
        .sort(([, a], [, b]) => b - a);
    return (_jsxs(VetroBackdrop, { mood: "archive", children: [_jsx("div", { className: "safe-top" }), _jsx("div", { style: { height: 16 } }), _jsxs("div", { style: { overflowY: 'auto', maxHeight: 'calc(100vh - 90px)', padding: '0 16px 110px' }, children: [_jsxs("div", { style: { padding: '4px 2px 14px', borderBottom: '1px solid rgba(255,255,255,0.10)' }, children: [_jsxs("div", { className: "mono caps", style: { fontSize: 9, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.28em', marginBottom: 4 }, children: ["CURRICULUM \u00B7 GEN ", toRoman(gameState.generation)] }), _jsx("div", { className: "serif", style: { fontSize: 28, color: '#fff', fontWeight: 500, lineHeight: 1.0, letterSpacing: -0.4 }, children: gameState.dynasty.family }), _jsxs("div", { className: "serif", style: { fontSize: 13, color: '#C9A86A', fontStyle: 'italic', marginTop: 4 }, children: ["\u00AB ", gameState.dynasty.motto, " \u00BB"] }), _jsxs("div", { className: "mono", style: { fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 8 }, children: [Math.floor(gameState.age), " anni \u00B7 ", STATUS_LABEL[gameState.status] ?? gameState.status, " \u00B7 ", SOCIAL_CLASSES[sc]] }), _jsx("div", { style: { marginTop: 10 }, children: _jsx(EmblemsRow, { state: gameState }) })] }), _jsx(Section, { title: "STATISTICHE", children: _jsxs(GlassPanel, { padding: "14px 16px", children: [['mentalHealth', 'patrimony', 'reputation', 'skills'].map((k) => {
                                    const meta = STAT_META[k];
                                    const value = gameState[k];
                                    const pct = Math.max(0, Math.min(1, value / meta.max));
                                    return (_jsxs("div", { style: { marginBottom: 12 }, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 5 }, children: [_jsx("span", { className: "serif", style: { fontSize: 13, color: '#fff' }, children: meta.label }), _jsxs("span", { children: [_jsx("span", { className: "mono", style: { fontSize: 16, color: meta.color, fontWeight: 600 }, children: value }), _jsxs("span", { className: "mono", style: { fontSize: 10, color: 'rgba(255,255,255,0.4)', marginLeft: 2 }, children: ["/", meta.max] })] })] }), _jsx("div", { style: { height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }, children: _jsx("div", { style: {
                                                        width: `${pct * 100}%`, height: '100%',
                                                        background: meta.color, boxShadow: `0 0 6px ${meta.color}80`,
                                                    } }) })] }, k));
                                }), gameState.debt > 0 && (_jsxs("div", { style: {
                                        marginTop: 8, padding: '8px 10px', borderRadius: 8,
                                        background: 'rgba(210,114,114,0.08)', border: '1px solid rgba(210,114,114,0.32)',
                                    }, children: [_jsx("span", { className: "mono caps", style: { fontSize: 9, color: '#D27272', letterSpacing: '0.18em' }, children: "DEBITO IN CORSO" }), _jsx("span", { className: "mono", style: { fontSize: 14, color: '#D27272', marginLeft: 8 }, children: gameState.debt }), _jsx("span", { className: "mono", style: { fontSize: 9, color: 'rgba(255,255,255,0.5)', marginLeft: 6 }, children: "\u00B7 erosione annuale automatica" })] }))] }) }), trajectory.length > 0 && (_jsx(Section, { title: "TRAIETTORIE PROFESSIONALI", children: _jsx(GlassPanel, { padding: "12px 14px", children: _jsx("div", { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }, children: trajectory.map(([k, v]) => (_jsxs("div", { style: {
                                        padding: '8px 10px', borderRadius: 8,
                                        background: 'rgba(255,255,255,0.04)',
                                        border: '1px solid rgba(255,255,255,0.10)',
                                    }, children: [_jsx("div", { className: "mono caps", style: { fontSize: 8.5, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.18em' }, children: k }), _jsx("div", { className: "mono", style: { fontSize: 16, color: '#C9A86A', fontWeight: 600, marginTop: 3 }, children: v })] }, k))) }) }) })), _jsxs(Section, { title: "STORIA PROFESSIONALE", children: [PHASE_ORDER.map((phase) => {
                                const list = entriesByPhase.get(phase);
                                if (!list || list.length === 0)
                                    return null;
                                return (_jsxs("div", { style: { marginBottom: 14 }, children: [_jsx("div", { className: "mono caps", style: {
                                                fontSize: 8.5, color: '#C9A86A', letterSpacing: '0.22em', marginBottom: 6, paddingLeft: 2,
                                            }, children: PHASE_LABEL[phase] }), _jsx(GlassPanel, { padding: "6px 14px", children: list.map(({ entry, card }, idx) => {
                                                const title = card?.title ?? entry.cardId;
                                                const choice = card?.choices.find((c) => c.id === entry.choiceId);
                                                const last = idx === list.length - 1;
                                                return (_jsxs("div", { style: {
                                                        padding: '10px 0',
                                                        borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.08)',
                                                        display: 'flex', gap: 10, alignItems: 'flex-start',
                                                    }, children: [_jsxs("span", { className: "mono", style: {
                                                                fontSize: 10, color: 'rgba(255,255,255,0.4)',
                                                                width: 32, flexShrink: 0, paddingTop: 2,
                                                            }, children: [entry.shownAtAge, "a"] }), _jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [_jsx("div", { className: "serif", style: { fontSize: 13, color: '#fff', fontWeight: 500, lineHeight: 1.2 }, children: title }), choice && (_jsxs("div", { className: "serif", style: {
                                                                        fontSize: 11.5, color: 'rgba(234,230,221,0.65)', fontStyle: 'italic', marginTop: 2,
                                                                    }, children: ["\u2192 ", choice.label] })), entry.outcome && (_jsx("div", { className: "mono caps", style: {
                                                                        display: 'inline-block', marginTop: 4,
                                                                        fontSize: 7.5, letterSpacing: '0.18em',
                                                                        color: entry.outcome === 'success' ? '#8FB48A' : '#D27272',
                                                                    }, children: entry.outcome === 'success' ? '◯ ESITO POSITIVO' : '✕ ESITO NEGATIVO' }))] })] }, `${entry.cardId}-${idx}`));
                                            }) })] }, phase));
                            }), [...entriesByPhase.values()].every((l) => l.length === 0) && (_jsx("div", { className: "serif", style: { fontStyle: 'italic', color: 'rgba(255,255,255,0.5)', padding: '20px 4px' }, children: "Nessuna voce ancora \u2014 la carriera \u00E8 appena iniziata." }))] })] }), _jsx("div", { style: {
                    position: 'absolute', left: 0, right: 0, bottom: 0,
                    padding: '12px 16px max(env(safe-area-inset-bottom), 14px)',
                    background: 'linear-gradient(180deg, transparent, rgba(10,11,20,0.92) 40%)',
                }, children: _jsx(GlassButton, { primary: true, sub: "CHIUDI IL DOSSIER", onClick: goToGame, children: "Torna alla partita" }) })] }));
}
function Section({ title, children }) {
    return (_jsxs("div", { style: { marginTop: 18 }, children: [_jsx("div", { className: "mono caps", style: {
                    fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.28em', marginBottom: 8, paddingLeft: 2,
                }, children: title }), children] }));
}
