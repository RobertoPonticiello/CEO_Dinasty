// Chrome condiviso "Vetro" — sfondo + pannelli + bottoni glass.
// Stesso linguaggio visivo del prototipo originale, ora in TS.
import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';

export type Mood = 'noir' | 'crimson' | 'gold' | 'archive';

interface BackdropProps {
  mood?: Mood;
  className?: string;
  // Abilita scroll verticale del contenuto quando supera il viewport
  // (necessario su schermi mobile per Game Over / Death con molti elementi).
  scrollable?: boolean;
}

const MOODS: Record<Mood, Array<{ w: number; h: number; x: number | string; y: number | string; c: string }>> = {
  noir: [
    { w: 380, h: 380, x: -120, y: -100, c: 'rgba(217,119,87,0.40)' },
    { w: 320, h: 320, x: 'right:-100', y: 'bottom:-80', c: 'rgba(123,160,196,0.42)' },
    { w: 280, h: 280, x: 100, y: 320, c: 'rgba(201,168,106,0.28)' },
  ],
  crimson: [
    { w: 420, h: 420, x: -150, y: -120, c: 'rgba(160,58,58,0.45)' },
    { w: 320, h: 320, x: 'right:-100', y: 'bottom:-100', c: 'rgba(58,32,32,0.55)' },
    { w: 240, h: 240, x: 80, y: 400, c: 'rgba(210,114,114,0.18)' },
  ],
  gold: [
    { w: 400, h: 400, x: -100, y: -120, c: 'rgba(201,168,106,0.55)' },
    { w: 320, h: 320, x: 'right:-80', y: 'bottom:-80', c: 'rgba(230,200,134,0.40)' },
    { w: 260, h: 260, x: 120, y: 380, c: 'rgba(255,220,160,0.18)' },
  ],
  archive: [
    { w: 380, h: 380, x: -120, y: -80, c: 'rgba(123,160,196,0.30)' },
    { w: 320, h: 320, x: 'right:-100', y: 'bottom:-80', c: 'rgba(143,180,138,0.28)' },
    { w: 260, h: 260, x: 80, y: 460, c: 'rgba(201,168,106,0.20)' },
  ],
};

export function VetroBackdrop({ mood = 'noir', children, className, scrollable = false }: PropsWithChildren<BackdropProps>) {
  return (
    <div
      className={className}
      style={{
        width: '100%', height: '100%', position: 'relative',
        overflowX: 'hidden',
        overflowY: scrollable ? 'auto' : 'hidden',
        WebkitOverflowScrolling: 'touch' as CSSProperties['WebkitOverflowScrolling'],
        background: '#0A0B14',
        color: '#fff',
      }}
    >
      {MOODS[mood].map((b, i) => {
        const style: CSSProperties = {
          position: 'absolute', width: b.w, height: b.h, borderRadius: b.w / 2,
          background: `radial-gradient(circle, ${b.c}, transparent 70%)`,
          filter: 'blur(44px)', pointerEvents: 'none',
        };
        if (typeof b.x === 'string') {
          const [side, val] = b.x.split(':'); (style as Record<string, unknown>)[side] = parseInt(val, 10);
        } else style.left = b.x;
        if (typeof b.y === 'string') {
          const [side, val] = b.y.split(':'); (style as Record<string, unknown>)[side] = parseInt(val, 10);
        } else style.top = b.y;
        return <div key={i} style={style} aria-hidden />;
      })}
      <div className="dyn-noise" />
      {children}
    </div>
  );
}

interface GlassPanelProps {
  padding?: string;
  style?: CSSProperties;
  accent?: string; // "201,168,106" — i tre valori RGB
  className?: string;
}

export function GlassPanel({ padding = '14px 16px', style, accent, children, className }: PropsWithChildren<GlassPanelProps>) {
  return (
    <div
      className={className}
      style={{
        borderRadius: 18,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(14px) saturate(1.1)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.1)',
        border: `1px solid ${accent ? `rgba(${accent},0.32)` : 'rgba(255,255,255,0.12)'}`,
        padding, position: 'relative', overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface GlassButtonProps {
  primary?: boolean;
  sub?: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
  disabled?: boolean;
}

export function GlassButton({ primary = false, sub, onClick, style, disabled, children }: PropsWithChildren<GlassButtonProps>) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%', padding: '14px 16px',
        borderRadius: 16,
        background: primary
          ? 'linear-gradient(180deg, rgba(201,168,106,0.95), rgba(201,168,106,0.75))'
          : 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        border: `1px solid ${primary ? 'rgba(201,168,106,0.7)' : 'rgba(255,255,255,0.16)'}`,
        color: primary ? '#0A0B14' : '#fff',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        textAlign: 'left',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
        boxShadow: primary
          ? '0 8px 28px rgba(201,168,106,0.35), inset 0 1px 0 rgba(255,255,255,0.4)'
          : 'inset 0 1px 0 rgba(255,255,255,0.12)',
        minHeight: 60,
        ...style,
      }}
    >
      <div style={{ minWidth: 0, flex: 1 }}>
        <div className="serif" style={{
          fontSize: 17, fontWeight: 500, lineHeight: 1.1,
          color: primary ? '#0A0B14' : '#fff',
        }}>{children}</div>
        {sub && (
          <div className="mono caps" style={{
            fontSize: 8.5,
            color: primary ? 'rgba(10,11,20,0.62)' : 'rgba(255,255,255,0.55)',
            letterSpacing: '0.22em', marginTop: 5,
          }}>{sub}</div>
        )}
      </div>
      <span className="mono" style={{
        fontSize: 14, color: primary ? '#0A0B14' : 'rgba(255,255,255,0.7)',
      }}>→</span>
    </button>
  );
}

export function toRoman(n: number): string {
  const r: Array<[string, number]> = [
    ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400], ['C', 100], ['XC', 90],
    ['L', 50], ['XL', 40], ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1],
  ];
  let out = ''; let v = n;
  for (const [s, val] of r) while (v >= val) { out += s; v -= val; }
  return out;
}
