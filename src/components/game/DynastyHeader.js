import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { toRoman } from './VetroChrome';
export function DynastyHeader({ dynasty, age, heir, year }) {
    return (_jsxs("div", { style: {
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '8px 18px 6px',
        }, children: [_jsxs("div", { style: { display: 'flex', alignItems: 'baseline', gap: 8 }, children: [_jsxs("span", { className: "mono caps", style: { fontSize: 8.5, color: 'rgba(234,230,221,0.38)', letterSpacing: '0.22em' }, children: ["GEN\u00A0", toRoman(dynasty.generation)] }), _jsx("span", { className: "serif", style: { fontSize: 14, color: '#EAE6DD', fontWeight: 500, fontStyle: 'italic' }, children: dynasty.family })] }), _jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 10 }, children: [_jsx("span", { className: "mono", style: { fontSize: 12, color: 'rgba(201,168,106,0.7)' }, children: year }), _jsx("span", { style: { width: 1, height: 12, background: 'rgba(234,230,221,0.18)' } }), _jsxs("span", { className: "mono", style: { fontSize: 12, color: '#EAE6DD' }, children: [Math.floor(age), "a"] }), _jsx("span", { style: {
                            width: 5, height: 5, borderRadius: 5,
                            background: heir.exists ? '#8FB48A' : '#D97757',
                            boxShadow: `0 0 6px ${heir.exists ? '#8FB48A' : '#D97757'}`,
                        } })] })] }));
}
