import type { Card } from '../../game/gameTypes';

const PORTRAIT_PALETTES: Record<string, { bg: string; figure: string; accent: string }> = {
  burgundy: { bg: '#3A1F23', figure: '#0D0709', accent: '#C9A86A' },
  forest:   { bg: '#1F3331', figure: '#0A1413', accent: '#C9A86A' },
  ink:      { bg: '#161B22', figure: '#06080B', accent: '#C9A86A' },
  amber:    { bg: '#3A2A14', figure: '#0E0805', accent: '#E6C886' },
  ash:      { bg: '#262525', figure: '#0A0909', accent: '#9A8260' },
  rust:     { bg: '#3B201A', figure: '#0E0604', accent: '#D89070' },
};

function shade(hex: string, pct: number): string {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const a = pct / 100;
  r = Math.max(0, Math.min(255, Math.round(r + (a < 0 ? r : 255 - r) * a)));
  g = Math.max(0, Math.min(255, Math.round(g + (a < 0 ? g : 255 - g) * a)));
  b = Math.max(0, Math.min(255, Math.round(b + (a < 0 ? b : 255 - b) * a)));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

interface PortraitProps {
  palette?: Card['palette'];
  initials?: string;
  role?: string;
}

export function Portrait({ palette = 'forest', initials = 'DC', role }: PortraitProps) {
  const p = PORTRAIT_PALETTES[palette ?? 'forest'] ?? PORTRAIT_PALETTES.forest;
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative',
      background: `radial-gradient(120% 80% at 50% 30%, ${shade(p.bg, 18)} 0%, ${p.bg} 60%, ${shade(p.bg, -16)} 100%)`,
      overflow: 'hidden',
    }}>
      <svg viewBox="0 0 240 320" preserveAspectRatio="xMidYMid meet" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <rect x="14" y="14" width="212" height="292" fill="none" stroke={p.accent} strokeOpacity="0.30" strokeWidth="0.6" />
        <path d="M40 200 V90 Q120 30 200 90 V200 Z" fill="none" stroke={p.accent} strokeOpacity="0.16" strokeWidth="0.8" />
        <circle cx="120" cy="120" r="34" fill={p.figure} />
        <path d="M52 320 Q52 215 120 215 Q188 215 188 320 Z" fill={p.figure} />
        <circle cx="120" cy="120" r="48" fill="none" stroke={p.accent} strokeOpacity="0.22" strokeWidth="0.6" strokeDasharray="2 4" />
      </svg>
      <div style={{ position: 'absolute', bottom: 22, left: 0, right: 0, textAlign: 'center' }}>
        <div className="serif" style={{ fontStyle: 'italic', fontSize: 20, color: p.accent, opacity: 0.6, letterSpacing: 4 }}>
          {initials}
        </div>
        {role && (
          <div className="mono caps" style={{ fontSize: 8, color: p.accent, opacity: 0.55, letterSpacing: '0.32em', marginTop: 6 }}>
            {role}
          </div>
        )}
      </div>
    </div>
  );
}
