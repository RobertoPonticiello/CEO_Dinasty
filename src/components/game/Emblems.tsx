// Emblems — badge visivi delle flag di stato (sistema, non narrativi).
// Vengono mostrati nell'header durante il gioco.
import type { GameState } from '../../game/gameTypes';

interface EmblemSpec {
  label: string;
  /** Icona unicode (manteniamo coerenza col tono Vetro). */
  icon: string;
  color: string;
  bgRgb: string;
  /** Tooltip / sub-label opzionale. */
  detail?: (state: GameState) => string | undefined;
}

const REGISTRY: Record<string, EmblemSpec> = {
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

export function activeEmblems(state: GameState): Array<{ key: string; spec: EmblemSpec; detail?: string }> {
  const out: Array<{ key: string; spec: EmblemSpec; detail?: string }> = [];
  const flagSet = new Set(state.flags);
  for (const [flag, spec] of Object.entries(REGISTRY)) {
    if (flagSet.has(flag)) out.push({ key: flag, spec, detail: spec.detail?.(state) });
  }
  return out;
}

export function EmblemsRow({ state, compact = false }: { state: GameState; compact?: boolean }) {
  const emblems = activeEmblems(state);
  if (emblems.length === 0) return null;
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {emblems.map(({ key, spec, detail }) => (
        <span key={key} style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: compact ? '3px 7px' : '4px 8px',
          borderRadius: 100,
          background: `linear-gradient(135deg, rgba(${spec.bgRgb},0.20), rgba(${spec.bgRgb},0.06))`,
          border: `1px solid rgba(${spec.bgRgb},0.55)`,
          color: spec.color,
          fontSize: compact ? 8 : 9,
        }}>
          <span style={{ fontSize: compact ? 9 : 11, lineHeight: 1 }}>{spec.icon}</span>
          <span className="mono caps" style={{ letterSpacing: '0.18em', lineHeight: 1 }}>
            {spec.label}
          </span>
          {detail && (
            <span className="mono" style={{ opacity: 0.8, fontSize: compact ? 8 : 9 }}>
              {detail}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
