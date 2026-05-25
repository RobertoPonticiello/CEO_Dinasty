import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassButton } from '../game/VetroChrome';
export function StartScreen() {
    const startNewGame = useGameStore((s) => s.startNewGame);
    const continueGame = useGameStore((s) => s.continueGame);
    const goToArchive = useGameStore((s) => s.goToArchive);
    const hasExistingSave = useGameStore((s) => s.hasExistingSave);
    return (_jsxs(VetroBackdrop, { mood: "noir", children: [_jsx("div", { className: "safe-top" }), _jsx("div", { style: { height: 40 } }), _jsx("div", { style: {
                    margin: '40px auto 0', width: 64, height: 64, borderRadius: 32,
                    background: 'rgba(255,255,255,0.06)',
                    backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                    border: '1px solid rgba(201,168,106,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.18)',
                    position: 'relative',
                }, children: _jsx("span", { className: "serif", style: { fontSize: 30, color: '#C9A86A', fontStyle: 'italic', fontWeight: 500, lineHeight: 1 }, children: "DC" }) }), _jsx("div", { className: "mono caps", style: {
                    textAlign: 'center', fontSize: 10, color: 'rgba(201,168,106,0.7)',
                    letterSpacing: '0.36em', marginTop: 22,
                }, children: "MMXXVI \u00B7 UN GIOCO DI SUCCESSIONE" }), _jsxs("div", { style: { textAlign: 'center', marginTop: 18, padding: '0 28px' }, children: [_jsxs("div", { className: "serif", style: {
                            fontSize: 60, lineHeight: 0.88, color: '#fff',
                            fontWeight: 500, letterSpacing: -1.6,
                        }, children: ["Dynasty", _jsx("br", {}), _jsx("span", { style: { fontStyle: 'italic', color: '#C9A86A' }, children: "CEO" })] }), _jsxs("div", { className: "serif", style: {
                            fontStyle: 'italic', fontSize: 16, color: 'rgba(255,255,255,0.7)',
                            marginTop: 18, lineHeight: 1.35, maxWidth: 300, margin: '18px auto 0',
                        }, children: ["Costruisci una dinastia.", _jsx("br", {}), "Consuma una vita alla volta."] })] }), _jsxs("div", { style: {
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '36px 36px 0', justifyContent: 'center',
                }, children: [_jsx("div", { style: { flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' } }), _jsx("span", { style: { color: 'rgba(201,168,106,0.6)', fontSize: 8 }, children: "\u25C6" }), _jsx("div", { style: { flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' } })] }), _jsxs("div", { style: { padding: '26px 18px 0', display: 'flex', flexDirection: 'column', gap: 10 }, children: [_jsx(GlassButton, { primary: true, sub: "INIZIA UNA DINASTIA DA ZERO", onClick: () => startNewGame(), children: "Nuova partita" }), _jsx(GlassButton, { sub: hasExistingSave ? 'RIPRENDI L\'ULTIMA CASATA' : 'NESSUNA PARTITA SALVATA', onClick: () => { if (hasExistingSave)
                            void continueGame(); }, disabled: !hasExistingSave, children: "Continua" }), _jsx(GlassButton, { sub: "GENERAZIONI \u00B7 EREDI \u00B7 MORTI", onClick: goToArchive, children: "Archivio dinastico" })] }), _jsxs("div", { style: {
                    position: 'absolute', left: 0, right: 0, bottom: 'max(env(safe-area-inset-bottom), 22px)',
                    display: 'flex', justifyContent: 'space-between', padding: '0 24px',
                }, children: [_jsx("span", { className: "mono caps", style: { fontSize: 8.5, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.22em' }, children: "v 0.4 \u00B7 MVP" }), _jsx("span", { className: "mono caps", style: { fontSize: 8.5, color: 'rgba(201,168,106,0.55)', letterSpacing: '0.22em' }, children: "\u23F3 TEMPO IN CORSO" })] })] }));
}
