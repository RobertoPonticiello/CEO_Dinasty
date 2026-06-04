// Card swipeable usata nelle schermate di esito (morte, successione, game over).
// Stesso linguaggio visivo della carta di gioco: trascina sinistra o destra,
// l'etichetta corrispondente si illumina in stile timbro. Permette di chiudere
// la run o ricominciare senza passare per menù.
import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';

interface SwipeOutcomeCardProps {
  leftLabel: string;
  leftSub: string;
  rightLabel: string;
  rightSub: string;
  onLeft: () => void;
  onRight: () => void;
  children: ReactNode;
  accent?: 'crimson' | 'gold' | 'noir';
}

const SWIPE_THRESHOLD = 90;

export function SwipeOutcomeCard({
  leftLabel, leftSub, rightLabel, rightSub, onLeft, onRight, children, accent = 'noir',
}: SwipeOutcomeCardProps) {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState<'left' | 'right' | null>(null);
  const startX = useRef(0);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (exiting) return;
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
    if (Math.abs(dx) > SWIPE_THRESHOLD) {
      const dir = dx > 0 ? 'right' : 'left';
      setExiting(dir);
      window.setTimeout(() => {
        if (dir === 'left') onLeft();
        else onRight();
      }, 260);
    } else {
      setDx(0);
    }
  };

  const rot = dx / 22;
  const tx = exiting === 'right' ? 600 : exiting === 'left' ? -600 : dx;
  const transition = dragging ? 'none' : 'transform .28s cubic-bezier(.4,1.2,.4,1), opacity .28s';
  const leftOverlay = Math.min(1, Math.max(0, -dx / SWIPE_THRESHOLD * 2.2));
  const rightOverlay = Math.min(1, Math.max(0, dx / SWIPE_THRESHOLD * 2.2));

  const accentBorder: CSSProperties['border'] =
    accent === 'crimson' ? '1px solid rgba(210,114,114,0.35)' :
    accent === 'gold' ? '1px solid rgba(201,168,106,0.40)' :
    '1px solid rgba(255,255,255,0.22)';

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 360, aspectRatio: '290 / 410', margin: '0 auto' }}>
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
          cursor: dragging ? 'grabbing' : 'grab',
          touchAction: 'none',
          willChange: 'transform',
          borderRadius: 26,
          background: 'linear-gradient(160deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 60%, rgba(255,255,255,0.10) 100%)',
          backdropFilter: 'blur(24px) saturate(1.2)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.2)',
          border: accentBorder,
          boxShadow: '0 28px 70px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(255,255,255,0.06)',
          userSelect: 'none',
          overflow: 'hidden',
          padding: '24px 22px 22px',
        }}
      >
        {/* riflesso decorativo in alto come nella card di gioco */}
        <div style={{
          position: 'absolute', top: 1, left: 1, right: 1, height: '36%',
          borderRadius: '25px 25px 60% 60%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 2, height: '100%' }}>
          {children}
        </div>

        <Stamp side="left" label={leftLabel} sub={leftSub} opacity={leftOverlay} />
        <Stamp side="right" label={rightLabel} sub={rightSub} opacity={rightOverlay} />
      </div>

      {/* indicatore swipe in basso */}
      <div className="mono caps" style={{
        position: 'absolute', bottom: -28, left: 0, right: 0, textAlign: 'center',
        fontSize: 8.5, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.32em',
        pointerEvents: 'none',
      }}>
        ◂ {leftLabel} · {rightLabel} ▸
      </div>
    </div>
  );
}

function Stamp({ side, label, sub, opacity }: { side: 'left' | 'right'; label: string; sub: string; opacity: number }) {
  if (opacity <= 0.02) return null;
  const color = side === 'left' ? '#FFB8B8' : '#B8E8C8';
  const tintRgb = side === 'left' ? '255,184,184' : '184,232,200';
  const rotate = side === 'left' ? -6 : 6;
  const horizPos: CSSProperties = side === 'left' ? { left: 18 } : { right: 18 };
  return (
    <div style={{
      position: 'absolute', top: 22, ...horizPos,
      pointerEvents: 'none', zIndex: 5,
      opacity,
      transform: `rotate(${rotate}deg)`,
      transformOrigin: side === 'left' ? 'top left' : 'top right',
      transition: 'opacity .12s ease',
      borderRadius: 10,
      padding: '10px 14px 11px',
      maxWidth: '62%',
      background: `rgba(10,11,20,${0.72 + 0.18 * opacity})`,
      backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      border: `2px solid ${color}`,
      boxShadow: `0 10px 24px rgba(0,0,0,0.55), 0 0 22px rgba(${tintRgb},${0.35 * opacity})`,
      textAlign: side === 'left' ? 'left' : 'right',
    }}>
      <div className="mono caps" style={{
        fontSize: 8.5, letterSpacing: '0.32em', color, opacity: 0.9, marginBottom: 3,
      }}>{sub}</div>
      <div className="serif" style={{
        fontSize: 17, fontWeight: 500, lineHeight: 1.15, fontStyle: 'italic',
        letterSpacing: -0.2, color: '#fff',
      }}>{label}</div>
    </div>
  );
}
