import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
const STAT_META = {
    mentalHealth: { short: 'MENTE', max: 10, color: '#7BA0C4' },
    patrimony: { short: 'PATRIMONIO', max: 100, color: '#C9A86A' },
    reputation: { short: 'REPUTAZIONE', max: 10, color: '#D97757' },
    skills: { short: 'SKILLS', max: 10, color: '#8FB48A' },
};
function withAlpha(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}
function StatGlyph({ kind, color }) {
    if (kind === 'mentalHealth')
        return (_jsxs("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: color, children: [_jsx("circle", { cx: "12", cy: "8.5", r: "3.8" }), _jsx("path", { d: "M4.5 21 C4.5 15.8 8 13.5 12 13.5 C16 13.5 19.5 15.8 19.5 21 Z" })] }));
    if (kind === 'patrimony')
        return (_jsxs("svg", { viewBox: "0 0 24 24", width: "18", height: "18", children: [_jsx("circle", { cx: "12", cy: "12", r: "9", fill: color }), _jsx("circle", { cx: "12", cy: "12", r: "5.6", fill: "none", stroke: "#0A0B14", strokeWidth: "1.4" }), _jsx("line", { x1: "12", y1: "6.2", x2: "12", y2: "17.8", stroke: "#0A0B14", strokeWidth: "1.4" })] }));
    if (kind === 'reputation')
        return (_jsx("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: color, children: _jsx("path", { d: "M12 2.2 L14.3 9 L21.5 9 L15.7 13.4 L17.9 20.4 L12 16.1 L6.1 20.4 L8.3 13.4 L2.5 9 L9.7 9 Z" }) }));
    return (_jsxs("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: color, strokeWidth: "1.6", strokeLinejoin: "round", strokeLinecap: "round", children: [_jsx("circle", { cx: "12", cy: "4.5", r: "1.8", fill: color, stroke: "none" }), _jsx("path", { d: "M12 6 L4.5 21 M12 6 L19.5 21" }), _jsx("path", { d: "M7.2 15 L16.8 15", strokeDasharray: "1.4 2" })] }));
}
export function VetroStat({ kind, value, showNumbers = false }) {
    const m = STAT_META[kind];
    const pct = Math.max(0, Math.min(1, value / m.max));
    const crit = (kind === 'patrimony' ? value <= 15 : value <= 2);
    const c = crit ? '#D27272' : m.color;
    return (_jsxs("div", { style: {
            flex: 1, padding: '8px 4px', textAlign: 'center',
            borderRadius: 12, position: 'relative',
            background: `radial-gradient(circle at 50% 30%, ${withAlpha(c, 0.18)}, transparent 70%)`,
        }, children: [_jsxs("div", { style: {
                    width: 30, height: 30, margin: '0 auto 4px', borderRadius: 15,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${crit ? withAlpha(c, 0.5) : 'rgba(255,255,255,0.12)'}`,
                    boxShadow: crit ? `0 0 12px ${withAlpha(c, 0.5)}` : 'none',
                    position: 'relative',
                }, children: [_jsx(StatGlyph, { kind: kind, color: c }), crit && (_jsx("span", { style: {
                            position: 'absolute', top: -2, right: -2,
                            width: 6, height: 6, borderRadius: 6, background: c,
                            animation: 'dyn-pulse-gold 1.4s infinite ease-in-out',
                        } }))] }), _jsx("div", { className: "mono caps", style: {
                    fontSize: 7.5, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.16em',
                }, children: m.short }), _jsx("div", { style: {
                    display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 2, marginTop: 2,
                    minHeight: 13,
                }, children: showNumbers ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "mono", style: {
                                fontSize: 13, color: '#fff', fontWeight: 600, lineHeight: 1,
                            }, children: value }), _jsxs("span", { className: "mono", style: {
                                fontSize: 8, color: 'rgba(255,255,255,0.4)', lineHeight: 1,
                            }, children: ["/", m.max] })] })) : (_jsx("span", { className: "mono", style: {
                        fontSize: 11, color: 'rgba(255,255,255,0.22)', lineHeight: 1, letterSpacing: 1,
                    }, children: "\u00B7 \u00B7 \u00B7" })) }), _jsx("div", { style: {
                    height: 3, marginTop: 4, borderRadius: 2,
                    background: 'rgba(255,255,255,0.10)', overflow: 'hidden',
                }, children: _jsx("div", { style: {
                        width: `${pct * 100}%`, height: '100%',
                        background: c, boxShadow: `0 0 6px ${withAlpha(c, 0.7)}`,
                        transition: 'width .4s ease',
                    } }) })] }));
}
