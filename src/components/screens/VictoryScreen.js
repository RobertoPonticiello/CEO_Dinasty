import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassButton } from '../game/VetroChrome';
export function VictoryScreen() {
    const gameState = useGameStore((s) => s.gameState);
    const startNewGame = useGameStore((s) => s.startNewGame);
    const goToArchive = useGameStore((s) => s.goToArchive);
    if (!gameState)
        return null;
    const family = gameState.dynasty.family;
    const generation = gameState.runStats.generationsReached;
    return (_jsxs(VetroBackdrop, { mood: "gold", children: [_jsx("div", { className: "safe-top" }), _jsx("div", { style: { height: 40 } }), _jsxs("div", { style: { padding: '30px 26px 0', textAlign: 'center' }, children: [_jsx("div", { style: { width: 1, height: 26, background: 'rgba(201,168,106,0.85)', margin: '0 auto 14px' } }), _jsx("div", { className: "mono caps", style: {
                            fontSize: 10, color: '#C9A86A', letterSpacing: '0.48em', marginBottom: 16,
                        }, children: "APOTEOSI" }), _jsxs("div", { className: "serif", style: {
                            fontSize: 50, lineHeight: 0.9, color: '#FFE9BC', fontStyle: 'italic',
                            fontWeight: 500, letterSpacing: -0.8, textShadow: '0 0 24px rgba(201,168,106,0.4)',
                        }, children: ["la casata", _jsx("br", {}), "\u00E8 eterna"] }), _jsxs("div", { className: "serif", style: {
                            fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.7)',
                            marginTop: 22, lineHeight: 1.45,
                            maxWidth: 300, marginLeft: 'auto', marginRight: 'auto',
                        }, children: ["La famiglia ", _jsx("span", { style: { color: '#C9A86A', fontStyle: 'normal' }, className: "serif", children: family }), " ha raggiunto un potere che nessuna istituzione pu\u00F2 pi\u00F9 contenere."] })] }), _jsx("div", { style: { padding: '24px 16px 0' }, children: _jsxs("div", { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }, children: [_jsx(Cell, { label: "PATRIMONIO", value: gameState.patrimony, suffix: "/100", sub: "MASSIMO" }), _jsx(Cell, { label: "REPUTAZIONE", value: gameState.reputation, suffix: "/10", sub: "LEGGENDA" }), _jsx(Cell, { label: "GENERAZIONI", value: generation, suffix: "", sub: "LEGITTIMATE" }), _jsx(Cell, { label: "EREDI", value: gameState.heir.exists ? 1 : 0, suffix: "", sub: "CONTINUIT\u00C0" })] }) }), _jsx("div", { style: { padding: '22px 22px 0', textAlign: 'center' }, children: _jsxs("div", { className: "serif", style: {
                        fontStyle: 'italic', fontSize: 14, color: '#C9A86A', lineHeight: 1.5,
                    }, children: ["\u00AB ", gameState.dynasty.motto, " \u00BB", _jsx("br", {}), _jsx("span", { style: { color: 'rgba(201,168,106,0.55)', fontSize: 11 }, children: "motto della casata" })] }) }), _jsxs("div", { style: { padding: '24px 16px max(env(safe-area-inset-bottom), 18px)', display: 'flex', flexDirection: 'column', gap: 8 }, children: [_jsx(GlassButton, { primary: true, sub: "INIZIA UNA NUOVA DINASTIA", onClick: () => startNewGame(), children: "Ricomincia" }), _jsx(GlassButton, { sub: "ENTRA NELL'ARCHIVIO DINASTICO", onClick: goToArchive, children: "Archivio" })] })] }));
}
function Cell({ label, value, suffix, sub }) {
    return (_jsxs("div", { style: {
            padding: '14px 14px 16px',
            borderRadius: 14,
            background: 'linear-gradient(180deg, rgba(201,168,106,0.16), rgba(201,168,106,0.04))',
            border: '1px solid rgba(201,168,106,0.4)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        }, children: [_jsx("div", { className: "mono caps", style: {
                    fontSize: 8, color: '#C9A86A', letterSpacing: '0.22em', marginBottom: 8,
                }, children: label }), _jsxs("div", { style: { display: 'flex', alignItems: 'baseline', gap: 3 }, children: [_jsx("span", { className: "serif", style: { fontSize: 32, color: '#FFE9BC', lineHeight: 1, fontWeight: 500 }, children: value }), suffix && _jsx("span", { className: "mono", style: { fontSize: 11, color: 'rgba(201,168,106,0.7)' }, children: suffix })] }), sub && (_jsx("div", { className: "mono caps", style: {
                    fontSize: 7.5, color: 'rgba(255,255,255,0.45)', marginTop: 8, letterSpacing: '0.16em',
                }, children: sub }))] }));
}
