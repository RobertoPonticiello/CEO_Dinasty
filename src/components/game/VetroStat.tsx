// VetroStat — totem icona+barra (no numero).
import type { StatKey } from '../../game/gameTypes';

const STAT_META: Record<StatKey, { short: string; max: number; color: string }> = {
  mentalHealth: { short: 'MENTE',       max: 10,  color: '#7BA0C4' },
  patrimony:    { short: 'PATRIMONIO',  max: 100, color: '#C9A86A' },
  reputation:   { short: 'REPUTAZIONE', max: 10,  color: '#D97757' },
  skills:       { short: 'SKILLS',      max: 10,  color: '#8FB48A' },
};

function withAlpha(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function StatGlyph({ kind, color }: { kind: StatKey; color: string }) {
  if (kind === 'mentalHealth') return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill={color}>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 21 C4.5 15.8 8 13.5 12 13.5 C16 13.5 19.5 15.8 19.5 21 Z" />
    </svg>
  );
  if (kind === 'patrimony') return (
    <svg viewBox="0 0 24 24" width="18" height="18">
      <circle cx="12" cy="12" r="9" fill={color} />
      <circle cx="12" cy="12" r="5.6" fill="none" stroke="#0A0B14" strokeWidth="1.4" />
      <line x1="12" y1="6.2" x2="12" y2="17.8" stroke="#0A0B14" strokeWidth="1.4" />
    </svg>
  );
  if (kind === 'reputation') return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill={color}>
      <path d="M12 2.2 L14.3 9 L21.5 9 L15.7 13.4 L17.9 20.4 L12 16.1 L6.1 20.4 L8.3 13.4 L2.5 9 L9.7 9 Z" />
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="12" cy="4.5" r="1.8" fill={color} stroke="none" />
      <path d="M12 6 L4.5 21 M12 6 L19.5 21" />
      <path d="M7.2 15 L16.8 15" strokeDasharray="1.4 2" />
    </svg>
  );
}

export function VetroStat({ kind, value, showNumbers = false }: { kind: StatKey; value: number; showNumbers?: boolean }) {
  const m = STAT_META[kind];
  const pct = Math.max(0, Math.min(1, value / m.max));
  const crit = (kind === 'patrimony' ? value <= 15 : value <= 2);
  const c = crit ? '#D27272' : m.color;

  // Anello SVG attorno all'icona — sostituisce la barra orizzontale.
  // Geometria: cerchio centrato, raggio 17, spessore 3, parte dall'alto (rotate -90).
  const R = 17;
  const STROKE = 3;
  const SIZE = (R + STROKE) * 2; // 40px
  const CIRC = 2 * Math.PI * R;
  const dash = pct * CIRC;

  return (
    <div style={{
      flex: 1, padding: '8px 4px 6px', textAlign: 'center',
      borderRadius: 12, position: 'relative',
      background: `radial-gradient(circle at 50% 35%, ${withAlpha(c, 0.18)}, transparent 70%)`,
    }}>
      <div style={{
        width: SIZE, height: SIZE, margin: '0 auto 4px',
        position: 'relative',
      }}>
        {/* Anello: traccia di sfondo + arco progresso */}
        <svg
          width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}
          style={{
            position: 'absolute', inset: 0,
            transform: 'rotate(-90deg)',
            filter: crit ? `drop-shadow(0 0 6px ${withAlpha(c, 0.7)})` : undefined,
          }}
          aria-hidden
        >
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth={STROKE}
          />
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke={c}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${CIRC}`}
            style={{ transition: 'stroke-dasharray .45s ease' }}
          />
        </svg>
        {/* Glyph al centro */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <StatGlyph kind={kind} color={c} />
        </div>
        {/* Pallino critico in alto-destra fuori dall'anello */}
        {crit && (
          <span style={{
            position: 'absolute', top: -1, right: -1,
            width: 6, height: 6, borderRadius: 6, background: c,
            boxShadow: `0 0 6px ${c}`,
            animation: 'dyn-pulse-gold 1.4s infinite ease-in-out',
          }} />
        )}
      </div>
      <div className="mono caps" style={{
        fontSize: 7.5, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.16em',
      }}>{m.short}</div>
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 2, marginTop: 2,
        minHeight: 13,
      }}>
        {showNumbers ? (
          <>
            <span className="mono" style={{
              fontSize: 13, color: '#fff', fontWeight: 600, lineHeight: 1,
            }}>{value}</span>
            <span className="mono" style={{
              fontSize: 8, color: 'rgba(255,255,255,0.4)', lineHeight: 1,
            }}>/{m.max}</span>
          </>
        ) : (
          <span className="mono" style={{
            fontSize: 11, color: 'rgba(255,255,255,0.22)', lineHeight: 1, letterSpacing: 1,
          }}>· · ·</span>
        )}
      </div>
    </div>
  );
}
