import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// EventCard "Vetro" — wrapper swipeable + carta visiva.
import { useRef, useState } from 'react';
import { CardScene } from './CardScene';
import { directionToGlyph, effectsToPreview, STAT_COLORS, STAT_KEYS, STAT_SHORT } from './previewIcons';
const SWIPE_THRESHOLD = 80;
function StatGlyph({ kind, color, size = 12 }) {
    if (kind === 'mentalHealth')
        return (_jsxs("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: color, children: [_jsx("circle", { cx: "12", cy: "8.5", r: "3.8" }), _jsx("path", { d: "M4.5 21 C4.5 15.8 8 13.5 12 13.5 C16 13.5 19.5 15.8 19.5 21 Z" })] }));
    if (kind === 'patrimony')
        return (_jsxs("svg", { viewBox: "0 0 24 24", width: size, height: size, children: [_jsx("circle", { cx: "12", cy: "12", r: "9", fill: color }), _jsx("circle", { cx: "12", cy: "12", r: "5.6", fill: "none", stroke: "#0A0B14", strokeWidth: "1.4" }), _jsx("line", { x1: "12", y1: "6.2", x2: "12", y2: "17.8", stroke: "#0A0B14", strokeWidth: "1.4" })] }));
    if (kind === 'reputation')
        return (_jsx("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: color, children: _jsx("path", { d: "M12 2.2 L14.3 9 L21.5 9 L15.7 13.4 L17.9 20.4 L12 16.1 L6.1 20.4 L8.3 13.4 L2.5 9 L9.7 9 Z" }) }));
    return (_jsxs("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: color, strokeWidth: "1.6", strokeLinejoin: "round", strokeLinecap: "round", children: [_jsx("circle", { cx: "12", cy: "4.5", r: "1.8", fill: color, stroke: "none" }), _jsx("path", { d: "M12 6 L4.5 21 M12 6 L19.5 21" }), _jsx("path", { d: "M7.2 15 L16.8 15", strokeDasharray: "1.4 2" })] }));
}
function withAlpha(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}
function timeLabel(years) {
    if (years < 1) {
        const m = Math.max(1, Math.round(years * 12));
        return `${m} MESI`;
    }
    const y = Math.round(years);
    return `${y} ${y === 1 ? 'ANNO' : 'ANNI'}`;
}
function impactedStats(card) {
    const set = new Set();
    for (const c of card.choices) {
        for (const k of STAT_KEYS) {
            if ((c.effects[k] ?? 0) !== 0)
                set.add(k);
            if (c.preview && k in c.preview)
                set.add(k);
        }
    }
    return Array.from(set);
}
function PillStat({ icon, label, color, bright }) {
    const fg = bright ? color : 'rgba(255,255,255,0.55)';
    return (_jsxs("div", { style: {
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '4px 8px',
            borderRadius: 12,
            background: bright
                ? `linear-gradient(135deg, ${withAlpha(color, 0.22)}, ${withAlpha(color, 0.06)})`
                : 'rgba(255,255,255,0.06)',
            border: `1px solid ${bright ? withAlpha(color, 0.4) : 'rgba(255,255,255,0.12)'}`,
            color: fg,
            transition: 'all .18s ease',
            lineHeight: 1,
        }, children: [icon, label && (_jsx("span", { className: "mono caps", style: {
                    fontSize: 8.5, letterSpacing: '0.16em', lineHeight: 1, fontWeight: 600,
                }, children: label }))] }));
}
/**
 * Overlay della scelta che appare gradualmente SOPRA l'immagine della carta.
 * NON copre la zona AREE D'IMPATTO né il footer speaker.
 * Coordinate approssimative: image area = top 14% → 56%.
 */
function ChoiceLabelOverlay({ side, choice, opacity }) {
    if (opacity <= 0.02)
        return null;
    const color = side === 'left' ? '#FFB8B8' : '#B8E8C8';
    const tintRgb = side === 'left' ? '255,184,184' : '184,232,200';
    return (_jsxs("div", { style: {
            // Box ristretto: copre solo la zona dell'immagine, NON gli impact pills sotto.
            position: 'absolute', left: 14, right: 14, top: 60, height: 152,
            pointerEvents: 'none', zIndex: 4,
            opacity,
            transition: 'opacity .14s ease',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: 16,
        }, children: [_jsx("div", { style: {
                    position: 'absolute', inset: 0, borderRadius: 16,
                    background: side === 'left'
                        ? `linear-gradient(135deg, rgba(${tintRgb},${0.40 * opacity}) 0%, rgba(${tintRgb},${0.10 * opacity}) 100%)`
                        : `linear-gradient(225deg, rgba(${tintRgb},${0.40 * opacity}) 0%, rgba(${tintRgb},${0.10 * opacity}) 100%)`,
                } }), _jsxs("div", { style: {
                    position: 'relative',
                    padding: '12px 16px',
                    borderRadius: 10,
                    background: 'rgba(10,11,20,0.78)',
                    backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                    border: `1px solid ${color}`,
                    boxShadow: `0 12px 30px rgba(0,0,0,0.5), 0 0 30px rgba(${tintRgb},${0.30 * opacity})`,
                    maxWidth: '90%',
                    textAlign: 'center',
                }, children: [_jsx("div", { className: "mono caps", style: {
                            fontSize: 8.5, letterSpacing: '0.32em', color, opacity: 0.85, marginBottom: 6,
                        }, children: side === 'left' ? '◂ SCELTA A' : 'SCELTA B ▸' }), _jsxs("div", { className: "serif", style: {
                            fontSize: 17, fontWeight: 500, lineHeight: 1.15, fontStyle: 'italic',
                            letterSpacing: -0.2, color: '#fff',
                        }, children: ["\u00AB ", choice.label, " \u00BB"] })] })] }));
}
export function VetroCardVisual({ card, leftOverlay = 0, rightOverlay = 0 }) {
    const choiceA = card.choices[0];
    const choiceB = card.choices[1];
    const activeOverlay = Math.max(leftOverlay, rightOverlay);
    const activeSide = rightOverlay > leftOverlay ? 'right' : 'left';
    const activeChoice = activeSide === 'right' ? choiceB : choiceA;
    const previewing = activeOverlay > 0.15 && !!activeChoice;
    const activePreview = activeChoice ? (activeChoice.preview ?? effectsToPreview(activeChoice.effects)) : {};
    const speakerName = card.speaker ? card.speaker.split('—')[0]?.trim() : null;
    const speakerRole = card.role
        ?? (card.speaker?.includes('—') ? card.speaker.split('—')[1]?.trim() : null);
    const cardIdShort = card.id.split('_').pop()?.slice(0, 3).toUpperCase() ?? 'EVT';
    const stats = impactedStats(card);
    return (_jsxs("div", { style: {
            width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
            borderRadius: 26,
            background: 'linear-gradient(160deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 60%, rgba(255,255,255,0.10) 100%)',
            backdropFilter: 'blur(24px) saturate(1.2)',
            WebkitBackdropFilter: 'blur(24px) saturate(1.2)',
            border: '1px solid rgba(255,255,255,0.22)',
            boxShadow: '0 28px 70px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(255,255,255,0.06)',
            userSelect: 'none',
            display: 'flex', flexDirection: 'column',
        }, children: [_jsx("div", { style: {
                    position: 'absolute', top: 1, left: 1, right: 1, height: '36%',
                    borderRadius: '25px 25px 60% 60%',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, transparent 100%)',
                    pointerEvents: 'none',
                } }), _jsxs("div", { style: {
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 16px 0', position: 'relative', zIndex: 2,
                }, children: [_jsx("div", { style: { display: 'flex', gap: 5 }, children: [1, 2, 3].map((i) => (_jsx("span", { style: {
                                width: 4, height: 4, borderRadius: 4,
                                background: i === 2 ? '#8FB48A' : 'rgba(255,255,255,0.32)',
                            } }, i))) }), _jsxs("span", { className: "mono caps", style: {
                            fontSize: 8, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.28em',
                        }, children: ["EVT \u00B7 ", cardIdShort] })] }), _jsxs("div", { style: { padding: '8px 18px 6px', position: 'relative', zIndex: 2 }, children: [_jsx("div", { className: "serif", style: {
                            fontSize: 22, lineHeight: 1.05, color: '#fff', fontWeight: 500,
                            letterSpacing: -0.3, fontStyle: 'italic',
                        }, children: card.title }), _jsx("div", { style: { width: 28, height: 1, background: '#C9A86A', marginTop: 7, opacity: 0.85 } })] }), _jsxs("div", { style: {
                    margin: '6px 14px 0', height: 148,
                    borderRadius: 16, overflow: 'hidden',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    position: 'relative', zIndex: 2,
                }, children: [_jsx(CardScene, { card: card }), _jsx("div", { style: {
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, transparent 30%)',
                            pointerEvents: 'none',
                        } })] }), _jsxs("div", { style: {
                    padding: '12px 14px 4px', position: 'relative', zIndex: 2,
                    display: 'flex', flexDirection: 'column', gap: 8,
                }, children: [_jsx("div", { className: "mono caps", style: {
                            fontSize: 7.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.24em',
                        }, children: previewing ? (activeSide === 'left' ? '◂ A' : 'B ▸') : "AREE D'IMPATTO" }), _jsxs("div", { style: { display: 'flex', flexWrap: 'wrap', gap: 5 }, children: [_jsx(PillStat, { icon: _jsx("span", { style: { fontSize: 10 }, children: "\u23F3" }), label: previewing && activeChoice ? timeLabel(activeChoice.effects.timeYears) : '?', color: "#C9A86A", bright: previewing }), stats.map((s) => {
                                const color = STAT_COLORS[s];
                                const dirRaw = previewing ? activePreview[s] : undefined;
                                const glyph = previewing && dirRaw !== undefined ? directionToGlyph(dirRaw) : null;
                                return (_jsx(PillStat, { icon: _jsx(StatGlyph, { kind: s, color: previewing && glyph ? color : 'rgba(255,255,255,0.55)', size: 12 }), label: glyph ?? STAT_SHORT[s], color: color, bright: previewing && !!glyph }, s));
                            }), previewing && activePreview['risk'] && (_jsx(PillStat, { icon: _jsx("span", { style: { fontSize: 10 }, children: "\u26A0" }), label: null, color: "#D27272", bright: true }))] })] }), _jsx("div", { style: { flex: 1 } }), speakerName && (_jsxs("div", { style: {
                    margin: '0 14px 12px', padding: '8px 12px',
                    borderRadius: 12,
                    background: 'rgba(10,11,20,0.4)',
                    backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    position: 'relative', zIndex: 2,
                    display: 'flex', alignItems: 'baseline', gap: 8,
                }, children: [_jsx("span", { className: "mono", style: { fontSize: 11, color: '#C9A86A', letterSpacing: 0.5 }, children: "\u25B8" }), _jsx("span", { style: {
                            fontSize: 13.5, color: '#fff', fontWeight: 500,
                            letterSpacing: -0.2, lineHeight: 1.1,
                        }, children: speakerName }), speakerRole && (_jsx("span", { className: "mono caps", style: {
                            fontSize: 8, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.18em', marginLeft: 'auto',
                        }, children: speakerRole }))] })), choiceA && _jsx(ChoiceLabelOverlay, { side: "left", choice: choiceA, opacity: leftOverlay }), choiceB && _jsx(ChoiceLabelOverlay, { side: "right", choice: choiceB, opacity: rightOverlay })] }));
}
export function EventCard({ card, onChoose, enabled = true, enterpriseGlow = false }) {
    const [dx, setDx] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [exiting, setExiting] = useState(null);
    const startX = useRef(0);
    const swipeable = card.choices.length === 2;
    const choiceLeft = card.choices[0];
    const choiceRight = card.choices[1];
    const onDown = (e) => {
        if (!enabled || exiting || !swipeable)
            return;
        setDragging(true);
        startX.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
        if (!dragging)
            return;
        setDx(e.clientX - startX.current);
    };
    const onUp = () => {
        if (!dragging)
            return;
        setDragging(false);
        if (Math.abs(dx) > SWIPE_THRESHOLD && swipeable) {
            const dir = dx > 0 ? 'right' : 'left';
            setExiting(dir);
            const choice = dir === 'left' ? choiceLeft : choiceRight;
            const choiceId = choice?.id ?? '';
            window.setTimeout(() => {
                setDx(0);
                setExiting(null);
                if (choiceId)
                    onChoose(choiceId);
            }, 240);
        }
        else {
            setDx(0);
        }
    };
    const rot = dx / 20;
    const tx = exiting === 'right' ? 600 : exiting === 'left' ? -600 : dx;
    const transition = dragging ? 'none' : 'transform .26s cubic-bezier(.4,1.2,.4,1), opacity .26s';
    const leftOverlay = Math.min(1, Math.max(0, -dx / SWIPE_THRESHOLD));
    const rightOverlay = Math.min(1, Math.max(0, dx / SWIPE_THRESHOLD));
    return (_jsxs("div", { style: { position: 'relative', width: '100%', maxWidth: 320, aspectRatio: '290 / 380', margin: '0 auto' }, children: [enterpriseGlow && (_jsxs(_Fragment, { children: [_jsx("div", { style: {
                            position: 'absolute', inset: -14, borderRadius: 36,
                            background: 'radial-gradient(closest-side, rgba(255,140,40,0.55), rgba(255,80,0,0.05) 70%, transparent 100%)',
                            filter: 'blur(16px)',
                            animation: 'dyn-enterprise-glow 2.4s ease-in-out infinite',
                            zIndex: 0, pointerEvents: 'none',
                        } }), _jsx("div", { style: {
                            position: 'absolute', inset: -2, borderRadius: 28,
                            boxShadow: '0 0 0 1.5px rgba(255,180,90,0.85), 0 0 24px 6px rgba(255,120,40,0.45)',
                            zIndex: 1, pointerEvents: 'none',
                            animation: 'dyn-enterprise-border 2.4s ease-in-out infinite',
                        } })] })), _jsx("div", { onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp, style: {
                    position: 'absolute', inset: 0,
                    transform: `translateX(${tx}px) rotate(${rot}deg)`,
                    opacity: exiting ? 0 : 1,
                    transition,
                    cursor: swipeable ? (dragging ? 'grabbing' : 'grab') : 'default',
                    touchAction: 'none',
                    willChange: 'transform',
                    zIndex: 2,
                }, children: _jsx(VetroCardVisual, { card: card, leftOverlay: leftOverlay, rightOverlay: rightOverlay }) })] }));
}
