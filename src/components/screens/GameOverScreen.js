import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassPanel, GlassButton } from '../game/VetroChrome';
import { SOCIAL_CLASSES } from '../../game/gameConstants';
import { socialClass } from '../../game/gameUtils';
const EXIT_DETAIL = {
    mental_collapse: 'La mente ha ceduto. Le terapie sono arrivate troppo tardi, le riunioni anche.',
    economic_collapse: 'I conti sono crollati. Patrimonio in fumo. La casata si estingue tra creditori e silenzi.',
    social_death: 'Il cognome è diventato impronunciabile. Nessuno apre più le porte, nessuno richiama più.',
    natural_death: 'È finita per cause naturali. Senza eredi, la casata si chiude qui.',
};
export function GameOverScreen() {
    const gameState = useGameStore((s) => s.gameState);
    const startNewGame = useGameStore((s) => s.startNewGame);
    const goToArchive = useGameStore((s) => s.goToArchive);
    if (!gameState)
        return null;
    const cause = gameState.exitReason ? EXIT_DETAIL[gameState.exitReason] : 'La casata si estingue.';
    const causeShort = gameState.exitReason ?? 'estinta';
    return (_jsxs(VetroBackdrop, { mood: "crimson", children: [_jsx("div", { className: "safe-top" }), _jsx("div", { style: { height: 50 } }), _jsxs("div", { style: { padding: '36px 28px 0', textAlign: 'center' }, children: [_jsx("div", { className: "mono caps", style: {
                            fontSize: 10, color: 'rgba(210,114,114,0.85)', letterSpacing: '0.42em', marginBottom: 22,
                        }, children: "\u2715 \u2014 STIRPE ESTINTA \u2014 \u2715" }), _jsxs("div", { className: "serif", style: {
                            fontSize: 54, lineHeight: 0.88, color: '#fff', fontStyle: 'italic',
                            fontWeight: 400, letterSpacing: -1,
                        }, children: ["finis", _jsx("br", {}), "familiae"] }), _jsx("div", { className: "serif", style: {
                            fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.65)',
                            marginTop: 24, lineHeight: 1.45,
                            maxWidth: 310, marginLeft: 'auto', marginRight: 'auto',
                        }, children: cause })] }), _jsx("div", { style: { padding: '30px 16px 0' }, children: _jsxs(GlassPanel, { padding: "6px 16px", children: [_jsx(LedgerRow, { label: "GENERAZIONI RAGGIUNTE", value: gameState.runStats.generationsReached, suffix: "generazioni" }), _jsx(LedgerRow, { label: "PATRIMONIO MASSIMO", value: gameState.runStats.maxPatrimony, suffix: `/100 · ${SOCIAL_CLASSES[socialClass(gameState.runStats.maxPatrimony)]}`, color: "#C9A86A" }), _jsx(LedgerRow, { label: "REPUTAZIONE MASSIMA", value: gameState.runStats.maxReputation, suffix: "/10", color: "#D97757" }), _jsx(LedgerRow, { label: "CAUSA", italic: true, value: causeShort, color: "#D27272", last: true })] }) }), _jsx("div", { style: { padding: '22px 28px 0', textAlign: 'center' }, children: _jsxs("div", { className: "serif", style: {
                        fontStyle: 'italic', fontSize: 13, color: 'rgba(201,168,106,0.65)', lineHeight: 1.5,
                    }, children: ["\u00AB Qui giace una casata che credette", _jsx("br", {}), "di poter comprare anche il tempo. \u00BB"] }) }), _jsxs("div", { style: { padding: '28px 16px max(env(safe-area-inset-bottom), 18px)', display: 'flex', flexDirection: 'column', gap: 8 }, children: [_jsx(GlassButton, { primary: true, sub: "RICOMINCIA DA UN NUOVO COGNOME", onClick: () => startNewGame(), children: "Nuova dinastia" }), _jsx(GlassButton, { sub: "ARCHIVIA QUESTA CASATA", onClick: goToArchive, children: "Archivio" })] })] }));
}
function LedgerRow({ label, value, suffix, italic, color = '#fff', last }) {
    return (_jsxs("div", { style: {
            padding: '12px 0',
            borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.10)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12,
        }, children: [_jsx("span", { className: "mono caps", style: { fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.2em' }, children: label }), _jsxs("span", { className: italic ? 'serif' : 'mono', style: {
                    fontSize: italic ? 15 : 16, color, fontStyle: italic ? 'italic' : 'normal', textAlign: 'right',
                }, children: [value, suffix && _jsx("span", { style: { color: 'rgba(255,255,255,0.4)', marginLeft: 4, fontSize: 10 }, children: suffix })] })] }));
}
