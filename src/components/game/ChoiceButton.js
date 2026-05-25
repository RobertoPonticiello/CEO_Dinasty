import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { directionToGlyph, effectsToPreview, isStatKey, STAT_COLORS, STAT_SHORT } from './previewIcons';
function timeLabel(years) {
    if (years < 1) {
        const months = Math.max(1, Math.round(years * 12));
        return `${months} MESI`;
    }
    const y = Math.round(years);
    return `${y} ${y === 1 ? 'ANNO' : 'ANNI'}`;
}
export function ChoiceButton({ side, choice, onClick, disabled }) {
    const preview = choice.preview ?? effectsToPreview(choice.effects);
    return (_jsxs("button", { onClick: onClick, disabled: disabled, style: {
            flex: 1,
            textAlign: side === 'left' ? 'left' : 'right',
            background: 'rgba(234,230,221,0.04)',
            border: '1px solid rgba(234,230,221,0.18)',
            borderRadius: 4,
            padding: '12px 12px 11px',
            minHeight: 100,
            position: 'relative',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            overflow: 'hidden',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.4 : 1,
            WebkitTapHighlightColor: 'transparent',
        }, children: [_jsx("span", { style: {
                    position: 'absolute', top: 6, [side === 'left' ? 'left' : 'right']: 6,
                    color: 'rgba(234,230,221,0.22)', fontSize: 10,
                }, className: "mono", children: side === 'left' ? '◂ A' : 'B ▸' }), _jsx("span", { style: {
                    position: 'absolute',
                    [side === 'left' ? 'left' : 'right']: -1, top: -1,
                    width: 14, height: 14,
                    borderTop: '1px solid #C9A86A',
                    [side === 'left' ? 'borderLeft' : 'borderRight']: '1px solid #C9A86A',
                } }), _jsx("div", { className: "serif", style: {
                    fontSize: 15, lineHeight: 1.2, color: '#EAE6DD', fontWeight: 500,
                    paddingLeft: side === 'left' ? 18 : 0,
                    paddingRight: side === 'right' ? 18 : 0,
                    marginTop: 4,
                }, children: choice.label }), _jsxs("div", { style: {
                    display: 'flex', flexWrap: 'wrap', gap: '4px 8px',
                    justifyContent: side === 'left' ? 'flex-start' : 'flex-end',
                    marginTop: 8,
                }, children: [Object.entries(preview).map(([key, val]) => {
                        const glyph = directionToGlyph(val);
                        if (isStatKey(key)) {
                            return (_jsxs("span", { className: "mono caps", style: {
                                    fontSize: 9, color: STAT_COLORS[key], letterSpacing: '0.1em',
                                }, children: [STAT_SHORT[key], " ", glyph] }, key));
                        }
                        if (key === 'time') {
                            return (_jsx("span", { className: "mono caps", style: { fontSize: 9, color: '#C9A86A', letterSpacing: '0.1em' }, children: glyph }, key));
                        }
                        if (key === 'risk') {
                            return (_jsx("span", { className: "mono caps", style: { fontSize: 9, color: '#D27272', letterSpacing: '0.1em' }, children: "\u26A0" }, key));
                        }
                        if (key === 'status') {
                            return (_jsxs("span", { className: "mono caps", style: { fontSize: 9, color: '#C9A86A', letterSpacing: '0.1em' }, children: ["\u2192 ", String(val).toUpperCase()] }, key));
                        }
                        return null;
                    }), _jsxs("span", { className: "mono caps", style: { fontSize: 8.5, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.16em' }, children: ["\u23F3 ", timeLabel(choice.effects.timeYears)] })] })] }));
}
