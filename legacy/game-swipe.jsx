// game-swipe.jsx — Reigns/Lapse-style swipeable card game screen
// Drop-in replacement for the static GameScreen.
/* global AppShell DYN_T STAT_META socialClass toRoman */

const T_ = DYN_T;

// ─────────────────────────────────────────────────────────────
// Stat icons — minimal, dynasty-flavored geometric glyphs
// ─────────────────────────────────────────────────────────────
const STAT_ICONS = {
  mind: (c) => (
    // head silhouette
    <svg viewBox="0 0 24 24" width="22" height="22" fill={c}>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 21 C4.5 15.8 8 13.5 12 13.5 C16 13.5 19.5 15.8 19.5 21 Z" />
    </svg>
  ),
  wealth: (c) => (
    // coin: outer disc + inner notched ring
    <svg viewBox="0 0 24 24" width="22" height="22">
      <circle cx="12" cy="12" r="9" fill={c} />
      <circle cx="12" cy="12" r="5.6" fill="none" stroke={DYN_T.bg} strokeWidth="1.4" />
      <line x1="12" y1="6.2" x2="12" y2="17.8" stroke={DYN_T.bg} strokeWidth="1.4" />
    </svg>
  ),
  rep: (c) => (
    // laurel-like 5-point star, slim
    <svg viewBox="0 0 24 24" width="22" height="22" fill={c}>
      <path d="M12 2.2 L14.3 9 L21.5 9 L15.7 13.4 L17.9 20.4 L12 16.1 L6.1 20.4 L8.3 13.4 L2.5 9 L9.7 9 Z" />
    </svg>
  ),
  skill: (c) => (
    // compass / open dividers
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={c} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="12" cy="4.5" r="1.8" fill={c} stroke="none" />
      <path d="M12 6 L4.5 21 M12 6 L19.5 21" />
      <path d="M7.2 15 L16.8 15" strokeDasharray="1.4 2" />
    </svg>
  ),
};

// ─────────────────────────────────────────────────────────────
// StatTotem — icon + segmented pips above + small numeric below
// ─────────────────────────────────────────────────────────────
function StatTotem({ kind, value, delta }) {
  const m = STAT_META[kind];
  const pips = m.max === 100 ? 10 : 10;
  const pct = Math.max(0, Math.min(1, value / m.max));
  const filled = Math.round(pct * pips);
  const dimmed = value <= (m.max === 100 ? 15 : 2);
  const color = dimmed ? '#A0524A' : m.color;
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 7, padding: '0 4px', position: 'relative',
    }}>
      {/* pip row */}
      <div style={{ display: 'flex', gap: 2, height: 4, alignItems: 'center' }}>
        {Array.from({ length: pips }).map((_, i) => (
          <span key={i} style={{
            width: 4, height: 2,
            background: i < filled ? color : 'rgba(234,230,221,0.12)',
            transition: 'background .3s, transform .3s',
            transform: i < filled && i >= filled - 1 && delta ? 'scaleY(1.5)' : 'none',
            transformOrigin: 'center',
          }} />
        ))}
      </div>
      {/* icon disc */}
      <div style={{
        width: 38, height: 38, borderRadius: 19,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(234,230,221,0.04)',
        border: `1px solid ${dimmed ? 'rgba(160,82,74,0.6)' : 'rgba(234,230,221,0.15)'}`,
        boxShadow: dimmed ? `0 0 14px rgba(160,82,74,0.35)` : 'none',
        position: 'relative',
      }}>
        {STAT_ICONS[kind](color)}
        {dimmed && (
          <span style={{
            position: 'absolute', top: -3, right: -3,
            width: 7, height: 7, borderRadius: 7, background: '#A0524A',
            animation: 'dyn-pulse-gold 1.4s infinite ease-in-out',
          }} />
        )}
      </div>
      {/* label */}
      <div className="mono caps" style={{
        fontSize: 8, color: T_.inkFaint, letterSpacing: '0.14em',
      }}>{m.short}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Portrait — silhouette placeholder. Each scenario picks a palette.
// ─────────────────────────────────────────────────────────────
const PORTRAIT_PALETTES = {
  burgundy: { bg: '#3A1F23', figure: '#0D0709', accent: '#C9A86A' },
  forest:   { bg: '#1F3331', figure: '#0A1413', accent: '#C9A86A' },
  ink:      { bg: '#161B22', figure: '#06080B', accent: '#C9A86A' },
  amber:    { bg: '#3A2A14', figure: '#0E0805', accent: '#E6C886' },
  ash:      { bg: '#262525', figure: '#0A0909', accent: '#9A8260' },
  rust:     { bg: '#3B201A', figure: '#0E0604', accent: '#D89070' },
};

function Portrait({ palette = 'forest', initials = 'MR', role }) {
  const p = PORTRAIT_PALETTES[palette];
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative',
      background: `radial-gradient(120% 80% at 50% 30%, ${shade(p.bg, 18)} 0%, ${p.bg} 60%, ${shade(p.bg, -16)} 100%)`,
      overflow: 'hidden',
    }}>
      {/* grain */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.4 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        opacity: 0.08, mixBlendMode: 'overlay',
      }} />
      {/* decorative arch */}
      <svg viewBox="0 0 240 320" preserveAspectRatio="xMidYMid meet"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {/* inner frame line */}
        <rect x="14" y="14" width="212" height="292" fill="none" stroke={p.accent} strokeOpacity="0.30" strokeWidth="0.6" />
        {/* arch */}
        <path d="M40 200 V90 Q120 30 200 90 V200 Z" fill="none" stroke={p.accent} strokeOpacity="0.16" strokeWidth="0.8" />
        {/* silhouette: head + shoulders */}
        <circle cx="120" cy="120" r="34" fill={p.figure} />
        <path d="M52 320 Q52 215 120 215 Q188 215 188 320 Z" fill={p.figure} />
        {/* halo notch */}
        <circle cx="120" cy="120" r="48" fill="none" stroke={p.accent} strokeOpacity="0.22" strokeWidth="0.6" strokeDasharray="2 4" />
      </svg>
      {/* monogram */}
      <div style={{
        position: 'absolute', bottom: 22, left: 0, right: 0, textAlign: 'center',
      }}>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 20, color: p.accent, opacity: 0.6,
          letterSpacing: 4,
        }}>{initials}</div>
        {role && (
          <div className="mono caps" style={{
            fontSize: 8, color: p.accent, opacity: 0.55, letterSpacing: '0.32em', marginTop: 6,
          }}>{role}</div>
        )}
      </div>
    </div>
  );
}

// shade a hex color +/- percent (very rough)
function shade(hex, pct) {
  const h = hex.replace('#','');
  const n = parseInt(h, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const a = pct / 100;
  r = Math.max(0, Math.min(255, Math.round(r + (a < 0 ? r : (255 - r)) * a)));
  g = Math.max(0, Math.min(255, Math.round(g + (a < 0 ? g : (255 - g)) * a)));
  b = Math.max(0, Math.min(255, Math.round(b + (a < 0 ? b : (255 - b)) * a)));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// ─────────────────────────────────────────────────────────────
// SwipeCard — interactive draggable card
// Pointer events translate + rotate the card; choice overlays fade in
// proportional to drag distance. On release past threshold, card animates
// off-screen and onCommit fires with 'left'|'right'. Otherwise springs back.
// ─────────────────────────────────────────────────────────────
function SwipeCard({
  scenario,
  onCommit,
  enabled = true,
  size = { w: 290, h: 380 },
  Card = CardShell,
}) {
  const [dx, setDx] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [exiting, setExiting] = React.useState(null); // 'left'|'right'|null
  const startX = React.useRef(0);
  const startY = React.useRef(0);
  const threshold = 90;

  const onDown = (e) => {
    if (!enabled || exiting) return;
    setDragging(true);
    startX.current = e.clientX;
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!dragging) return;
    setDx(e.clientX - startX.current);
  };
  const onUp = (e) => {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(dx) > threshold) {
      const dir = dx > 0 ? 'right' : 'left';
      setExiting(dir);
      setTimeout(() => { onCommit && onCommit(dir); }, 280);
    } else {
      setDx(0);
    }
  };

  // exit/idle transform
  const rotate = (dx / 18);
  const tx = exiting === 'right' ? 600 : exiting === 'left' ? -600 : dx;
  const rot = exiting ? rotate * 3 : rotate;
  const transition = dragging ? 'none' : 'transform .28s cubic-bezier(.4,1.2,.4,1), opacity .28s';

  const leftOverlay  = Math.min(1, Math.max(0, -dx / threshold));
  const rightOverlay = Math.min(1, Math.max(0,  dx / threshold));

  return (
    <div style={{ position: 'relative', width: size.w, height: size.h, perspective: 1000 }}>
      {/* next-card hint (back of deck) */}
      <div style={{
        position: 'absolute', inset: 0, transform: 'translateY(6px) scale(0.96)',
        opacity: 0.6,
      }}>
        <Card scenario={scenario.next} muted />
      </div>

      {/* active card */}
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
        }}>
        <Card scenario={scenario} leftOverlay={leftOverlay} rightOverlay={rightOverlay} />
      </div>
    </div>
  );
}

function CardShell({ scenario, leftOverlay = 0, rightOverlay = 0, muted = false }) {
  if (!scenario) return null;
  const { palette, initials, role, choiceA, choiceB } = scenario;
  return (
    <div style={{
      width: '100%', height: '100%',
      borderRadius: 8, overflow: 'hidden', position: 'relative',
      border: '1px solid rgba(201,168,106,0.45)',
      boxShadow: muted
        ? '0 6px 20px rgba(0,0,0,0.4)'
        : '0 24px 50px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.4)',
      background: '#0A0B0E',
      userSelect: 'none',
    }}>
      <Portrait palette={palette} initials={initials} role={role} />
      {/* corner ticks */}
      {[[0,0,'lt'],[0,1,'rt'],[1,0,'lb'],[1,1,'rb']].map(([y,x,k]) => (
        <span key={k} style={{
          position: 'absolute',
          top:    y===0 ? 6 : 'auto', bottom: y===1 ? 6 : 'auto',
          left:   x===0 ? 6 : 'auto', right:  x===1 ? 6 : 'auto',
          width: 10, height: 10,
          borderTop:    y===0 ? '1px solid rgba(201,168,106,0.8)' : 'none',
          borderBottom: y===1 ? '1px solid rgba(201,168,106,0.8)' : 'none',
          borderLeft:   x===0 ? '1px solid rgba(201,168,106,0.8)' : 'none',
          borderRight:  x===1 ? '1px solid rgba(201,168,106,0.8)' : 'none',
        }} />
      ))}
      {/* choice overlays */}
      {choiceA && (
        <ChoiceOverlay side="left" choice={choiceA} opacity={leftOverlay} />
      )}
      {choiceB && (
        <ChoiceOverlay side="right" choice={choiceB} opacity={rightOverlay} />
      )}
    </div>
  );
}

function ChoiceOverlay({ side, choice, opacity }) {
  // a tilted stamp-like label appearing on the corresponding side
  return (
    <div style={{
      position: 'absolute', inset: 0,
      pointerEvents: 'none',
      opacity,
      transition: 'opacity .12s',
      background: side === 'left'
        ? `linear-gradient(90deg, rgba(160,58,58,${0.42 * opacity}) 0%, transparent 60%)`
        : `linear-gradient(270deg, rgba(143,180,138,${0.42 * opacity}) 0%, transparent 60%)`,
    }}>
      <div style={{
        position: 'absolute',
        top: 24, [side === 'left' ? 'left' : 'right']: 20,
        transform: side === 'left' ? 'rotate(-10deg)' : 'rotate(10deg)',
        padding: '8px 14px',
        border: `2px solid ${side === 'left' ? '#D27272' : '#8FB48A'}`,
        color: side === 'left' ? '#D27272' : '#8FB48A',
        background: 'rgba(10,11,14,0.7)',
        textAlign: 'center', maxWidth: 180,
        boxShadow: `0 4px 14px rgba(0,0,0,0.4)`,
      }}>
        <div className="mono caps" style={{
          fontSize: 8, letterSpacing: '0.32em', opacity: 0.7, marginBottom: 4,
        }}>
          {side === 'left' ? '◂ RIFIUTI' : 'ACCETTI ▸'}
        </div>
        <div className="serif" style={{
          fontSize: 18, fontWeight: 500, lineHeight: 1.05, letterSpacing: -0.2,
        }}>
          {choice.label}
        </div>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// GameSwipeScreen — the full reskin
// ─────────────────────────────────────────────────────────────
const DEFAULT_DECK = [
  {
    id: 'startup-1',
    title: "L'Occasione",
    palette: 'forest', initials: 'MR', role: 'Cofounder',
    scene: 'startup',
    speaker: 'Marco — il cofounder',
    narrative: 'Ho trovato un buco di mercato. Possiamo fondarla la prossima settimana, o restare al sicuro nei nostri impieghi.',
    choiceA: {
      label: 'Restiamo al sicuro',
      timeCost: '6 MESI',
      effects: [
        { stat:'mind', dir:'up' }, { stat:'wealth', dir:'flat' }, { stat:'skill', dir:'up' },
      ],
    },
    choiceB: {
      label: 'La fondiamo',
      timeCost: '2 ANNI',
      effects: [
        { stat:'wealth', dir:'unknown' }, { stat:'mind', dir:'downdown' },
        { stat:'rep', dir:'up' },
      ],
    },
  },
  {
    id: 'heir-1',
    title: "L'Erede",
    palette: 'burgundy', initials: 'GL', role: 'La tua compagna',
    scene: 'family',
    speaker: 'Giulia — la tua compagna',
    narrative: 'La nostra carriera accelera, ma la finestra per un erede non resterà aperta a lungo. Dobbiamo decidere ora.',
    choiceA: {
      label: 'Rimando ancora',
      timeCost: '2 ANNI',
      effects: [
        { stat:'wealth', dir:'up' }, { stat:'skill', dir:'up' }, { stat:'mind', dir:'down' },
      ],
    },
    choiceB: {
      label: 'Costruiamo una famiglia',
      timeCost: '3 ANNI',
      effects: [
        { stat:'heir', dir:'plus' }, { stat:'wealth', dir:'down' }, { stat:'mind', dir:'down' },
      ],
    },
  },
  {
    id: 'scandal-1',
    title: 'Lo Scandalo',
    palette: 'rust', initials: 'GN', role: 'Giornalista',
    scene: 'press',
    speaker: 'Elia Tronca — La Stampa',
    narrative: 'Un ex dipendente ha raccontato tutto. Il pezzo esce domani in prima pagina. Posso passarle le bozze, prima…',
    choiceA: {
      label: 'Mi scuso pubblicamente',
      timeCost: '6 MESI',
      effects: [
        { stat:'rep', dir:'down' }, { stat:'wealth', dir:'down' }, { stat:'mind', dir:'up' },
      ],
    },
    choiceB: {
      label: 'Attacco legalmente',
      timeCost: '1 ANNO',
      effects: [
        { stat:'rep', dir:'unknown' }, { stat:'wealth', dir:'downdown' },
      ],
    },
  },
];

function GameSwipeScreen({
  family = 'Marchetti',
  motto = 'Tempus pecunia est',
  generation = 3,
  age = 34,
  year = 2026,
  heir = true,
  stats: initStats = { mind: 6, wealth: 38, rep: 7, skill: 5 },
  deck = DEFAULT_DECK,
  fixedDx = null,     // for static state snapshots
  exiting = null,     // 'left' | 'right' | null — static demo
  interactive = true,
}) {
  const [idx, setIdx] = React.useState(0);
  const [stats, setStats] = React.useState(initStats);
  const [lastDelta, setLastDelta] = React.useState(null);
  const scenario = deck[idx % deck.length];
  const next = deck[(idx + 1) % deck.length];

  const onCommit = (dir) => {
    setIdx((i) => i + 1);
    // very rough stat update from effects
    const choice = dir === 'left' ? scenario.choiceA : scenario.choiceB;
    const map = { up:1, upup:2, down:-1, downdown:-2, flat:0, unknown:0, plus:0 };
    const delta = {};
    setStats((s) => {
      const n = { ...s };
      for (const e of choice.effects || []) {
        if (!(e.stat in n)) continue;
        const d = map[e.dir] ?? 0;
        const scale = e.stat === 'wealth' ? 8 : 1;
        n[e.stat] = Math.max(0, Math.min(e.stat === 'wealth' ? 100 : 10, n[e.stat] + d * scale));
        delta[e.stat] = d * scale;
      }
      return n;
    });
    setLastDelta(delta);
    setTimeout(() => setLastDelta(null), 1200);
  };

  return (
    <AppShell>
      <div style={{ height: 54 }} />

      {/* tiny header bar with family + age + year */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '8px 18px 6px',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span className="mono caps" style={{ fontSize: 8.5, color: T_.inkFaint, letterSpacing: '0.22em' }}>
            GEN&nbsp;{toRoman(generation)}
          </span>
          <span className="serif" style={{ fontSize: 14, color: T_.ink, fontWeight: 500, fontStyle: 'italic' }}>
            {family}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{
            width: 5, height: 5, borderRadius: 5,
            background: heir ? T_.sage : T_.ember,
            boxShadow: `0 0 6px ${heir ? T_.sage : T_.ember}`,
          }} />
          <span className="mono caps" style={{ fontSize: 8.5, color: heir ? T_.sage : T_.ember, letterSpacing: '0.18em' }}>
            {heir ? 'EREDE' : 'NESSUN EREDE'}
          </span>
        </div>
      </div>

      {/* stat totems */}
      <div style={{
        display: 'flex', padding: '6px 12px 12px',
        borderBottom: `1px solid ${T_.hairline}`,
      }}>
        <StatTotem kind="mind"   value={stats.mind}   delta={lastDelta && lastDelta.mind} />
        <StatTotem kind="wealth" value={stats.wealth} delta={lastDelta && lastDelta.wealth} />
        <StatTotem kind="rep"    value={stats.rep}    delta={lastDelta && lastDelta.rep} />
        <StatTotem kind="skill"  value={stats.skill}  delta={lastDelta && lastDelta.skill} />
      </div>

      {/* narrative tray */}
      <div style={{
        padding: '18px 24px 14px', textAlign: 'center',
        minHeight: 96, display: 'flex', flexDirection: 'column', justifyContent: 'center',
      }}>
        <div className="mono caps" style={{
          fontSize: 8.5, color: T_.goldDim, letterSpacing: '0.32em', marginBottom: 10,
        }}>
          {scenario.speaker}
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 15.5, lineHeight: 1.45, color: T_.ink,
          textWrap: 'pretty',
        }}>
          « {scenario.narrative} »
        </div>
      </div>

      {/* swipe card */}
      <div style={{
        display: 'flex', justifyContent: 'center',
        padding: '4px 0 0',
      }}>
        <SwipeCard
          scenario={{ ...scenario, next }}
          onCommit={interactive ? onCommit : undefined}
          enabled={interactive}
          size={{ w: 290, h: 380 }}
        />
      </div>

      {/* swipe hint */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 96,
        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12,
        pointerEvents: 'none',
      }}>
        <span className="mono" style={{ fontSize: 11, color: T_.inkFaint }}>◂</span>
        <span className="mono caps" style={{ fontSize: 8.5, color: T_.inkFaint, letterSpacing: '0.28em' }}>
          TRASCINA · {scenario.timeCost} · ⏳
        </span>
        <span className="mono" style={{ fontSize: 11, color: T_.inkFaint }}>▸</span>
      </div>

      {/* age/year strip */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 38,
        display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14,
      }}>
        <div style={{ textAlign: 'right' }}>
          <div className="mono" style={{ fontSize: 22, color: T_.ink, fontWeight: 500, lineHeight: 1 }}>
            {age}
          </div>
          <div className="mono caps" style={{ fontSize: 7.5, color: T_.inkFaint, letterSpacing: '0.22em', marginTop: 3 }}>
            ANNI
          </div>
        </div>
        <span style={{ width: 1, height: 22, background: T_.hairline }} />
        <div style={{ textAlign: 'left' }}>
          <div className="mono" style={{ fontSize: 22, color: T_.gold, fontWeight: 500, lineHeight: 1 }}>
            {year}
          </div>
          <div className="mono caps" style={{ fontSize: 7.5, color: T_.goldDim, letterSpacing: '0.22em', marginTop: 3 }}>
            ANNO DI GRAZIA
          </div>
        </div>
      </div>
    </AppShell>
  );
}


// ─────────────────────────────────────────────────────────────
// Static state demos (for design canvas — show drag-left, drag-right,
// committed states without requiring interaction).
// ─────────────────────────────────────────────────────────────
function GameSwipeState({ state = 'idle', deckIndex = 0 }) {
  // We render a non-interactive GameSwipeScreen and lock the card's dx via
  // a wrapping div that animates the inner card transform on mount.
  const dx = state === 'left' ? -70 : state === 'right' ? 70 : 0;
  const rot = dx / 18;
  const leftO = Math.min(1, Math.max(0, -dx / 90));
  const rightO = Math.min(1, Math.max(0, dx / 90));
  const scenario = DEFAULT_DECK[deckIndex];
  const next = DEFAULT_DECK[(deckIndex + 1) % DEFAULT_DECK.length];

  return (
    <AppShell>
      <div style={{ height: 54 }} />
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '8px 18px 6px',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span className="mono caps" style={{ fontSize: 8.5, color: T_.inkFaint, letterSpacing: '0.22em' }}>
            GEN&nbsp;III
          </span>
          <span className="serif" style={{ fontSize: 14, color: T_.ink, fontWeight: 500, fontStyle: 'italic' }}>
            Marchetti
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 5, height: 5, borderRadius: 5, background: T_.sage, boxShadow: `0 0 6px ${T_.sage}` }} />
          <span className="mono caps" style={{ fontSize: 8.5, color: T_.sage, letterSpacing: '0.18em' }}>EREDE</span>
        </div>
      </div>
      <div style={{ display: 'flex', padding: '6px 12px 12px', borderBottom: `1px solid ${T_.hairline}` }}>
        <StatTotem kind="mind"   value={state === 'left-low' ? 1 : 6} />
        <StatTotem kind="wealth" value={38} />
        <StatTotem kind="rep"    value={7} />
        <StatTotem kind="skill"  value={5} />
      </div>
      <div style={{ padding: '18px 24px 14px', textAlign: 'center', minHeight: 96 }}>
        <div className="mono caps" style={{ fontSize: 8.5, color: T_.goldDim, letterSpacing: '0.32em', marginBottom: 10 }}>
          {scenario.speaker}
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 15.5, lineHeight: 1.45, color: T_.ink, textWrap: 'pretty',
        }}>
          « {scenario.narrative} »
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4px 0 0' }}>
        <div style={{ position: 'relative', width: 290, height: 380 }}>
          <div style={{ position: 'absolute', inset: 0, transform: 'translateY(6px) scale(0.96)', opacity: 0.6 }}>
            <CardShell scenario={next} muted />
          </div>
          <div style={{
            position: 'absolute', inset: 0,
            transform: `translateX(${dx}px) rotate(${rot}deg)`,
          }}>
            <CardShell scenario={scenario} leftOverlay={leftO} rightOverlay={rightO} />
          </div>
        </div>
      </div>
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 96,
        display: 'flex', justifyContent: 'center', gap: 12,
      }}>
        <span className="mono" style={{ fontSize: 11, color: T_.inkFaint }}>◂</span>
        <span className="mono caps" style={{ fontSize: 8.5, color: T_.inkFaint, letterSpacing: '0.28em' }}>
          TRASCINA · {scenario.timeCost} · ⏳
        </span>
        <span className="mono" style={{ fontSize: 11, color: T_.inkFaint }}>▸</span>
      </div>
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 38,
        display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14,
      }}>
        <div style={{ textAlign: 'right' }}>
          <div className="mono" style={{ fontSize: 22, color: T_.ink, fontWeight: 500, lineHeight: 1 }}>34</div>
          <div className="mono caps" style={{ fontSize: 7.5, color: T_.inkFaint, letterSpacing: '0.22em', marginTop: 3 }}>ANNI</div>
        </div>
        <span style={{ width: 1, height: 22, background: T_.hairline }} />
        <div style={{ textAlign: 'left' }}>
          <div className="mono" style={{ fontSize: 22, color: T_.gold, fontWeight: 500, lineHeight: 1 }}>2026</div>
          <div className="mono caps" style={{ fontSize: 7.5, color: T_.goldDim, letterSpacing: '0.22em', marginTop: 3 }}>ANNO DI GRAZIA</div>
        </div>
      </div>
    </AppShell>
  );
}

Object.assign(window, {
  GameSwipeScreen, GameSwipeState, SwipeCard, CardShell, Portrait, StatTotem,
  DEFAULT_DECK, STAT_ICONS,
});
