// EventCard "Vetro" — wrapper swipeable + carta visiva.
import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import type { Card, Choice, StatKey } from '../../game/gameTypes';
import { CardScene } from './CardScene';
import { directionToGlyph, effectsToPreview, STAT_COLORS, STAT_KEYS, STAT_SHORT } from './previewIcons';
import { getNpcGlow } from './npcStyles';

interface EventCardProps {
  card: Card;
  onChoose: (choiceId: string) => void;
  enabled?: boolean;
  // Quando true, la carta si dimensiona riempiendo l'altezza del wrapper
  // (height 100% + aspectRatio) invece della larghezza. Utile per il GameScreen
  // dove vogliamo che tutto entri nel viewport senza scroll.
  fitHeight?: boolean;
  // Mostra le freccette di direzione (↑/↓) sulle pill d'impatto. Sbloccato solo
  // con la Maturità: senza, le pill si illuminano per indicare QUALI stat sono
  // toccate ma non IN CHE MODO.
  showDirections?: boolean;
}

const SWIPE_THRESHOLD = 80;

function StatGlyph({ kind, color, size = 12 }: { kind: StatKey; color: string; size?: number }) {
  if (kind === 'mentalHealth') return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 21 C4.5 15.8 8 13.5 12 13.5 C16 13.5 19.5 15.8 19.5 21 Z" />
    </svg>
  );
  if (kind === 'patrimony') return (
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <circle cx="12" cy="12" r="9" fill={color} />
      <circle cx="12" cy="12" r="5.6" fill="none" stroke="#0A0B14" strokeWidth="1.4" />
      <line x1="12" y1="6.2" x2="12" y2="17.8" stroke="#0A0B14" strokeWidth="1.4" />
    </svg>
  );
  if (kind === 'reputation') return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
      <path d="M12 2.2 L14.3 9 L21.5 9 L15.7 13.4 L17.9 20.4 L12 16.1 L6.1 20.4 L8.3 13.4 L2.5 9 L9.7 9 Z" />
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="12" cy="4.5" r="1.8" fill={color} stroke="none" />
      <path d="M12 6 L4.5 21 M12 6 L19.5 21" />
      <path d="M7.2 15 L16.8 15" strokeDasharray="1.4 2" />
    </svg>
  );
}

function withAlpha(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function timeLabel(years: number): string {
  if (years < 1) {
    const m = Math.max(1, Math.round(years * 12));
    return `${m} MESI`;
  }
  const y = Math.round(years);
  return `${y} ${y === 1 ? 'ANNO' : 'ANNI'}`;
}

function impactedStats(card: Card): StatKey[] {
  const set = new Set<StatKey>();
  for (const c of card.choices) {
    for (const k of STAT_KEYS) {
      if ((c.effects[k] ?? 0) !== 0) set.add(k);
      if (c.preview && k in c.preview) set.add(k);
    }
  }
  return Array.from(set);
}

function PillStat({ icon, label, color, bright }: {
  icon: React.ReactNode; label?: string | null; color: string; bright?: boolean;
}) {
  const fg = bright ? color : 'rgba(255,255,255,0.55)';
  return (
    <div style={{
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
    }}>
      {icon}
      {label && (
        <span className="mono caps" style={{
          fontSize: 8.5, letterSpacing: '0.16em', lineHeight: 1, fontWeight: 600,
        }}>{label}</span>
      )}
    </div>
  );
}

/**
 * Overlay della scelta in stile Tinder: appare nell'angolo SUPERIORE della carta,
 * a sinistra (scelta A) o a destra (scelta B), durante lo swipe. Inclinato di
 * pochi gradi come una stampigliatura, traslucido sul titolo della card.
 */
function ChoiceLabelOverlay({ side, choice, opacity }: { side: 'left' | 'right'; choice: Choice; opacity: number }) {
  if (opacity <= 0.02) return null;
  // Ramp più aggressiva: l'etichetta diventa subito leggibile col primo accenno di swipe.
  const o = Math.min(1, opacity * 2.2);
  const color = side === 'left' ? '#FFB8B8' : '#B8E8C8';
  const tintRgb = side === 'left' ? '255,184,184' : '184,232,200';
  // Rotazione minima: con 12° l'angolo opposto esce dalla carta e viene tagliato dall'overflow:hidden.
  const rotate = side === 'left' ? -4 : 4;
  const horizPos = side === 'left' ? { left: 12 } : { right: 12 };
  return (
    <div style={{
      // Sotto al titolo, sopra all'immagine — area visibile e non tagliata.
      position: 'absolute', top: 78, ...horizPos,
      pointerEvents: 'none', zIndex: 5,
      opacity: o,
      transform: `rotate(${rotate}deg)`,
      transformOrigin: side === 'left' ? 'top left' : 'top right',
      transition: 'opacity .12s ease',
      borderRadius: 12,
      padding: '10px 14px 11px',
      maxWidth: '62%',
      background: `rgba(10,11,20,${0.72 + 0.18 * o})`,
      backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
      border: `2px solid ${color}`,
      boxShadow: `0 12px 26px rgba(0,0,0,0.55), 0 0 22px rgba(${tintRgb},${0.35 * o})`,
      textAlign: side === 'left' ? 'left' : 'right',
    }}>
      <div className="mono caps" style={{
        fontSize: 9, letterSpacing: '0.32em', color, opacity: 0.9, marginBottom: 4,
      }}>
        {side === 'left' ? 'SCELTA A' : 'SCELTA B'}
      </div>
      <div className="serif" style={{
        fontSize: 16, fontWeight: 500, lineHeight: 1.2, fontStyle: 'italic',
        letterSpacing: -0.2, color: '#fff',
        display: '-webkit-box',
        WebkitLineClamp: 3 as unknown as number,
        WebkitBoxOrient: 'vertical' as React.CSSProperties['WebkitBoxOrient'],
        overflow: 'hidden',
      }}>
        {choice.label}
      </div>
    </div>
  );
}

interface CardVisualProps {
  card: Card;
  leftOverlay?: number;
  rightOverlay?: number;
  showDirections?: boolean;
}

export function VetroCardVisual({ card, leftOverlay = 0, rightOverlay = 0, showDirections = false }: CardVisualProps) {
  const choiceA = card.choices[0];
  const choiceB = card.choices[1];
  const activeOverlay = Math.max(leftOverlay, rightOverlay);
  const activeSide: 'left' | 'right' = rightOverlay > leftOverlay ? 'right' : 'left';
  const activeChoice = activeSide === 'right' ? choiceB : choiceA;
  const previewing = activeOverlay > 0.15 && !!activeChoice;

  const activePreview = activeChoice ? (activeChoice.preview ?? effectsToPreview(activeChoice.effects)) : {};

  const speakerName = card.speaker ? card.speaker.split('—')[0]?.trim() : null;
  const speakerRole = card.role
    ?? (card.speaker?.includes('—') ? card.speaker.split('—')[1]?.trim() : null);
  const cardIdShort = card.id.split('_').pop()?.slice(0, 3).toUpperCase() ?? 'EVT';

  const stats = impactedStats(card);

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      borderRadius: 26,
      background: 'linear-gradient(160deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 60%, rgba(255,255,255,0.10) 100%)',
      backdropFilter: 'blur(24px) saturate(1.2)',
      WebkitBackdropFilter: 'blur(24px) saturate(1.2)',
      border: '1px solid rgba(255,255,255,0.22)',
      boxShadow: '0 28px 70px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(255,255,255,0.06)',
      userSelect: 'none',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        position: 'absolute', top: 1, left: 1, right: 1, height: '36%',
        borderRadius: '25px 25px 60% 60%',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 16px 0', position: 'relative', zIndex: 2,
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {[1, 2, 3].map((i) => (
            <span key={i} style={{
              width: 4, height: 4, borderRadius: 4,
              background: i === 2 ? '#8FB48A' : 'rgba(255,255,255,0.32)',
            }} />
          ))}
        </div>
        <span className="mono caps" style={{
          fontSize: 8, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.28em',
        }}>EVT · {cardIdShort}</span>
      </div>

      {/* Titolo — altezza massima FISSA: max 2 righe, ellipsis se eccede */}
      <div style={{
        padding: '8px 18px 6px', position: 'relative', zIndex: 2,
        height: 60,
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-start',
      }}>
        <div className="serif" style={{
          fontSize: 22, lineHeight: 1.08, color: '#fff', fontWeight: 500,
          letterSpacing: -0.3, fontStyle: 'italic',
          display: '-webkit-box',
          WebkitLineClamp: 2 as unknown as number,
          WebkitBoxOrient: 'vertical' as React.CSSProperties['WebkitBoxOrient'],
          overflow: 'hidden',
        }}>{card.title}</div>
        <div style={{ width: 28, height: 1, background: '#C9A86A', marginTop: 'auto', opacity: 0.85 }} />
      </div>

      <div style={{
        margin: '4px 14px 0', height: 138,
        borderRadius: 16, overflow: 'hidden',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.10)',
        position: 'relative', zIndex: 2,
        flexShrink: 0,
      }}>
        <CardScene card={card} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, transparent 30%)',
          pointerEvents: 'none',
        }} />
      </div>

      <div style={{
        padding: '12px 14px 4px', position: 'relative', zIndex: 2,
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          <PillStat
            icon={<span style={{ fontSize: 10 }}>⏳</span>}
            label={previewing && activeChoice ? timeLabel(activeChoice.effects.timeYears) : '?'}
            color="#C9A86A"
            bright={previewing}
          />
          {stats.map((s) => {
            const color = STAT_COLORS[s];
            const dirRaw = previewing ? activePreview[s] : undefined;
            const impacted = previewing && dirRaw !== undefined;
            const glyph = impacted ? directionToGlyph(dirRaw) : null;
            // Con Maturità: mostra la freccetta (↑/↓ = in che modo).
            // Senza: la pill si illumina (quale stat) ma resta col nome breve.
            const label = showDirections ? (glyph ?? STAT_SHORT[s]) : STAT_SHORT[s];
            return (
              <PillStat
                key={s}
                icon={<StatGlyph kind={s} color={impacted ? color : 'rgba(255,255,255,0.55)'} size={12} />}
                label={label}
                color={color}
                bright={impacted}
              />
            );
          })}
          {/* risk pill se la carta lo dichiara su qualche preview */}
          {previewing && activePreview['risk'] && (
            <PillStat
              icon={<span style={{ fontSize: 10 }}>⚠</span>}
              label={null}
              color="#D27272"
              bright
            />
          )}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {speakerName && (
        <div style={{
          margin: '0 14px 12px', padding: '8px 12px',
          borderRadius: 12,
          background: 'rgba(10,11,20,0.4)',
          backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.14)',
          position: 'relative', zIndex: 2,
          display: 'flex', alignItems: 'baseline', gap: 8,
        }}>
          <span className="mono" style={{ fontSize: 11, color: '#C9A86A', letterSpacing: 0.5 }}>▸</span>
          <span style={{
            fontSize: 13.5, color: '#fff', fontWeight: 500,
            letterSpacing: -0.2, lineHeight: 1.1,
          }}>{speakerName}</span>
          {speakerRole && (
            <span className="mono caps" style={{
              fontSize: 8, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.18em', marginLeft: 'auto',
            }}>{speakerRole}</span>
          )}
        </div>
      )}

      {choiceA && <ChoiceLabelOverlay side="left" choice={choiceA} opacity={leftOverlay} />}
      {choiceB && <ChoiceLabelOverlay side="right" choice={choiceB} opacity={rightOverlay} />}
    </div>
  );
}

export function EventCard({ card, onChoose, enabled = true, fitHeight = false, showDirections = false }: EventCardProps) {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState<'left' | 'right' | null>(null);
  const startX = useRef(0);

  const swipeable = card.choices.length === 2;
  const choiceLeft = card.choices[0];
  const choiceRight = card.choices[1];

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled || exiting || !swipeable) return;
    setDragging(true);
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDx(e.clientX - startX.current);
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(dx) > SWIPE_THRESHOLD && swipeable) {
      const dir = dx > 0 ? 'right' : 'left';
      setExiting(dir);
      const choice = dir === 'left' ? choiceLeft : choiceRight;
      const choiceId = choice?.id ?? '';
      window.setTimeout(() => {
        setDx(0); setExiting(null);
        if (choiceId) onChoose(choiceId);
      }, 240);
    } else {
      setDx(0);
    }
  };

  const rot = dx / 20;
  const tx = exiting === 'right' ? 600 : exiting === 'left' ? -600 : dx;
  const transition = dragging ? 'none' : 'transform .26s cubic-bezier(.4,1.2,.4,1), opacity .26s';
  const leftOverlay  = Math.min(1, Math.max(0, -dx / SWIPE_THRESHOLD));
  const rightOverlay = Math.min(1, Math.max(0,  dx / SWIPE_THRESHOLD));

  const npcGlow = getNpcGlow(card);

  const wrapperStyle: CSSProperties = fitHeight
    ? { position: 'relative', height: '100%', width: 'auto', aspectRatio: '290 / 380', maxWidth: '100%', margin: '0 auto' }
    : { position: 'relative', width: '100%', maxWidth: 320, aspectRatio: '290 / 380', margin: '0 auto' };

  return (
    <div style={wrapperStyle}>
      {npcGlow && (
        <>
          {/* Bagliore caratteristico dell'NPC: layer dietro la carta */}
          <div style={{
            position: 'absolute', inset: -16, borderRadius: 40,
            background: `radial-gradient(closest-side, rgba(${npcGlow.rgb},0.55), rgba(${npcGlow.rgb},0.05) 70%, transparent 100%)`,
            filter: 'blur(18px)',
            animation: 'dyn-npc-glow 2.6s ease-in-out infinite',
            zIndex: 0, pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', inset: -2, borderRadius: 28,
            boxShadow: `0 0 0 1.5px ${npcGlow.color}AA, 0 0 26px 6px rgba(${npcGlow.rgb},0.45)`,
            zIndex: 1, pointerEvents: 'none',
          }} />
        </>
      )}
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={{
          position: 'absolute', inset: 0,
          transform: `translateX(${tx}px) rotate(${rot}deg)`,
          opacity: exiting ? 0 : 1,
          transition,
          cursor: swipeable ? (dragging ? 'grabbing' : 'grab') : 'default',
          touchAction: 'none',
          willChange: 'transform',
          zIndex: 2,
        }}
      >
        <VetroCardVisual card={card} leftOverlay={leftOverlay} rightOverlay={rightOverlay} showDirections={showDirections} />
      </div>
    </div>
  );
}
