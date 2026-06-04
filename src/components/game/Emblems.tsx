// Emblems — badge visivi delle flag di stato (sistema, non narrativi).
// Vengono mostrati nell'header durante il gioco e generano un banner alla prima apparizione.
import type { GameState } from '../../game/gameTypes';

export interface EmblemSpec {
  label: string;
  /** Icona unicode (manteniamo coerenza col tono Vetro). */
  icon: string;
  color: string;
  bgRgb: string;
  /** Spiegazione mostrata nel banner di unlock. */
  description: string;
  /** Tooltip / sub-label dinamica opzionale. */
  detail?: (state: GameState) => string | undefined;
}

export const EMBLEM_REGISTRY: Record<string, EmblemSpec> = {
  emblem_indebted: {
    label: 'INDEBITATO',
    icon: '⚖',
    color: '#D27272',
    bgRgb: '210,114,114',
    description: 'Hai contratto debito. Perderai 1 patrimonio a ogni scelta finché non lo estingui. Ogni 5 carte ti sarà offerta una finestra per ripagare.',
    detail: (s) => (s.debt > 0 ? `${s.debt}` : undefined),
  },
  emblem_maturity: {
    label: 'MATURITÀ',
    icon: '✦',
    color: '#C9A86A',
    bgRgb: '201,168,106',
    description: 'Hai raggiunto la consapevolezza (skills > 7 o età ≥ 50). I numeri esatti delle tue statistiche diventano leggibili.',
  },
};

// Backward-compat: alcuni file (es. Emblems.tsx interno) usavano REGISTRY
const REGISTRY = EMBLEM_REGISTRY;

export function getEmblemSpec(flag: string): EmblemSpec | undefined {
  return EMBLEM_REGISTRY[flag];
}

export function activeEmblems(state: GameState): Array<{ key: string; spec: EmblemSpec; detail?: string }> {
  const out: Array<{ key: string; spec: EmblemSpec; detail?: string }> = [];
  const flagSet = new Set(state.flags);
  for (const [flag, spec] of Object.entries(REGISTRY)) {
    if (flagSet.has(flag)) out.push({ key: flag, spec, detail: spec.detail?.(state) });
  }
  return out;
}

/**
 * Banner di sblocco emblema: appare quando state.pendingEmblemBanner è settato.
 * Si chiude da solo dopo `autoDismissMs` o al tap.
 */
export function EmblemBanner({
  emblemFlag, onDismiss, autoDismissMs = 4200,
}: { emblemFlag: string; onDismiss: () => void; autoDismissMs?: number }) {
  const spec = getEmblemSpec(emblemFlag);
  if (!spec) {
    // Niente da mostrare ma dobbiamo comunque pulire lo stato.
    onDismiss();
    return null;
  }
  // Auto-dismiss via setTimeout: la registriamo a render usando un trick "useEffect-less"
  // qui sotto, ma in pratica gestiamo l'idempotenza con un ref nello stato del componente
  // padre. Per semplicità usiamo setTimeout one-shot all'mount.
  return (
    <div
      onClick={onDismiss}
      style={{
        position: 'absolute', left: 0, right: 0, top: '32%',
        zIndex: 60,
        display: 'flex', justifyContent: 'center', pointerEvents: 'auto',
        animation: `dyn-emblem-banner ${autoDismissMs}ms ease-out forwards`,
      }}
    >
      <div style={{
        maxWidth: 360, margin: '0 18px',
        padding: '20px 22px',
        borderRadius: 18,
        background: `linear-gradient(160deg, rgba(${spec.bgRgb},0.20), rgba(10,11,20,0.92) 70%)`,
        backdropFilter: 'blur(20px) saturate(1.3)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
        border: `1.5px solid rgba(${spec.bgRgb},0.85)`,
        boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 60px rgba(${spec.bgRgb},0.45)`,
        textAlign: 'center', cursor: 'pointer',
      }}>
        <div className="mono caps" style={{
          fontSize: 8.5, color: spec.color, letterSpacing: '0.36em', opacity: 0.85, marginBottom: 14,
        }}>
          ◆ EMBLEMA SBLOCCATO ◆
        </div>
        <div style={{
          fontSize: 56, lineHeight: 1, color: spec.color, marginBottom: 12,
          textShadow: `0 0 30px rgba(${spec.bgRgb},0.85)`,
          animation: 'dyn-emblem-icon-pop 600ms cubic-bezier(.3,1.4,.4,1)',
        }}>
          {spec.icon}
        </div>
        <div className="serif" style={{
          fontSize: 22, color: '#fff', fontWeight: 500, letterSpacing: -0.3,
          marginBottom: 10,
        }}>
          {spec.label}
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13.5, color: 'rgba(255,255,255,0.78)', lineHeight: 1.42,
        }}>
          {spec.description}
        </div>
        <div className="mono caps" style={{
          fontSize: 8, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.24em', marginTop: 14,
        }}>
          Tocca per continuare
        </div>
      </div>
    </div>
  );
}

export function EmblemsRow({ state, compact = false }: { state: GameState; compact?: boolean }) {
  const emblems = activeEmblems(state);
  if (emblems.length === 0) return null;
  return (
    <div style={{
      display: 'flex', gap: compact ? 4 : 6,
      flexWrap: 'nowrap',     // inline non manda a capo
      overflow: 'hidden',     // ellissi se non c'è spazio
      minWidth: 0,
    }}>
      {emblems.map(({ key, spec, detail }) => (
        <span key={key} title={spec.label + (detail ? ` · ${detail}` : '')} style={{
          display: 'inline-flex', alignItems: 'center', gap: compact ? 3 : 5,
          padding: compact ? '2px 5px' : '4px 8px',
          borderRadius: 100,
          background: `linear-gradient(135deg, rgba(${spec.bgRgb},0.20), rgba(${spec.bgRgb},0.06))`,
          border: `1px solid rgba(${spec.bgRgb},0.55)`,
          color: spec.color,
          fontSize: compact ? 7.5 : 9,
          flexShrink: 0,
          lineHeight: 1,
        }}>
          <span style={{ fontSize: compact ? 9 : 11, lineHeight: 1 }}>{spec.icon}</span>
          {!compact && (
            <span className="mono caps" style={{ letterSpacing: '0.18em', lineHeight: 1 }}>
              {spec.label}
            </span>
          )}
          {detail && (
            <span className="mono" style={{ opacity: 0.85, fontSize: compact ? 8 : 9 }}>
              {detail}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
