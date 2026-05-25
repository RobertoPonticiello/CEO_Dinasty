import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const KIND_COLOR = {
    choice: 'rgba(234,230,221,0.7)',
    birth: '#8FB48A',
    class: '#C9A86A',
    death: '#D27272',
    victory: '#C9A86A',
    succession: '#7BA0C4',
};
export function EventLog({ entries, max = 6 }) {
    const recent = [...entries].slice(-max).reverse();
    return (_jsxs("div", { children: [_jsx("div", { className: "mono caps", style: { fontSize: 9, color: 'rgba(234,230,221,0.38)', letterSpacing: '0.18em', marginBottom: 6 }, children: "REGISTRO RECENTE" }), _jsxs("div", { style: { borderTop: '1px solid rgba(234,230,221,0.10)' }, children: [recent.length === 0 && (_jsx("div", { className: "serif", style: { fontSize: 12, color: 'rgba(234,230,221,0.38)', padding: '10px 0', fontStyle: 'italic' }, children: "La cronaca della casata \u00E8 ancora vergine." })), recent.map((e) => {
                        const color = KIND_COLOR[e.kind ?? 'choice'] ?? 'rgba(234,230,221,0.7)';
                        return (_jsxs("div", { style: {
                                display: 'flex', alignItems: 'center', gap: 10,
                                padding: '7px 0',
                                borderBottom: '1px solid rgba(234,230,221,0.06)',
                            }, children: [_jsxs("span", { className: "mono", style: { fontSize: 10, color: 'rgba(234,230,221,0.4)', width: 36, flexShrink: 0 }, children: [e.age, "a"] }), _jsx("span", { style: { width: 5, height: 5, borderRadius: 5, background: color, flexShrink: 0 } }), _jsxs("span", { style: { fontSize: 12, color: '#EAE6DD', flex: 1, minWidth: 0 }, children: [e.cardTitle, e.choiceLabel && e.choiceLabel !== '—' && (_jsxs("span", { style: { color: 'rgba(234,230,221,0.5)' }, children: [" \u00B7 ", e.choiceLabel] }))] })] }, e.id));
                    })] })] }));
}
