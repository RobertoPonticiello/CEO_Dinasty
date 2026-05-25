import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const REGISTRY = {
    emblem_indebted: {
        label: 'INDEBITATO',
        icon: '⚖',
        color: '#D27272',
        bgRgb: '210,114,114',
        detail: (s) => (s.debt > 0 ? `${s.debt}` : undefined),
    },
    emblem_enterprise_mode: {
        label: 'IMPRESA',
        icon: '◎',
        color: '#F1B870',
        bgRgb: '255,160,70',
        detail: (s) => s.enterpriseMode.stage ?? undefined,
    },
    emblem_maturity: {
        label: 'MATURITÀ',
        icon: '✦',
        color: '#C9A86A',
        bgRgb: '201,168,106',
    },
};
export function activeEmblems(state) {
    const out = [];
    const flagSet = new Set(state.flags);
    for (const [flag, spec] of Object.entries(REGISTRY)) {
        if (flagSet.has(flag))
            out.push({ key: flag, spec, detail: spec.detail?.(state) });
    }
    return out;
}
export function EmblemsRow({ state, compact = false }) {
    const emblems = activeEmblems(state);
    if (emblems.length === 0)
        return null;
    return (_jsx("div", { style: { display: 'flex', gap: 6, flexWrap: 'wrap' }, children: emblems.map(({ key, spec, detail }) => (_jsxs("span", { style: {
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: compact ? '3px 7px' : '4px 8px',
                borderRadius: 100,
                background: `linear-gradient(135deg, rgba(${spec.bgRgb},0.20), rgba(${spec.bgRgb},0.06))`,
                border: `1px solid rgba(${spec.bgRgb},0.55)`,
                color: spec.color,
                fontSize: compact ? 8 : 9,
            }, children: [_jsx("span", { style: { fontSize: compact ? 9 : 11, lineHeight: 1 }, children: spec.icon }), _jsx("span", { className: "mono caps", style: { letterSpacing: '0.18em', lineHeight: 1 }, children: spec.label }), detail && (_jsx("span", { className: "mono", style: { opacity: 0.8, fontSize: compact ? 8 : 9 }, children: detail }))] }, key))) }));
}
