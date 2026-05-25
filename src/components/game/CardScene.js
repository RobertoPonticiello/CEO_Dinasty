import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const PALETTES = {
    forest: ['#8FB48A', '#3D6E54', '#C9A86A'],
    burgundy: ['#D27272', '#A03A3A', '#E6C886'],
    rust: ['#D97757', '#7A3A20', '#F1B870'],
    ink: ['#7BA0C4', '#3A5A8E', '#C9A86A'],
    amber: ['#E6C886', '#A88A5A', '#D97757'],
    ash: ['#9A8260', '#5A4D38', '#7BA0C4'],
};
function pickScene(card) {
    const tags = new Set(card.tags ?? []);
    if (tags.has('startup') || tags.has('founder') || tags.has('career') || tags.has('corporate'))
        return 'startup';
    if (tags.has('family') || tags.has('mental_health') || tags.has('identity'))
        return 'family';
    if (tags.has('scandal') || tags.has('crisis') || tags.has('failure') || tags.has('risk'))
        return 'press';
    return 'abstract';
}
export function CardScene({ card }) {
    const palette = card.palette ?? 'forest';
    const scene = pickScene(card);
    const [c1, c2, c3] = PALETTES[palette];
    const uid = `${palette}-${scene}-${card.id}`;
    if (scene === 'startup') {
        return (_jsxs("svg", { viewBox: "0 0 240 200", preserveAspectRatio: "xMidYMid slice", style: { width: '100%', height: '100%' }, children: [_jsxs("defs", { children: [_jsxs("radialGradient", { id: `cs1a-${uid}`, cx: "50%", cy: "40%", r: "60%", children: [_jsx("stop", { offset: "0%", stopColor: c1, stopOpacity: "0.85" }), _jsx("stop", { offset: "100%", stopColor: c2, stopOpacity: "0.4" })] }), _jsxs("radialGradient", { id: `cs1b-${uid}`, cx: "50%", cy: "35%", r: "55%", children: [_jsx("stop", { offset: "0%", stopColor: "#fff", stopOpacity: "0.4" }), _jsx("stop", { offset: "100%", stopColor: c1, stopOpacity: "0" })] })] }), _jsx("circle", { cx: "60", cy: "150", r: "22", fill: `url(#cs1a-${uid})`, opacity: "0.55" }), _jsx("circle", { cx: "105", cy: "115", r: "28", fill: `url(#cs1a-${uid})`, opacity: "0.7" }), _jsx("circle", { cx: "158", cy: "78", r: "34", fill: `url(#cs1a-${uid})` }), _jsx("circle", { cx: "158", cy: "78", r: "34", fill: `url(#cs1b-${uid})` }), _jsx("circle", { cx: "200", cy: "40", r: "16", fill: c3, opacity: "0.7" }), _jsx("path", { d: "M40 180 Q120 100 210 30", stroke: c3, strokeWidth: "1", fill: "none", strokeOpacity: "0.35", strokeDasharray: "1 4" })] }));
    }
    if (scene === 'family') {
        return (_jsxs("svg", { viewBox: "0 0 240 200", preserveAspectRatio: "xMidYMid slice", style: { width: '100%', height: '100%' }, children: [_jsxs("defs", { children: [_jsxs("radialGradient", { id: `cs2a-${uid}`, cx: "35%", cy: "40%", r: "60%", children: [_jsx("stop", { offset: "0%", stopColor: c1, stopOpacity: "0.85" }), _jsx("stop", { offset: "100%", stopColor: c2, stopOpacity: "0.3" })] }), _jsxs("radialGradient", { id: `cs2b-${uid}`, cx: "65%", cy: "60%", r: "60%", children: [_jsx("stop", { offset: "0%", stopColor: c3, stopOpacity: "0.8" }), _jsx("stop", { offset: "100%", stopColor: c2, stopOpacity: "0.3" })] })] }), _jsx("circle", { cx: "90", cy: "100", r: "60", fill: `url(#cs2a-${uid})` }), _jsx("circle", { cx: "150", cy: "100", r: "60", fill: `url(#cs2b-${uid})`, style: { mixBlendMode: 'screen' } }), _jsx("circle", { cx: "120", cy: "100", r: "16", fill: "#fff", opacity: "0.45" }), _jsx("circle", { cx: "120", cy: "100", r: "6", fill: "#fff", opacity: "0.85" })] }));
    }
    if (scene === 'press') {
        return (_jsxs("svg", { viewBox: "0 0 240 200", preserveAspectRatio: "xMidYMid slice", style: { width: '100%', height: '100%' }, children: [_jsxs("defs", { children: [_jsxs("linearGradient", { id: `cs3a-${uid}`, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [_jsx("stop", { offset: "0%", stopColor: c1, stopOpacity: "0.85" }), _jsx("stop", { offset: "100%", stopColor: c2, stopOpacity: "0.3" })] }), _jsxs("radialGradient", { id: `cs3glow-${uid}`, cx: "55%", cy: "50%", r: "40%", children: [_jsx("stop", { offset: "0%", stopColor: "#fff", stopOpacity: "0.5" }), _jsx("stop", { offset: "100%", stopColor: c1, stopOpacity: "0" })] })] }), _jsx("polygon", { points: "20,160 80,40 140,90 100,170", fill: `url(#cs3a-${uid})`, opacity: "0.7" }), _jsx("polygon", { points: "120,40 200,60 220,150 140,180", fill: `url(#cs3a-${uid})`, opacity: "0.85" }), _jsx("rect", { width: "240", height: "200", fill: `url(#cs3glow-${uid})` }), _jsx("line", { x1: "120", y1: "40", x2: "100", y2: "170", stroke: "#fff", strokeWidth: "0.6", strokeOpacity: "0.5" }), _jsx("line", { x1: "200", y1: "60", x2: "140", y2: "180", stroke: "#fff", strokeWidth: "0.6", strokeOpacity: "0.3" })] }));
    }
    return (_jsxs("svg", { viewBox: "0 0 240 200", preserveAspectRatio: "xMidYMid slice", style: { width: '100%', height: '100%' }, children: [_jsx("defs", { children: _jsxs("radialGradient", { id: `csd-${uid}`, cx: "50%", cy: "50%", r: "60%", children: [_jsx("stop", { offset: "0%", stopColor: c1, stopOpacity: "0.85" }), _jsx("stop", { offset: "100%", stopColor: c2, stopOpacity: "0.2" })] }) }), _jsx("circle", { cx: "120", cy: "100", r: "80", fill: `url(#csd-${uid})` }), _jsx("circle", { cx: "120", cy: "100", r: "40", fill: c3, opacity: "0.2" })] }));
}
