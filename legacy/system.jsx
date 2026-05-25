// system.jsx — Dynasty CEO design system
// Tokens, primitives, components. All exposed on window for cross-file use.

// ─────────────────────────────────────────────────────────────
// Tokens
// ─────────────────────────────────────────────────────────────
const T = {
  // surfaces
  bg:        '#0A0B0E',
  bgDeep:    '#06070A',
  surface1:  'rgba(234,230,221,0.04)',
  surface2:  'rgba(234,230,221,0.07)',
  hairline:  'rgba(234,230,221,0.10)',
  hairline2: 'rgba(234,230,221,0.18)',
  // text
  ink:       '#EAE6DD',
  inkDim:    'rgba(234,230,221,0.62)',
  inkFaint:  'rgba(234,230,221,0.38)',
  inkGhost:  'rgba(234,230,221,0.22)',
  // accents
  gold:      '#C9A86A',
  goldDim:   'rgba(201,168,106,0.55)',
  steel:     '#7BA0C4',   // salute mentale
  ember:     '#D97757',   // reputazione, warning
  sage:      '#8FB48A',   // skills
  crimson:   '#A03A3A',   // game over / collapse
  // fonts
  fSerif:    '"Cormorant Garamond", "EB Garamond", Georgia, serif',
  fUi:       '"Geist", "Söhne", "Helvetica Neue", system-ui, sans-serif',
  fMono:     '"JetBrains Mono", "Geist Mono", ui-monospace, monospace',
};

// inject base styles + fonts once
(function injectBase(){
  if (document.getElementById('dyn-base')) return;
  // Google Fonts
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap';
  document.head.appendChild(link);

  const s = document.createElement('style');
  s.id = 'dyn-base';
  s.textContent = `
    .dyn { font-family: ${T.fUi}; color: ${T.ink}; background: ${T.bg};
      -webkit-font-smoothing: antialiased; text-rendering: geometricPrecision; }
    .dyn *, .dyn *::before, .dyn *::after { box-sizing: border-box; }
    .dyn .serif { font-family: ${T.fSerif}; font-feature-settings: "liga","dlig","kern"; }
    .dyn .mono  { font-family: ${T.fMono}; font-feature-settings: "tnum","zero"; }
    .dyn .caps  { text-transform: uppercase; letter-spacing: 0.14em; }
    .dyn .hl    { background: ${T.hairline}; }
    .dyn button { font-family: inherit; color: inherit; background: none;
      border: none; padding: 0; cursor: pointer; }
    .dyn ::selection { background: ${T.gold}; color: ${T.bgDeep}; }
    @keyframes dyn-fade-in { from{opacity:0; transform:translateY(4px);} to{opacity:1; transform:none;} }
    @keyframes dyn-pulse-gold { 0%,100%{opacity:1;} 50%{opacity:.5;} }
    .dyn-noise {
      position:absolute; inset:0; pointer-events:none; opacity:0.035; mix-blend-mode:overlay;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
    }
  `;
  document.head.appendChild(s);
})();

// ─────────────────────────────────────────────────────────────
// AppShell — phone-sized container with dark background
// ─────────────────────────────────────────────────────────────
function AppShell({ children, scrollable = false, style = {} }) {
  return (
    <div className="dyn" style={{
      width: '100%', height: '100%', position: 'relative',
      background: `radial-gradient(120% 80% at 50% 0%, #14151A 0%, ${T.bg} 55%, ${T.bgDeep} 100%)`,
      overflow: scrollable ? 'auto' : 'hidden',
      ...style,
    }}>
      <div className="dyn-noise" />
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// DynastyHeader — family name, generation, age, heir indicator
// ─────────────────────────────────────────────────────────────
function DynastyHeader({ family = 'Marchetti', generation = 3, age = 34, heir = true, motto }) {
  return (
    <div style={{
      padding: '14px 18px 12px', borderBottom: `1px solid ${T.hairline}`,
      position: 'relative',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div className="mono caps" style={{ fontSize: 9.5, color: T.inkFaint, marginBottom: 4 }}>
            CASATA · GEN&nbsp;{toRoman(generation)}
          </div>
          <div className="serif" style={{ fontSize: 22, lineHeight: 1, color: T.ink, fontWeight: 500, letterSpacing: -0.2 }}>
            {family}
          </div>
          {motto && (
            <div className="serif" style={{ fontSize: 11.5, fontStyle: 'italic', color: T.goldDim, marginTop: 4 }}>
              « {motto} »
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span className="mono" style={{ fontSize: 22, color: T.ink, fontWeight: 500, lineHeight: 1 }}>{age}</span>
            <span className="mono caps" style={{ fontSize: 9, color: T.inkFaint }}>ANNI</span>
          </div>
          <HeirBadge heir={heir} />
        </div>
      </div>
    </div>
  );
}

function HeirBadge({ heir }) {
  const color = heir ? T.sage : T.ember;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 5,
      padding: '3px 7px',
      border: `1px solid ${heir ? 'rgba(143,180,138,0.32)' : 'rgba(217,119,87,0.32)'}`,
      borderRadius: 2,
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: 5, background: color,
        boxShadow: `0 0 6px ${color}`,
      }} />
      <span className="mono caps" style={{ fontSize: 8.5, color, letterSpacing: '0.12em' }}>
        {heir ? 'EREDE' : 'NESSUN EREDE'}
      </span>
    </div>
  );
}

function toRoman(n) {
  const r = [['M',1000],['CM',900],['D',500],['CD',400],['C',100],['XC',90],['L',50],['XL',40],['X',10],['IX',9],['V',5],['IV',4],['I',1]];
  let out = ''; for (const [s, v] of r) while (n >= v) { out += s; n -= v; } return out;
}

// ─────────────────────────────────────────────────────────────
// StatBar — elegant horizontal indicator
// kind: 'mind' | 'wealth' | 'rep' | 'skill'
// ─────────────────────────────────────────────────────────────
const STAT_META = {
  mind:   { label: 'SALUTE MENTALE', short: 'MENTE',     color: '#7BA0C4', max: 10,  glyph: '◐' },
  wealth: { label: 'PATRIMONIO',     short: 'PATRIMONIO',color: '#C9A86A', max: 100, glyph: '◆' },
  rep:    { label: 'REPUTAZIONE',    short: 'REPUTAZIONE',color: '#D97757', max: 10,  glyph: '☉' },
  skill:  { label: 'SKILLS',         short: 'SKILLS',    color: '#8FB48A', max: 10,  glyph: '✦' },
};

const SOCIAL_CLASS = [
  'PROLETARIATO','OPERAIO','PICCOLO BORGHESE','BORGHESIA','ALTA BORGHESIA',
  'BENESTANTE','ÉLITE','PATRIZIATO','OLIGARCHIA','ARISTOCRAZIA','CASTA DOMINANTE',
];
function socialClass(w) {
  const i = Math.min(SOCIAL_CLASS.length - 1, Math.max(0, Math.floor(w / 10)));
  return SOCIAL_CLASS[i];
}

function StatBar({ kind, value, delta = 0, compact = false }) {
  const m = STAT_META[kind];
  const pct = Math.max(0, Math.min(1, value / m.max));
  const ticks = m.max === 10 ? 10 : 10;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ color: m.color, fontSize: 9, lineHeight: 1 }}>{m.glyph}</span>
          <span className="mono caps" style={{ fontSize: 8.5, color: T.inkDim, letterSpacing: '0.16em' }}>
            {compact ? m.short : m.label}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
          <span className="mono" style={{ fontSize: 11, color: T.ink, fontWeight: 500 }}>{value}</span>
          <span className="mono" style={{ fontSize: 9, color: T.inkFaint }}>/{m.max}</span>
        </div>
      </div>
      {/* segmented bar */}
      <div style={{ display: 'flex', gap: 2, height: 6 }}>
        {Array.from({ length: ticks }).map((_, i) => {
          const filled = (i + 1) / ticks <= pct + 0.0001;
          return (
            <div key={i} style={{
              flex: 1,
              background: filled ? m.color : T.hairline,
              opacity: filled ? (i / ticks > 0.7 ? 0.85 : 1) : 1,
              transition: 'background .3s',
            }} />
          );
        })}
      </div>
      {kind === 'wealth' && (
        <div className="mono caps" style={{ fontSize: 8, color: T.goldDim, marginTop: 1, letterSpacing: '0.16em' }}>
          CLASSE · {socialClass(value)}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// StatusBadge — small pill (tag, risk, time cost)
// ─────────────────────────────────────────────────────────────
function StatusBadge({ children, tone = 'neutral', icon }) {
  const tones = {
    neutral: { bg: 'transparent',                   bd: T.hairline2, fg: T.inkDim },
    gold:    { bg: 'rgba(201,168,106,0.07)',        bd: 'rgba(201,168,106,0.30)', fg: T.gold },
    ember:   { bg: 'rgba(217,119,87,0.08)',         bd: 'rgba(217,119,87,0.30)',  fg: T.ember },
    sage:    { bg: 'rgba(143,180,138,0.07)',        bd: 'rgba(143,180,138,0.30)', fg: T.sage },
    steel:   { bg: 'rgba(123,160,196,0.07)',        bd: 'rgba(123,160,196,0.30)', fg: T.steel },
    danger:  { bg: 'rgba(160,58,58,0.10)',          bd: 'rgba(160,58,58,0.40)',   fg: '#D27272' },
  };
  const t = tones[tone];
  return (
    <span className="mono caps" style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 6px 3px', border: `1px solid ${t.bd}`, background: t.bg,
      color: t.fg, fontSize: 8.5, letterSpacing: '0.14em', borderRadius: 2,
      lineHeight: 1,
    }}>
      {icon && <span style={{ fontSize: 9 }}>{icon}</span>}
      {children}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// EventCard — central narrative card
// ─────────────────────────────────────────────────────────────
function EventCard({ title, body, tags = [], risk = 1, timeCost = '1 ANNO', deckCount, deckIndex }) {
  return (
    <div style={{
      position: 'relative',
      background: `linear-gradient(180deg, rgba(234,230,221,0.05), rgba(234,230,221,0.015))`,
      border: `1px solid ${T.hairline2}`,
      borderRadius: 6,
      padding: '16px 16px 18px',
      boxShadow: '0 16px 40px rgba(0,0,0,0.45), 0 2px 0 rgba(234,230,221,0.04) inset',
      backdropFilter: 'blur(6px)',
      animation: 'dyn-fade-in .4s ease',
    }}>
      {/* corner ticks */}
      <CornerTicks />
      {/* meta row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.18em' }}>
          EVENTO · {String(deckIndex || 1).padStart(3,'0')}{deckCount ? `/${String(deckCount).padStart(3,'0')}` : ''}
        </div>
        <RiskMeter level={risk} />
      </div>
      {/* title */}
      <div className="serif" style={{
        fontSize: 26, lineHeight: 1.05, color: T.ink, fontWeight: 500,
        letterSpacing: -0.3, marginBottom: 10, textWrap: 'pretty',
      }}>
        {title}
      </div>
      {/* body */}
      <div style={{
        fontSize: 13.5, lineHeight: 1.5, color: T.inkDim,
        marginBottom: 14, textWrap: 'pretty',
      }}>
        {body}
      </div>
      {/* tags */}
      {tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
          {tags.map((t, i) => (
            <StatusBadge key={i} tone={t.tone || 'neutral'}>{t.label}</StatusBadge>
          ))}
        </div>
      )}
      {/* footer: time cost */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        paddingTop: 12, borderTop: `1px dashed ${T.hairline}`,
      }}>
        <div className="mono caps" style={{ fontSize: 9, color: T.inkFaint, letterSpacing: '0.16em' }}>
          COSTO TEMPORALE
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="mono" style={{ fontSize: 11, color: T.gold }}>⏳</span>
          <span className="mono caps" style={{ fontSize: 10, color: T.ink, letterSpacing: '0.14em' }}>{timeCost}</span>
        </div>
      </div>
    </div>
  );
}

function CornerTicks() {
  const c = T.hairline2;
  const corner = (style) => (
    <div style={{ position: 'absolute', width: 10, height: 10, ...style }}>
      <div style={{ position: 'absolute', background: c, ...(style.top !== undefined ? { top: 0, left: 0, width: 10, height: 1 } : { bottom: 0, left: 0, width: 10, height: 1 }) }} />
      <div style={{ position: 'absolute', background: c, ...(style.left !== undefined ? { left: 0, top: 0, width: 1, height: 10 } : { right: 0, top: 0, width: 1, height: 10 }) }} />
    </div>
  );
  return (
    <>
      <span style={{ position: 'absolute', top: -1, left: -1, width: 8, height: 8, borderTop: `1px solid ${T.gold}`, borderLeft: `1px solid ${T.gold}` }} />
      <span style={{ position: 'absolute', top: -1, right: -1, width: 8, height: 8, borderTop: `1px solid ${T.gold}`, borderRight: `1px solid ${T.gold}` }} />
      <span style={{ position: 'absolute', bottom: -1, left: -1, width: 8, height: 8, borderBottom: `1px solid ${T.gold}`, borderLeft: `1px solid ${T.gold}` }} />
      <span style={{ position: 'absolute', bottom: -1, right: -1, width: 8, height: 8, borderBottom: `1px solid ${T.gold}`, borderRight: `1px solid ${T.gold}` }} />
    </>
  );
}

function RiskMeter({ level = 1 }) {
  // level 0..3
  const max = 3;
  const color = level >= 3 ? '#D27272' : level >= 2 ? T.ember : level >= 1 ? T.gold : T.sage;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <span className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.18em' }}>RISCHIO</span>
      <div style={{ display: 'flex', gap: 2 }}>
        {Array.from({ length: max }).map((_, i) => (
          <span key={i} style={{
            width: 6, height: 6, transform: 'rotate(45deg)',
            background: i < level ? color : 'transparent',
            border: `1px solid ${i < level ? color : T.hairline2}`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ChoiceButton — left/right Reigns-style choice
// effects: [{stat:'mind'|'wealth'|'rep'|'skill'|'time'|'risk'|'heir', dir:'up'|'upup'|'down'|'downdown'|'unknown'|'flat'|'plus'}]
// ─────────────────────────────────────────────────────────────
function ChoiceButton({ side = 'left', label, effects = [], onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        textAlign: 'left',
        background: T.surface1,
        border: `1px solid ${T.hairline2}`,
        borderRadius: 4,
        padding: '12px 12px 11px',
        minHeight: 86,
        position: 'relative',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* directional arrow */}
      <div style={{
        position: 'absolute', top: 9, [side === 'left' ? 'left' : 'right']: 9,
        color: T.inkGhost, fontSize: 10,
      }} className="mono">
        {side === 'left' ? '◂' : '▸'}
      </div>
      {/* corner accent on chosen side */}
      <span style={{
        position: 'absolute',
        [side === 'left' ? 'left' : 'right']: -1,
        top: -1,
        width: 14, height: 14,
        borderTop: `1px solid ${T.gold}`,
        [side === 'left' ? 'borderLeft' : 'borderRight']: `1px solid ${T.gold}`,
      }} />
      <div className="serif" style={{
        fontSize: 16, lineHeight: 1.15, color: T.ink, fontWeight: 500,
        paddingLeft: side === 'left' ? 14 : 0,
        paddingRight: side === 'right' ? 14 : 0,
        textAlign: side === 'left' ? 'left' : 'right',
        marginTop: 2,
      }}>
        {label}
      </div>
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: '4px 8px',
        justifyContent: side === 'left' ? 'flex-start' : 'flex-end',
        marginTop: 8,
      }}>
        {effects.map((e, i) => <EffectChip key={i} effect={e} />)}
      </div>
    </button>
  );
}

function EffectChip({ effect }) {
  const { stat, dir } = effect;
  const meta = STAT_META[stat];
  const isMeta = !!meta;
  const arrows = {
    upup: '↑↑', up: '↑', down: '↓', downdown: '↓↓',
    unknown: '?', flat: '−', plus: '+', warn: '⚠', warnwarn: '⚠⚠',
    hour: '⏳', hourhour: '⏳⏳',
  };
  let color = T.inkDim, label = '';
  if (stat === 'time')  { color = T.gold;  label = arrows[dir] || '⏳'; }
  else if (stat === 'risk')  { color = T.ember; label = arrows[dir] || '⚠'; }
  else if (stat === 'heir')  { color = T.sage;  label = `EREDE ${arrows[dir] || '+'}`; }
  else if (isMeta) {
    color = meta.color;
    const shortMap = { mind:'MENTE', wealth:'PATR.', rep:'REP.', skill:'SKILL' };
    label = `${shortMap[stat]} ${arrows[dir] || ''}`;
  } else {
    label = String(dir);
  }
  return (
    <span className="mono caps" style={{
      color, fontSize: 9.5, letterSpacing: '0.10em', lineHeight: 1.1,
    }}>
      {label}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// EventLog — recent events
// ─────────────────────────────────────────────────────────────
const LOG_KINDS = {
  laurea:    { tone: 'sage',  glyph: '✦', label: 'EDU' },
  startup:   { tone: 'gold',  glyph: '◆', label: 'BIZ' },
  bust:      { tone: 'danger',glyph: '✕', label: 'FAIL' },
  birth:     { tone: 'sage',  glyph: '◉', label: 'NATI' },
  scandalo:  { tone: 'ember', glyph: '!', label: 'SCAN' },
  exit:      { tone: 'gold',  glyph: '➝', label: 'EXIT' },
  classe:    { tone: 'gold',  glyph: '↑', label: 'CLASS' },
  morte:     { tone: 'danger',glyph: '†', label: 'DEAD' },
};

function EventLog({ entries = [], compact = false }) {
  return (
    <div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 6,
      }}>
        <div className="mono caps" style={{ fontSize: 9, color: T.inkFaint, letterSpacing: '0.18em' }}>
          REGISTRO RECENTE
        </div>
        <div className="mono" style={{ fontSize: 9, color: T.inkGhost }}>
          {entries.length} eventi
        </div>
      </div>
      <div style={{
        borderTop: `1px solid ${T.hairline}`,
        display: 'flex', flexDirection: 'column',
      }}>
        {entries.map((e, i) => <LogRow key={i} entry={e} compact={compact} />)}
      </div>
    </div>
  );
}

function LogRow({ entry, compact }) {
  const k = LOG_KINDS[entry.kind] || { tone: 'neutral', glyph: '·', label: '—' };
  const tones = {
    sage:'#8FB48A', gold:'#C9A86A', ember:'#D97757', danger:'#D27272', neutral: T.inkDim,
  };
  const color = tones[k.tone];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: compact ? '6px 0' : '8px 0',
      borderBottom: `1px solid ${T.hairline}`,
    }}>
      <span className="mono" style={{
        fontSize: 12, color, width: 14, textAlign: 'center', flexShrink: 0,
      }}>{k.glyph}</span>
      <span className="mono" style={{
        fontSize: 9.5, color: T.inkFaint, width: 36, flexShrink: 0,
      }}>{entry.age}a</span>
      <span style={{
        fontSize: 12, color: T.ink, lineHeight: 1.25, flex: 1, minWidth: 0,
      }}>{entry.text}</span>
      <span className="mono caps" style={{
        fontSize: 8, color, letterSpacing: '0.14em', flexShrink: 0,
      }}>{k.label}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Reusable header for non-game screens
// ─────────────────────────────────────────────────────────────
function ScreenChrome({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <div style={{ textAlign: align, padding: '0 20px' }}>
      {eyebrow && (
        <div className="mono caps" style={{ fontSize: 9.5, color: T.goldDim, letterSpacing: '0.28em', marginBottom: 10 }}>
          {eyebrow}
        </div>
      )}
      <div className="serif" style={{
        fontSize: 38, lineHeight: 0.95, color: T.ink, fontWeight: 500, letterSpacing: -0.6,
      }}>{title}</div>
      {subtitle && (
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: T.inkDim,
          marginTop: 10, lineHeight: 1.35, textWrap: 'balance',
        }}>{subtitle}</div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Expose all
// ─────────────────────────────────────────────────────────────
Object.assign(window, {
  DYN_T: T,
  AppShell, DynastyHeader, HeirBadge,
  StatBar, StatusBadge, EventCard, RiskMeter,
  ChoiceButton, EffectChip,
  EventLog, ScreenChrome,
  socialClass, toRoman,
  STAT_META, LOG_KINDS,
});
