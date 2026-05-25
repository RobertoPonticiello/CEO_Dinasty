import type { DynastyState, HeirState } from '../../game/gameTypes';
import { toRoman } from './VetroChrome';

interface Props {
  dynasty: DynastyState;
  age: number;
  heir: HeirState;
  year: number;
}

export function DynastyHeader({ dynasty, age, heir, year }: Props) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '8px 18px 6px',
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span className="mono caps" style={{ fontSize: 8.5, color: 'rgba(234,230,221,0.38)', letterSpacing: '0.22em' }}>
          GEN&nbsp;{toRoman(dynasty.generation)}
        </span>
        <span className="serif" style={{ fontSize: 14, color: '#EAE6DD', fontWeight: 500, fontStyle: 'italic' }}>
          {dynasty.family}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className="mono" style={{ fontSize: 12, color: 'rgba(201,168,106,0.7)' }}>{year}</span>
        <span style={{ width: 1, height: 12, background: 'rgba(234,230,221,0.18)' }} />
        <span className="mono" style={{ fontSize: 12, color: '#EAE6DD' }}>{Math.floor(age)}a</span>
        <span style={{
          width: 5, height: 5, borderRadius: 5,
          background: heir.exists ? '#8FB48A' : '#D97757',
          boxShadow: `0 0 6px ${heir.exists ? '#8FB48A' : '#D97757'}`,
        }} />
      </div>
    </div>
  );
}
