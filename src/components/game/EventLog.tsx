import type { EventLogEntry } from '../../game/gameTypes';

const KIND_COLOR: Record<NonNullable<EventLogEntry['kind']>, string> = {
  choice: 'rgba(234,230,221,0.7)',
  birth: '#8FB48A',
  class: '#C9A86A',
  death: '#D27272',
  victory: '#C9A86A',
  succession: '#7BA0C4',
};

interface Props {
  entries: EventLogEntry[];
  max?: number;
}

export function EventLog({ entries, max = 6 }: Props) {
  const recent = [...entries].slice(-max).reverse();
  return (
    <div>
      <div className="mono caps" style={{ fontSize: 9, color: 'rgba(234,230,221,0.38)', letterSpacing: '0.18em', marginBottom: 6 }}>
        REGISTRO RECENTE
      </div>
      <div style={{ borderTop: '1px solid rgba(234,230,221,0.10)' }}>
        {recent.length === 0 && (
          <div className="serif" style={{ fontSize: 12, color: 'rgba(234,230,221,0.38)', padding: '10px 0', fontStyle: 'italic' }}>
            La cronaca della casata è ancora vergine.
          </div>
        )}
        {recent.map((e) => {
          const color = KIND_COLOR[e.kind ?? 'choice'] ?? 'rgba(234,230,221,0.7)';
          return (
            <div key={e.id} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '7px 0',
              borderBottom: '1px solid rgba(234,230,221,0.06)',
            }}>
              <span className="mono" style={{ fontSize: 10, color: 'rgba(234,230,221,0.4)', width: 36, flexShrink: 0 }}>
                {e.age}a
              </span>
              <span style={{ width: 5, height: 5, borderRadius: 5, background: color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: '#EAE6DD', flex: 1, minWidth: 0 }}>
                {e.cardTitle}
                {e.choiceLabel && e.choiceLabel !== '—' && (
                  <span style={{ color: 'rgba(234,230,221,0.5)' }}> · {e.choiceLabel}</span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
