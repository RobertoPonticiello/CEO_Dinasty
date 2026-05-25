// CardScene — atmosfere astratte all'interno della carta Vetro.
import type { Card } from '../../game/gameTypes';

const PALETTES: Record<NonNullable<Card['palette']>, [string, string, string]> = {
  forest:   ['#8FB48A', '#3D6E54', '#C9A86A'],
  burgundy: ['#D27272', '#A03A3A', '#E6C886'],
  rust:     ['#D97757', '#7A3A20', '#F1B870'],
  ink:      ['#7BA0C4', '#3A5A8E', '#C9A86A'],
  amber:    ['#E6C886', '#A88A5A', '#D97757'],
  ash:      ['#9A8260', '#5A4D38', '#7BA0C4'],
};

type Scene = 'startup' | 'family' | 'press' | 'abstract';

function pickScene(card: Card): Scene {
  const tags = new Set(card.tags ?? []);
  if (tags.has('startup') || tags.has('founder') || tags.has('career') || tags.has('corporate')) return 'startup';
  if (tags.has('family') || tags.has('mental_health') || tags.has('identity')) return 'family';
  if (tags.has('scandal') || tags.has('crisis') || tags.has('failure') || tags.has('risk')) return 'press';
  return 'abstract';
}

interface Props {
  card: Card;
}

export function CardScene({ card }: Props) {
  const palette = card.palette ?? 'forest';
  const scene = pickScene(card);
  const [c1, c2, c3] = PALETTES[palette];
  const uid = `${palette}-${scene}-${card.id}`;

  if (scene === 'startup') {
    return (
      <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id={`cs1a-${uid}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={c1} stopOpacity="0.85" />
            <stop offset="100%" stopColor={c2} stopOpacity="0.4" />
          </radialGradient>
          <radialGradient id={`cs1b-${uid}`} cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
            <stop offset="100%" stopColor={c1} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="150" r="22" fill={`url(#cs1a-${uid})`} opacity="0.55" />
        <circle cx="105" cy="115" r="28" fill={`url(#cs1a-${uid})`} opacity="0.7" />
        <circle cx="158" cy="78" r="34" fill={`url(#cs1a-${uid})`} />
        <circle cx="158" cy="78" r="34" fill={`url(#cs1b-${uid})`} />
        <circle cx="200" cy="40" r="16" fill={c3} opacity="0.7" />
        <path d="M40 180 Q120 100 210 30" stroke={c3} strokeWidth="1" fill="none" strokeOpacity="0.35" strokeDasharray="1 4" />
      </svg>
    );
  }

  if (scene === 'family') {
    return (
      <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id={`cs2a-${uid}`} cx="35%" cy="40%" r="60%">
            <stop offset="0%" stopColor={c1} stopOpacity="0.85" />
            <stop offset="100%" stopColor={c2} stopOpacity="0.3" />
          </radialGradient>
          <radialGradient id={`cs2b-${uid}`} cx="65%" cy="60%" r="60%">
            <stop offset="0%" stopColor={c3} stopOpacity="0.8" />
            <stop offset="100%" stopColor={c2} stopOpacity="0.3" />
          </radialGradient>
        </defs>
        <circle cx="90" cy="100" r="60" fill={`url(#cs2a-${uid})`} />
        <circle cx="150" cy="100" r="60" fill={`url(#cs2b-${uid})`} style={{ mixBlendMode: 'screen' }} />
        <circle cx="120" cy="100" r="16" fill="#fff" opacity="0.45" />
        <circle cx="120" cy="100" r="6" fill="#fff" opacity="0.85" />
      </svg>
    );
  }

  if (scene === 'press') {
    return (
      <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id={`cs3a-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c1} stopOpacity="0.85" />
            <stop offset="100%" stopColor={c2} stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id={`cs3glow-${uid}`} cx="55%" cy="50%" r="40%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="100%" stopColor={c1} stopOpacity="0" />
          </radialGradient>
        </defs>
        <polygon points="20,160 80,40 140,90 100,170" fill={`url(#cs3a-${uid})`} opacity="0.7" />
        <polygon points="120,40 200,60 220,150 140,180" fill={`url(#cs3a-${uid})`} opacity="0.85" />
        <rect width="240" height="200" fill={`url(#cs3glow-${uid})`} />
        <line x1="120" y1="40" x2="100" y2="170" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.5" />
        <line x1="200" y1="60" x2="140" y2="180" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id={`csd-${uid}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={c1} stopOpacity="0.85" />
          <stop offset="100%" stopColor={c2} stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="100" r="80" fill={`url(#csd-${uid})`} />
      <circle cx="120" cy="100" r="40" fill={c3} opacity="0.2" />
    </svg>
  );
}
