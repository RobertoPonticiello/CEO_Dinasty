import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassPanel, GlassButton, toRoman } from '../game/VetroChrome';
import { listCompletedRuns } from '../../services/saves';
import { EventLog } from '../game/EventLog';
function historyToLog(state) {
    return state.cardHistory.map((h, i) => ({
        id: `${h.cardId}-${i}`,
        generation: h.generation,
        age: h.shownAtAge,
        cardId: h.cardId,
        cardTitle: h.cardId,
        choiceId: h.choiceId,
        choiceLabel: h.choiceId,
        kind: 'choice',
    }));
}
export function DynastyArchive() {
    const goToStart = useGameStore((s) => s.goToStart);
    const currentRun = useGameStore((s) => s.gameState);
    const [runs, setRuns] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let active = true;
        void (async () => {
            try {
                const list = await listCompletedRuns();
                if (active)
                    setRuns(list);
            }
            finally {
                if (active)
                    setLoading(false);
            }
        })();
        return () => { active = false; };
    }, []);
    return (_jsxs(VetroBackdrop, { mood: "archive", children: [_jsx("div", { className: "safe-top" }), _jsx("div", { style: { height: 30 } }), _jsxs("div", { style: {
                    padding: '14px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.10)',
                }, children: [_jsx("div", { className: "mono caps", style: {
                            fontSize: 9, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.28em', marginBottom: 4,
                        }, children: "ARCHIVIO DINASTICO" }), _jsx("div", { className: "serif", style: {
                            fontSize: 26, lineHeight: 0.95, color: '#fff', fontWeight: 500, letterSpacing: -0.4,
                        }, children: "Le casate" }), _jsx("div", { className: "serif", style: {
                            fontStyle: 'italic', fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4,
                        }, children: runs.length === 0 ? 'Nessuna dinastia conclusa ancora.' : `${runs.length} casate registrate.` })] }), _jsxs("div", { style: { overflowY: 'auto', maxHeight: 'calc(100vh - 220px)', padding: '14px 16px 100px' }, children: [currentRun && currentRun.gameStatus === 'playing' && (_jsxs(GlassPanel, { padding: "14px 16px", accent: "143,180,138", style: { marginBottom: 14 }, children: [_jsx("div", { className: "mono caps", style: { fontSize: 9, color: '#8FB48A', letterSpacing: '0.22em' }, children: "CASATA ATTIVA" }), _jsxs("div", { className: "serif", style: { fontSize: 20, color: '#fff', marginTop: 4, fontWeight: 500 }, children: [currentRun.dynasty.family, " \u00B7 GEN ", toRoman(currentRun.generation)] }), _jsxs("div", { className: "serif", style: { fontSize: 12, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginTop: 2 }, children: ["\u00AB ", currentRun.dynasty.motto, " \u00BB"] }), _jsx("div", { style: { marginTop: 10 }, children: _jsx(EventLog, { entries: historyToLog(currentRun), max: 6 }) })] })), loading && (_jsx("div", { className: "serif", style: { color: 'rgba(255,255,255,0.5)', fontStyle: 'italic', padding: '40px 8px', textAlign: 'center' }, children: "Lettura del registro\u2026" })), !loading && runs.map((r) => (_jsxs(GlassPanel, { padding: "14px 16px", style: { marginBottom: 12 }, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }, children: [_jsx("div", { className: "serif", style: { fontSize: 18, color: '#fff', fontWeight: 500 }, children: r.family }), _jsx("div", { className: "mono caps", style: { fontSize: 9, color: r.outcome === 'victory' ? '#C9A86A' : '#D27272', letterSpacing: '0.2em' }, children: r.outcome === 'victory' ? 'APOTEOSI' : 'ESTINTA' })] }), _jsxs("div", { className: "mono", style: { fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }, children: [r.generations, " gen \u00B7 max patr ", r.maxPatrimony, " \u00B7 max rep ", r.maxReputation] }), r.exitReason && (_jsx("div", { className: "serif", style: { fontSize: 12, color: 'rgba(123,160,196,0.85)', fontStyle: 'italic', marginTop: 4 }, children: r.exitReason }))] }, r.id)))] }), _jsx("div", { style: {
                    position: 'absolute', left: 0, right: 0, bottom: 0,
                    padding: '12px 16px max(env(safe-area-inset-bottom), 14px)',
                    background: 'linear-gradient(180deg, transparent, rgba(10,11,20,0.9) 40%)',
                }, children: _jsx(GlassButton, { sub: "TORNA ALLA SCHERMATA INIZIALE", onClick: goToStart, children: "Indietro" }) })] }));
}
