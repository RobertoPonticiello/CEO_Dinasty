// variants.jsx — Four alternative visual identities for the Game Screen.
// Each variant uses the same SwipeCard mechanic via the `Card` render prop.
/* global SwipeCard StatTotem STAT_META DYN_T toRoman DEFAULT_DECK */

// shared deck shim
const _DECK = window.DEFAULT_DECK;

// ═════════════════════════════════════════════════════════════
// A · MANIFESTO — editorial b&w, condensed display type
// ═════════════════════════════════════════════════════════════
function ManifestoCard({ scenario, leftOverlay = 0, rightOverlay = 0, muted }) {
  if (!scenario) return null;
  const { role, speaker } = scenario;
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative',
      background: '#F4F1EA', overflow: 'hidden',
      boxShadow: muted
        ? '0 6px 18px rgba(0,0,0,0.35)'
        : '0 28px 60px rgba(0,0,0,0.55)',
      userSelect: 'none',
    }}>
      {/* black portrait field */}
      <div style={{
        position: 'absolute', top: 12, left: 12, right: 12, bottom: 92,
        background: '#0A0A0A', overflow: 'hidden',
      }}>
        {/* grain */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>\")",
          opacity: 0.18,
        }} />
        {/* silhouette */}
        <svg viewBox="0 0 240 320" preserveAspectRatio="xMidYMax meet"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <defs>
            <radialGradient id="mvg" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#2A2925" stopOpacity="1"/>
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="1"/>
            </radialGradient>
          </defs>
          <rect width="240" height="320" fill="url(#mvg)" />
          {/* head + shoulders + collar */}
          <ellipse cx="120" cy="140" rx="48" ry="56" fill="#EFE9DC"/>
          <path d="M40 320 Q40 200 120 200 Q200 200 200 320 Z" fill="#EFE9DC"/>
          <path d="M88 240 Q120 270 152 240 L152 320 L88 320 Z" fill="#0A0A0A"/>
        </svg>
        {/* spec marker */}
        <div className="mono caps" style={{
          position: 'absolute', top: 10, left: 12,
          fontSize: 8, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.32em',
        }}>n° {String(50 + (scenario.id || '').length).padStart(3,'0')}</div>
        <div className="mono caps" style={{
          position: 'absolute', top: 10, right: 12,
          fontSize: 8, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.32em',
        }}>RTRO · MMXXVI</div>
      </div>
      {/* caption */}
      <div style={{
        position: 'absolute', left: 12, right: 12, bottom: 12,
        padding: '12px 0 0', borderTop: '1px solid #0A0A0A',
      }}>
        <div className="serif" style={{
          fontSize: 22, lineHeight: 0.95, color: '#0A0A0A', fontWeight: 600,
          letterSpacing: -0.6, textTransform: 'uppercase',
        }}>{speaker.split('—')[0].trim()}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
          <span className="mono caps" style={{ fontSize: 8.5, color: '#0A0A0A', letterSpacing: '0.24em' }}>
            {role || speaker.split('—')[1]?.trim() || '—'}
          </span>
          <span className="mono caps" style={{ fontSize: 8.5, color: '#0A0A0A', letterSpacing: '0.24em' }}>
            ◂ ▸
          </span>
        </div>
      </div>
      {/* overlays */}
      {scenario.choiceA && <ChoiceTextOverlay side="left"  choice={scenario.choiceA} opacity={leftOverlay}  variant="manifesto" />}
      {scenario.choiceB && <ChoiceTextOverlay side="right" choice={scenario.choiceB} opacity={rightOverlay} variant="manifesto" />}
    </div>
  );
}

function GameManifesto({ deck = _DECK, family = 'Marchetti', age = 34, year = 2026,
  generation = 3, heir = true, stats = { mind: 6, wealth: 38, rep: 7, skill: 5 } }) {
  const [idx, setIdx] = React.useState(0);
  const scenario = deck[idx % deck.length];
  const next = deck[(idx + 1) % deck.length];
  return (
    <div style={{
      width: '100%', height: '100%', background: '#F4F1EA',
      fontFamily: DYN_T.fUi, color: '#0A0A0A', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ height: 54 }} />
      {/* header bar — masthead */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        padding: '4px 18px 8px', borderBottom: '1.5px solid #0A0A0A',
      }}>
        <div>
          <div className="mono caps" style={{ fontSize: 7.5, letterSpacing: '0.3em', color: '#0A0A0A', marginBottom: 2 }}>
            EDIZIONE GEN&nbsp;{toRoman(generation)} · n° {year}
          </div>
          <div className="serif" style={{
            fontSize: 22, lineHeight: 0.9, fontWeight: 700, letterSpacing: -0.4,
            textTransform: 'uppercase',
          }}>Il Marchetti</div>
        </div>
        <div className="mono caps" style={{ fontSize: 8, color: '#0A0A0A', letterSpacing: '0.22em', textAlign: 'right' }}>
          {heir ? '✓ EREDE' : '✕ NESSUN EREDE'}<br/>
          <span style={{ opacity: 0.6 }}>ETÀ {age}</span>
        </div>
      </div>

      {/* stat bars — vertical bars under labels */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
        borderBottom: '1px solid #0A0A0A',
      }}>
        {['mind','wealth','rep','skill'].map((k, i) => {
          const m = STAT_META[k];
          const pct = Math.max(0, Math.min(1, stats[k] / m.max));
          return (
            <div key={k} style={{
              padding: '10px 8px', borderRight: i < 3 ? '1px solid rgba(10,10,10,0.4)' : 'none',
              textAlign: 'center',
            }}>
              <div className="mono caps" style={{ fontSize: 8, letterSpacing: '0.2em', marginBottom: 6 }}>{m.short}</div>
              <div style={{ height: 18, position: 'relative', background: 'rgba(10,10,10,0.06)' }}>
                <div style={{
                  position: 'absolute', left: 0, top: 0, bottom: 0,
                  width: `${pct * 100}%`, background: '#0A0A0A',
                }} />
              </div>
              <div className="mono" style={{ fontSize: 10, marginTop: 4 }}>{stats[k]}/{m.max}</div>
            </div>
          );
        })}
      </div>

      {/* narrative — pull-quote */}
      <div style={{ padding: '18px 24px 16px', textAlign: 'left', position: 'relative' }}>
        <span className="serif" style={{
          position: 'absolute', left: 8, top: -8, fontSize: 64, lineHeight: 1,
          fontStyle: 'italic', color: '#0A0A0A', opacity: 0.85, fontWeight: 700,
        }}>"</span>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 16, lineHeight: 1.4, color: '#0A0A0A',
          paddingLeft: 24, fontWeight: 500,
        }}>{scenario.narrative}</div>
        <div className="mono caps" style={{
          fontSize: 8, color: '#0A0A0A', letterSpacing: '0.28em', marginTop: 10, paddingLeft: 24, opacity: 0.7,
        }}>— {scenario.speaker}</div>
      </div>

      {/* card */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4px 0' }}>
        <SwipeCard scenario={{...scenario, next}} Card={ManifestoCard}
          onCommit={() => setIdx(i => i + 1)} size={{ w: 290, h: 370 }} />
      </div>

      {/* footer */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 38,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 18px', borderTop: '1px solid #0A0A0A', paddingTop: 8,
      }}>
        <span className="mono caps" style={{ fontSize: 8, letterSpacing: '0.24em' }}>
          ⏳ {scenario.timeCost}
        </span>
        <span className="mono caps" style={{ fontSize: 8, letterSpacing: '0.24em' }}>
          TRASCINA LA CARTA
        </span>
        <span className="serif" style={{ fontSize: 14, fontWeight: 700, letterSpacing: -0.2 }}>
          A.D. {year}
        </span>
      </div>
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// B · BANCONOTA — Italian engraved currency
// ═════════════════════════════════════════════════════════════
function BanconotaCard({ scenario, leftOverlay = 0, rightOverlay = 0, muted }) {
  if (!scenario) return null;
  const { speaker, role } = scenario;
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: '#E8DDB8',
      border: '1px solid #6B4F2E',
      boxShadow: muted
        ? '0 4px 14px rgba(0,0,0,0.3)'
        : '0 20px 50px rgba(0,0,0,0.5), inset 0 0 60px rgba(107,79,46,0.18)',
      userSelect: 'none',
    }}>
      {/* guilloché — radial circles pattern */}
      <svg viewBox="0 0 290 380" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.32 }}>
        <defs>
          <pattern id="guill" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="6" fill="none" stroke="#6B4F2E" strokeWidth="0.3"/>
            <circle cx="7" cy="7" r="3" fill="none" stroke="#6B4F2E" strokeWidth="0.3"/>
          </pattern>
        </defs>
        <rect width="290" height="380" fill="url(#guill)"/>
      </svg>
      {/* inner frame */}
      <div style={{
        position: 'absolute', inset: 8,
        border: '1px solid #6B4F2E',
        boxShadow: 'inset 0 0 0 3px #E8DDB8, inset 0 0 0 4px #6B4F2E',
      }} />
      {/* corner denominations */}
      {[
        { p: { top: 14, left: 16 }, t: 'I' },
        { p: { top: 14, right: 16 }, t: 'I' },
        { p: { bottom: 14, left: 16 }, t: 'I' },
        { p: { bottom: 14, right: 16 }, t: 'I' },
      ].map((c, i) => (
        <div key={i} className="serif" style={{
          position: 'absolute', ...c.p,
          fontSize: 18, fontWeight: 600, color: '#3A2A14',
          fontStyle: 'italic',
        }}>{c.t}</div>
      ))}
      {/* top text band */}
      <div className="serif" style={{
        position: 'absolute', top: 24, left: 0, right: 0, textAlign: 'center',
        fontSize: 10, color: '#3A2A14', letterSpacing: '0.34em', textTransform: 'uppercase',
        fontWeight: 600,
      }}>BANCO DI CASATA · MARCHETTI</div>

      {/* engraved portrait (oval) */}
      <div style={{
        position: 'absolute', top: 56, left: '50%', transform: 'translateX(-50%)',
        width: 160, height: 200,
      }}>
        <svg viewBox="0 0 160 200" style={{ width: '100%', height: '100%' }}>
          <defs>
            <clipPath id="bcoval"><ellipse cx="80" cy="100" rx="72" ry="92"/></clipPath>
            <pattern id="hatch" patternUnits="userSpaceOnUse" width="2.4" height="2.4" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="2.4" stroke="#3A2A14" strokeWidth="0.6"/>
            </pattern>
          </defs>
          <ellipse cx="80" cy="100" rx="72" ry="92" fill="#D4C58A" stroke="#6B4F2E" strokeWidth="1.4"/>
          <g clipPath="url(#bcoval)">
            {/* background hatch */}
            <rect width="160" height="200" fill="url(#hatch)" opacity="0.4"/>
            {/* head silhouette engraved */}
            <ellipse cx="80" cy="80" rx="32" ry="38" fill="#3A2A14"/>
            <path d="M22 200 Q22 130 80 130 Q138 130 138 200 Z" fill="#3A2A14"/>
            {/* hatching highlights */}
            <ellipse cx="68" cy="72" rx="6" ry="8" fill="#D4C58A" opacity="0.5"/>
          </g>
          <ellipse cx="80" cy="100" rx="72" ry="92" fill="none" stroke="#3A2A14" strokeWidth="0.8" strokeDasharray="0.5 1.5"/>
        </svg>
      </div>

      {/* name */}
      <div style={{
        position: 'absolute', left: 18, right: 18, bottom: 56, textAlign: 'center',
      }}>
        <div className="serif" style={{
          fontSize: 17, color: '#3A2A14', fontWeight: 600, letterSpacing: 0.4,
          textTransform: 'uppercase', lineHeight: 1,
        }}>{speaker.split('—')[0].trim()}</div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 11, color: '#6B4F2E', marginTop: 4,
        }}>{role || speaker.split('—')[1]?.trim()}</div>
      </div>

      {/* bottom motto */}
      <div className="serif" style={{
        position: 'absolute', bottom: 26, left: 0, right: 0, textAlign: 'center',
        fontSize: 8, letterSpacing: '0.3em', color: '#3A2A14', fontWeight: 600,
        textTransform: 'uppercase',
      }}>tempus pecunia est</div>

      {/* overlays */}
      {scenario.choiceA && <ChoiceTextOverlay side="left"  choice={scenario.choiceA} opacity={leftOverlay}  variant="banconota" />}
      {scenario.choiceB && <ChoiceTextOverlay side="right" choice={scenario.choiceB} opacity={rightOverlay} variant="banconota" />}
    </div>
  );
}

function GameBanconota({ deck = _DECK, family = 'Marchetti', age = 34, year = 2026,
  generation = 3, heir = true, stats = { mind: 6, wealth: 38, rep: 7, skill: 5 } }) {
  const [idx, setIdx] = React.useState(0);
  const scenario = deck[idx % deck.length];
  const next = deck[(idx + 1) % deck.length];

  // marbled paper bg
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: 'radial-gradient(140% 100% at 50% 0%, #F0E2BA 0%, #E5D7AF 50%, #D4C293 100%)',
      fontFamily: DYN_T.fUi, color: '#3A2A14',
    }}>
      {/* paper grain */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.18, mixBlendMode: 'multiply',
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
      }} />

      <div style={{ height: 54 }} />

      {/* header in a roman-numeral bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '6px 18px 8px', borderBottom: '1px double #6B4F2E',
      }}>
        <span className="serif" style={{ fontSize: 16, fontStyle: 'italic', fontWeight: 600 }}>
          Casata Marchetti
        </span>
        <span className="serif" style={{ fontSize: 14, letterSpacing: 1 }}>
          {toRoman(generation)} · MMXXVI
        </span>
      </div>

      {/* stats — roman numbered tickers */}
      <div style={{ display: 'flex', padding: '12px 16px 14px', gap: 6 }}>
        {['mind','wealth','rep','skill'].map((k) => {
          const m = STAT_META[k];
          const pct = Math.max(0, Math.min(1, stats[k] / m.max));
          return (
            <div key={k} style={{
              flex: 1, padding: '8px 6px 6px', textAlign: 'center',
              border: '1px solid #6B4F2E', background: 'rgba(232,221,184,0.6)',
            }}>
              <div className="serif" style={{
                fontSize: 9, fontWeight: 600, letterSpacing: '0.16em',
                textTransform: 'uppercase', marginBottom: 4, color: '#3A2A14',
              }}>{m.short}</div>
              <div className="serif" style={{
                fontSize: 18, color: '#3A2A14', lineHeight: 1, fontWeight: 600, fontStyle: 'italic',
              }}>{stats[k]}</div>
              <div style={{ height: 2, background: 'rgba(58,42,20,0.15)', marginTop: 6 }}>
                <div style={{ width: `${pct * 100}%`, height: '100%', background: '#3A2A14' }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* narrative — handwritten margin note */}
      <div style={{
        margin: '0 18px 12px', padding: '12px 14px', textAlign: 'center',
        background: 'rgba(232,221,184,0.55)',
        border: '1px solid rgba(107,79,46,0.4)',
        position: 'relative',
      }}>
        <span className="serif" style={{
          position: 'absolute', top: -10, left: 12,
          background: '#E8DDB8', padding: '0 6px',
          fontSize: 9, letterSpacing: '0.26em', color: '#6B4F2E',
          textTransform: 'uppercase', fontWeight: 600,
        }}>missiva da {scenario.speaker.split('—')[0].trim().toLowerCase()}</span>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14.5, lineHeight: 1.4, color: '#3A2A14',
        }}>« {scenario.narrative} »</div>
      </div>

      {/* card */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <SwipeCard scenario={{...scenario, next}} Card={BanconotaCard}
          onCommit={() => setIdx(i => i + 1)} size={{ w: 290, h: 380 }} />
      </div>

      {/* footer */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 38,
        textAlign: 'center',
      }}>
        <div className="serif" style={{
          fontSize: 11, letterSpacing: '0.3em', color: '#6B4F2E',
          textTransform: 'uppercase', fontWeight: 600,
        }}>ANNO DI GRAZIA · {year}</div>
        <div className="serif" style={{
          fontSize: 28, letterSpacing: 1, color: '#3A2A14', fontStyle: 'italic',
          fontWeight: 600, lineHeight: 1, marginTop: 4,
        }}>età {age}</div>
      </div>
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// C · DOSSIER — corporate intel briefing folder
// ═════════════════════════════════════════════════════════════
function DossierCard({ scenario, leftOverlay = 0, rightOverlay = 0, muted }) {
  if (!scenario) return null;
  const { speaker, role } = scenario;
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative',
      background: '#D9CDA8',
      boxShadow: muted ? '0 4px 14px rgba(0,0,0,0.35)'
        : '0 18px 50px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(60,40,20,0.12)',
      userSelect: 'none', overflow: 'hidden',
    }}>
      {/* tab */}
      <div style={{
        position: 'absolute', top: -14, left: 18,
        width: 90, height: 22, background: '#C2B481',
        clipPath: 'polygon(0 0, 100% 0, 96% 100%, 4% 100%)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 3,
      }}>
        <span className="mono caps" style={{ fontSize: 7, color: '#3A2914', letterSpacing: '0.24em' }}>
          RISERVATO
        </span>
      </div>
      {/* header strip */}
      <div style={{
        padding: '18px 14px 8px', borderBottom: '1px dashed #6B4F2E',
      }}>
        <div className="mono caps" style={{ fontSize: 7, color: '#6B4F2E', letterSpacing: '0.3em', marginBottom: 6 }}>
          PROT. {String(scenario.id).slice(0,12).toUpperCase()} · CAT. III
        </div>
        <div className="mono" style={{ fontSize: 13, color: '#1F1812', fontWeight: 600, lineHeight: 1.2 }}>
          OGG: {speaker.split('—')[0].trim().toUpperCase()}
        </div>
        <div className="mono caps" style={{ fontSize: 8.5, color: '#6B4F2E', letterSpacing: '0.18em', marginTop: 4 }}>
          {role || speaker.split('—')[1]?.trim() || '—'}
        </div>
      </div>

      {/* polaroid photo with paperclip */}
      <div style={{
        position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%) rotate(-3deg)',
        width: 165, height: 195, background: '#F5EFE2',
        padding: '8px 8px 38px', boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
      }}>
        <div style={{
          width: '100%', height: '100%', background: 'linear-gradient(180deg, #6B4F2E 0%, #2A1F12 100%)',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* sepia portrait */}
          <svg viewBox="0 0 160 160" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <defs>
              <radialGradient id="dosbg" cx="50%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#A88A5A" />
                <stop offset="100%" stopColor="#2A1F12" />
              </radialGradient>
            </defs>
            <rect width="160" height="160" fill="url(#dosbg)"/>
            <ellipse cx="80" cy="62" rx="22" ry="26" fill="#1F1812"/>
            <path d="M30 160 Q30 100 80 100 Q130 100 130 160 Z" fill="#1F1812"/>
          </svg>
          {/* grain */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")",
            opacity: 0.4, mixBlendMode: 'overlay',
          }} />
        </div>
        <div className="mono" style={{
          textAlign: 'center', fontSize: 9, color: '#3A2914', marginTop: 8, letterSpacing: 1,
        }}>
          {speaker.split('—')[0].trim()}
        </div>
        {/* paperclip */}
        <svg viewBox="0 0 30 60" width="24" height="48" style={{
          position: 'absolute', top: -10, left: 18, transform: 'rotate(8deg)',
        }}>
          <path d="M15 4 a8 8 0 0 1 8 8 v36 a6 6 0 0 1 -12 0 v-32 a4 4 0 0 1 8 0 v28"
            fill="none" stroke="#5A5852" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      {/* RISERVATO stamp */}
      <div style={{
        position: 'absolute', bottom: 28, right: 14,
        transform: 'rotate(-12deg)',
        padding: '4px 8px', border: '2px solid rgba(160,58,58,0.7)',
        color: 'rgba(160,58,58,0.85)',
      }}>
        <span className="mono caps" style={{ fontSize: 9, letterSpacing: '0.24em', fontWeight: 700 }}>
          CLASSIFICATO
        </span>
      </div>

      {/* dateline */}
      <div className="mono caps" style={{
        position: 'absolute', bottom: 12, left: 14,
        fontSize: 7, color: '#3A2914', letterSpacing: '0.24em',
      }}>
        DATA: 09.07.{('20' + (((scenario.id||'').length * 7) % 99 + 10)).slice(-4)}
      </div>

      {/* overlays */}
      {scenario.choiceA && <ChoiceTextOverlay side="left"  choice={scenario.choiceA} opacity={leftOverlay}  variant="dossier" />}
      {scenario.choiceB && <ChoiceTextOverlay side="right" choice={scenario.choiceB} opacity={rightOverlay} variant="dossier" />}
    </div>
  );
}

function GameDossier({ deck = _DECK, family = 'Marchetti', age = 34, year = 2026,
  generation = 3, heir = true, stats = { mind: 6, wealth: 38, rep: 7, skill: 5 } }) {
  const [idx, setIdx] = React.useState(0);
  const scenario = deck[idx % deck.length];
  const next = deck[(idx + 1) % deck.length];
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: '#1A1817',
      fontFamily: DYN_T.fMono, color: '#D9CDA8',
    }}>
      <div style={{ height: 54 }} />

      {/* header — bureau-style */}
      <div style={{
        padding: '6px 18px 10px', borderBottom: '1px solid rgba(217,205,168,0.25)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
      }}>
        <div>
          <div className="mono caps" style={{ fontSize: 7, color: 'rgba(217,205,168,0.6)', letterSpacing: '0.32em', marginBottom: 2 }}>
            UFF. STRATEGICO · CASATA
          </div>
          <div className="mono" style={{ fontSize: 17, color: '#D9CDA8', fontWeight: 600, letterSpacing: 1 }}>
            {family.toUpperCase()} ▸ DOSSIER
          </div>
        </div>
        <div className="mono caps" style={{ fontSize: 8, color: 'rgba(217,205,168,0.55)', letterSpacing: '0.22em', textAlign: 'right', lineHeight: 1.5 }}>
          GEN {toRoman(generation)}<br/>
          AGE {age}/120
        </div>
      </div>

      {/* stat panel — dashboard rows */}
      <div style={{
        padding: '8px 14px 10px',
        borderBottom: '1px solid rgba(217,205,168,0.25)',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6,
      }}>
        {['mind','wealth','rep','skill'].map((k) => {
          const m = STAT_META[k];
          const pct = Math.max(0, Math.min(1, stats[k] / m.max));
          const critical = (k === 'wealth' ? stats[k] <= 15 : stats[k] <= 2);
          const c = critical ? '#D27272' : m.color;
          return (
            <div key={k} style={{
              padding: '6px 6px', background: 'rgba(217,205,168,0.04)',
              border: `1px solid ${critical ? 'rgba(210,114,114,0.5)' : 'rgba(217,205,168,0.18)'}`,
            }}>
              <div className="mono caps" style={{ fontSize: 7, color: 'rgba(217,205,168,0.55)', letterSpacing: '0.16em' }}>
                {m.short}
              </div>
              <div className="mono" style={{ fontSize: 14, color: c, fontWeight: 600, marginTop: 2 }}>
                {String(stats[k]).padStart(2,'0')}<span style={{ fontSize: 8, opacity: 0.5 }}>/{m.max}</span>
              </div>
              {/* bar */}
              <div style={{ display: 'flex', gap: 1, marginTop: 4 }}>
                {Array.from({ length: 10 }).map((_, j) => (
                  <span key={j} style={{
                    flex: 1, height: 2,
                    background: j < Math.round(pct * 10) ? c : 'rgba(217,205,168,0.12)',
                  }} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* narrative — typed memo */}
      <div style={{ padding: '14px 18px 12px' }}>
        <div className="mono caps" style={{ fontSize: 8, color: 'rgba(217,205,168,0.5)', letterSpacing: '0.24em', marginBottom: 6 }}>
          ◆ FONTE · {scenario.speaker.split('—')[1]?.trim() || 'CONFIDENZIALE'}
        </div>
        <div className="mono" style={{
          fontSize: 13, lineHeight: 1.5, color: '#D9CDA8',
        }}>
          <span style={{ color: '#8FB48A' }}>&gt; </span>
          {scenario.narrative}
        </div>
      </div>

      {/* card */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
        <SwipeCard scenario={{...scenario, next}} Card={DossierCard}
          onCommit={() => setIdx(i => i + 1)} size={{ w: 290, h: 380 }} />
      </div>

      {/* footer — terminal status bar */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 40,
        padding: '6px 18px',
        borderTop: '1px solid rgba(217,205,168,0.25)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'rgba(0,0,0,0.4)',
      }}>
        <span className="mono caps" style={{ fontSize: 8, color: 'rgba(217,205,168,0.6)', letterSpacing: '0.2em' }}>
          [{year}] ⏳ {scenario.timeCost}
        </span>
        <span className="mono caps" style={{ fontSize: 8, color: '#8FB48A', letterSpacing: '0.2em' }}>
          {heir ? '◉ EREDE ATTIVO' : '◌ NO EREDE'}
        </span>
        <span className="mono caps" style={{ fontSize: 8, color: 'rgba(217,205,168,0.6)', letterSpacing: '0.2em' }}>
          DRAG ↔
        </span>
      </div>
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// D · VETRO — modern glassmorphism with refracted portrait
// ═════════════════════════════════════════════════════════════

// Abstract glass scene illustrations — per scenario "scene" field
function CardScene({ scene = 'startup', palette = 'forest' }) {
  const palettes = {
    forest:   ['#8FB48A', '#3D6E54', '#C9A86A'],
    burgundy: ['#D27272', '#A03A3A', '#E6C886'],
    rust:     ['#D97757', '#7A3A20', '#F1B870'],
    ink:      ['#7BA0C4', '#3A5A8E', '#C9A86A'],
    amber:    ['#E6C886', '#A88A5A', '#D97757'],
    ash:      ['#9A8260', '#5A4D38', '#7BA0C4'],
  };
  const [c1, c2, c3] = palettes[palette] || palettes.forest;

  if (scene === 'startup') {
    // Ascending glass orbs
    return (
      <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id="cs1a" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={c1} stopOpacity="0.85"/>
            <stop offset="100%" stopColor={c2} stopOpacity="0.4"/>
          </radialGradient>
          <radialGradient id="cs1b" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.4"/>
            <stop offset="100%" stopColor={c1} stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="150" r="22" fill="url(#cs1a)" opacity="0.55"/>
        <circle cx="105" cy="115" r="28" fill="url(#cs1a)" opacity="0.7"/>
        <circle cx="158" cy="78" r="34" fill="url(#cs1a)"/>
        <circle cx="158" cy="78" r="34" fill="url(#cs1b)"/>
        <circle cx="200" cy="40" r="16" fill={c3} opacity="0.7"/>
        {/* trajectory hint */}
        <path d="M40 180 Q120 100 210 30" stroke={c3} strokeWidth="1" fill="none" strokeOpacity="0.35" strokeDasharray="1 4"/>
      </svg>
    );
  }
  if (scene === 'family') {
    // Two intertwined glass discs
    return (
      <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id="cs2a" cx="35%" cy="40%" r="60%">
            <stop offset="0%" stopColor={c1} stopOpacity="0.85"/>
            <stop offset="100%" stopColor={c2} stopOpacity="0.3"/>
          </radialGradient>
          <radialGradient id="cs2b" cx="65%" cy="60%" r="60%">
            <stop offset="0%" stopColor={c3} stopOpacity="0.8"/>
            <stop offset="100%" stopColor={c2} stopOpacity="0.3"/>
          </radialGradient>
        </defs>
        <circle cx="90" cy="100" r="60" fill="url(#cs2a)"/>
        <circle cx="150" cy="100" r="60" fill="url(#cs2b)" style={{ mixBlendMode: 'screen' }}/>
        <circle cx="120" cy="100" r="16" fill="#fff" opacity="0.45"/>
        <circle cx="120" cy="100" r="6" fill="#fff" opacity="0.85"/>
      </svg>
    );
  }
  if (scene === 'press') {
    // Shards / fractured glass
    return (
      <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="cs3a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c1} stopOpacity="0.85"/>
            <stop offset="100%" stopColor={c2} stopOpacity="0.3"/>
          </linearGradient>
          <radialGradient id="cs3glow" cx="55%" cy="50%" r="40%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.5"/>
            <stop offset="100%" stopColor={c1} stopOpacity="0"/>
          </radialGradient>
        </defs>
        <polygon points="20,160 80,40 140,90 100,170" fill="url(#cs3a)" opacity="0.7"/>
        <polygon points="120,40 200,60 220,150 140,180" fill="url(#cs3a)" opacity="0.85"/>
        <rect width="240" height="200" fill="url(#cs3glow)"/>
        <line x1="120" y1="40" x2="100" y2="170" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.5"/>
        <line x1="200" y1="60" x2="140" y2="180" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.3"/>
      </svg>
    );
  }
  // default abstract
  return (
    <svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="csd" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={c1} stopOpacity="0.85"/>
          <stop offset="100%" stopColor={c2} stopOpacity="0.2"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="100" r="80" fill="url(#csd)"/>
    </svg>
  );
}

// Mini pill for status row inside the card
function PillStat({ icon, label, color = '#fff', bright = false, danger = false }) {
  const c = danger ? '#FFB0B0' : (bright ? color : 'rgba(255,255,255,0.55)');
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 4,
      padding: '4px 8px',
      borderRadius: 12,
      background: bright
        ? `linear-gradient(135deg, ${withAlpha(color, 0.22)}, ${withAlpha(color, 0.06)})`
        : 'rgba(255,255,255,0.06)',
      border: `1px solid ${bright ? withAlpha(color, 0.4) : 'rgba(255,255,255,0.12)'}`,
      color: c,
      transition: 'all .18s ease',
    }}>
      {icon}
      {label && (
        <span className="mono caps" style={{
          fontSize: 8.5, letterSpacing: '0.16em', lineHeight: 1, fontWeight: 600,
        }}>{label}</span>
      )}
    </div>
  );
}

// Get the effect direction symbol for a stat
function arrowFor(effects, statKey) {
  const e = (effects || []).find(x => x.stat === statKey);
  if (!e) return null;
  return ({ up:'↑', upup:'↑↑', down:'↓', downdown:'↓↓', unknown:'?', flat:'·', plus:'+' })[e.dir] || '·';
}

function VetroCard({ scenario, leftOverlay = 0, rightOverlay = 0, muted }) {
  if (!scenario) return null;
  const { title = '—', speaker, role, choiceA, choiceB, scene, palette } = scenario;

  // which choice is currently being previewed
  const activeOverlay = Math.max(leftOverlay, rightOverlay);
  const activeChoice = rightOverlay > leftOverlay ? choiceB : choiceA;
  const activeSide = rightOverlay > leftOverlay ? 'right' : 'left';
  const previewing = activeOverlay > 0.15;

  // union of impacted stats from both choices (stable card content)
  const impactStats = Array.from(new Set([
    ...(choiceA?.effects || []).map(e => e.stat),
    ...(choiceB?.effects || []).map(e => e.stat),
  ])).filter(s => STAT_META[s]);

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      borderRadius: 26,
      background: `linear-gradient(160deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 60%, rgba(255,255,255,0.10) 100%)`,
      backdropFilter: 'blur(24px) saturate(1.2)',
      WebkitBackdropFilter: 'blur(24px) saturate(1.2)',
      border: '1px solid rgba(255,255,255,0.22)',
      boxShadow: muted
        ? '0 6px 20px rgba(0,0,0,0.4)'
        : '0 28px 70px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(255,255,255,0.06)',
      userSelect: 'none',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* gradient blob behind glass for ambient color */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 26,
        pointerEvents: 'none',
      }}>
        <svg viewBox="0 0 290 380" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <defs>
            <radialGradient id={`vbg-${palette}`} cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor={(VetroPaletteLookup[palette] || VetroPaletteLookup.forest).accent} stopOpacity="0.4"/>
              <stop offset="100%" stopColor="#0A0B14" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <rect width="290" height="380" fill={`url(#vbg-${palette})`}/>
        </svg>
      </div>

      {/* glass top-edge highlight */}
      <div style={{
        position: 'absolute', top: 1, left: 1, right: 1, height: '36%',
        borderRadius: '25px 25px 60% 60%',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* top spec row */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 16px 0', position: 'relative', zIndex: 2,
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {[1,2,3].map(i => (
            <span key={i} style={{
              width: 4, height: 4, borderRadius: 4,
              background: i === 2 ? '#8FB48A' : 'rgba(255,255,255,0.32)',
            }} />
          ))}
        </div>
        <span className="mono caps" style={{
          fontSize: 8, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.28em',
        }}>EVT · {String(scenario.id || '').slice(0,3).toUpperCase()}</span>
      </div>

      {/* title */}
      <div style={{ padding: '8px 18px 6px', position: 'relative', zIndex: 2 }}>
        <div className="serif" style={{
          fontSize: 24, lineHeight: 1, color: '#fff', fontWeight: 500,
          letterSpacing: -0.3, fontStyle: 'italic',
        }}>{title}</div>
        <div style={{
          width: 28, height: 1, background: '#C9A86A', marginTop: 7, opacity: 0.85,
        }} />
      </div>

      {/* image area */}
      <div style={{
        margin: '6px 14px 0', height: 158,
        borderRadius: 16, overflow: 'hidden',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.10)',
        position: 'relative', zIndex: 2,
      }}>
        <CardScene scene={scene} palette={palette} />
        {/* subtle frame highlight */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 30%)',
          pointerEvents: 'none',
        }} />
      </div>

      {/* impact + time pills */}
      <div style={{
        padding: '12px 14px 4px', position: 'relative', zIndex: 2,
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <div className="mono caps" style={{
          fontSize: 7.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.24em',
        }}>{previewing ? (activeSide === 'left' ? '◂ RIFIUTI' : 'ACCETTI ▸') : 'AREE D\u2019IMPATTO'}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {/* time pill — leftmost, revealed on swipe */}
          <PillStat
            icon={<span style={{ fontSize: 10 }}>⏳</span>}
            label={previewing ? activeChoice.timeCost : '?'}
            color="#C9A86A"
            bright={previewing}
          />
          {/* stat impact pills */}
          {impactStats.map(s => {
            const m = STAT_META[s];
            const arrow = previewing ? arrowFor(activeChoice.effects, s) : null;
            return (
              <PillStat
                key={s}
                icon={
                  <span style={{ width: 12, height: 12, display: 'inline-flex', alignItems: 'center' }}>
                    {React.cloneElement(STAT_ICONS[s](previewing && arrow ? m.color : 'rgba(255,255,255,0.55)'), {
                      width: 12, height: 12,
                    })}
                  </span>
                }
                label={arrow}
                color={m.color}
                bright={previewing && !!arrow}
              />
            );
          })}
        </div>
      </div>

      {/* speaker label at bottom */}
      <div style={{ flex: 1 }} />
      <div style={{
        margin: '0 14px 12px', padding: '8px 12px',
        borderRadius: 12,
        background: 'rgba(10,11,20,0.4)',
        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.14)',
        position: 'relative', zIndex: 2,
        display: 'flex', alignItems: 'baseline', gap: 8,
      }}>
        <span className="mono" style={{
          fontSize: 11, color: '#C9A86A', letterSpacing: 0.5,
        }}>▸</span>
        <span style={{
          fontFamily: DYN_T.fUi, fontSize: 13.5, color: '#fff', fontWeight: 500,
          letterSpacing: -0.2, lineHeight: 1.1,
        }}>{speaker.split('—')[0].trim()}</span>
        <span className="mono caps" style={{
          fontSize: 8, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.18em', marginLeft: 'auto',
        }}>{role || speaker.split('—')[1]?.trim() || '—'}</span>
      </div>

      {/* choice label overlay (small stamp at top corner) */}
      {choiceA && <ChoiceStampOverlay side="left"  choice={choiceA} opacity={leftOverlay} />}
      {choiceB && <ChoiceStampOverlay side="right" choice={choiceB} opacity={rightOverlay} />}
    </div>
  );
}

// Compact corner stamp showing the choice label (no time/effects — those go in the card pills)
function ChoiceStampOverlay({ side, choice, opacity }) {
  const color = side === 'left' ? '#FFB8B8' : '#B8E8C8';
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      opacity, transition: 'opacity .12s', zIndex: 3,
      background: side === 'left'
        ? `linear-gradient(90deg, rgba(255,184,184,${0.18 * opacity}) 0%, transparent 60%)`
        : `linear-gradient(270deg, rgba(184,232,200,${0.18 * opacity}) 0%, transparent 60%)`,
      borderRadius: 26,
    }}>
      <div style={{
        position: 'absolute', top: 36, [side === 'left' ? 'left' : 'right']: 18,
        transform: side === 'left' ? 'rotate(-9deg)' : 'rotate(9deg)',
        padding: '8px 14px',
        borderRadius: 6,
        border: `1.5px solid ${color}`,
        background: 'rgba(10,11,20,0.65)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        color, maxWidth: 200,
      }}>
        <div className="serif" style={{
          fontSize: 15, fontWeight: 500, lineHeight: 1.1, fontStyle: 'italic', letterSpacing: -0.2,
        }}>« {choice.label} »</div>
      </div>
    </div>
  );
}

// palette lookup — for ambient bg color behind card
const VetroPaletteLookup = {
  forest:   { accent: '#3D6E54' },
  burgundy: { accent: '#A03A3A' },
  rust:     { accent: '#7A3A20' },
  ink:      { accent: '#3A5A8E' },
  amber:    { accent: '#A88A5A' },
  ash:      { accent: '#5A4D38' },
};


// ─────────────────────────────────────────────────────────────
// Vetro icon-stat totem — icon + label + bar (no number)
// ─────────────────────────────────────────────────────────────
function VetroStat({ kind, value }) {
  const m = STAT_META[kind];
  const pct = Math.max(0, Math.min(1, value / m.max));
  const crit = (kind === 'wealth' ? value <= 15 : value <= 2);
  const c = crit ? '#D27272' : m.color;
  return (
    <div style={{
      flex: 1, padding: '8px 4px 8px', textAlign: 'center',
      borderRadius: 12, position: 'relative',
      background: `radial-gradient(circle at 50% 30%, ${withAlpha(c, 0.18)}, transparent 70%)`,
    }}>
      <div style={{
        width: 30, height: 30, margin: '0 auto 4px', borderRadius: 15,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${crit ? withAlpha(c, 0.5) : 'rgba(255,255,255,0.12)'}`,
        boxShadow: crit ? `0 0 12px ${withAlpha(c, 0.5)}` : 'none',
        position: 'relative',
      }}>
        {STAT_ICONS[kind](c)}
        {crit && (
          <span style={{
            position: 'absolute', top: -2, right: -2,
            width: 6, height: 6, borderRadius: 6, background: c,
            animation: 'dyn-pulse-gold 1.4s infinite ease-in-out',
          }} />
        )}
      </div>
      <div className="mono caps" style={{
        fontSize: 7.5, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.16em',
      }}>{m.short}</div>
      <div style={{
        height: 3, marginTop: 5, borderRadius: 2,
        background: 'rgba(255,255,255,0.10)', overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct * 100}%`, height: '100%',
          background: c, boxShadow: `0 0 6px ${withAlpha(c, 0.7)}`,
          transition: 'width .4s ease',
        }} />
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// VetroStatsMenu — modal showing all stats + info
// ─────────────────────────────────────────────────────────────
function VetroStatsMenu({ open, onClose, family, generation, age, year, heir, stats, motto }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 50,
      background: 'rgba(10,11,20,0.72)',
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      padding: '0 12px 46px', animation: 'dyn-fade-in .3s ease',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', maxHeight: '92%', overflow: 'auto',
        borderRadius: 22,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
        backdropFilter: 'blur(24px) saturate(1.2)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.2)',
        border: '1px solid rgba(255,255,255,0.20)',
        padding: '20px 18px 22px',
        color: '#fff', fontFamily: DYN_T.fUi,
        boxShadow: '0 -20px 60px rgba(0,0,0,0.6)',
      }}>
        {/* handle */}
        <div style={{
          width: 36, height: 4, borderRadius: 4,
          background: 'rgba(255,255,255,0.3)', margin: '0 auto 14px',
        }}/>

        {/* family + close */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div className="mono caps" style={{ fontSize: 8.5, color: '#C9A86A', letterSpacing: '0.28em', marginBottom: 4 }}>
              CASATA · GEN {toRoman(generation)}
            </div>
            <div className="serif" style={{ fontSize: 24, fontWeight: 500, letterSpacing: -0.3 }}>{family}</div>
            {motto && (
              <div className="serif" style={{ fontSize: 12, fontStyle: 'italic', color: 'rgba(201,168,106,0.7)', marginTop: 3 }}>
                « {motto} »
              </div>
            )}
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 16,
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)',
            color: '#fff', fontSize: 16, lineHeight: 1, cursor: 'pointer',
          }}>×</button>
        </div>

        {/* age/year strip */}
        <div style={{
          display: 'flex', gap: 8, marginBottom: 18,
        }}>
          <MenuMeta label="ETÀ" value={age} suffix="anni" />
          <MenuMeta label="ANNO" value={year} suffix="d.C." />
          <MenuMeta label="EREDE" value={heir ? '✓' : '✕'} suffix={heir ? 'attivo' : 'assente'} accent={heir ? '#8FB48A' : '#D97757'} />
        </div>

        {/* stat detail panels */}
        <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.24em', marginBottom: 8 }}>
          STATO ATTUALE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {['mind','wealth','rep','skill'].map(k => {
            const m = STAT_META[k];
            const pct = Math.max(0, Math.min(1, stats[k] / m.max));
            return (
              <div key={k} style={{
                padding: '12px 14px', borderRadius: 14,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.10)',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 19,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `radial-gradient(circle, ${withAlpha(m.color, 0.25)}, transparent 75%)`,
                  border: `1px solid ${withAlpha(m.color, 0.35)}`,
                }}>{STAT_ICONS[k](m.color)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.18em' }}>
                    {m.label}
                  </div>
                  {k === 'wealth' && (
                    <div className="serif" style={{ fontSize: 13, fontStyle: 'italic', color: '#C9A86A', marginTop: 2 }}>
                      Classe · {socialClass(stats[k])}
                    </div>
                  )}
                  <div style={{
                    height: 4, marginTop: 6, borderRadius: 2,
                    background: 'rgba(255,255,255,0.08)', overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${pct * 100}%`, height: '100%', background: m.color,
                      boxShadow: `0 0 6px ${withAlpha(m.color, 0.6)}`,
                    }} />
                  </div>
                </div>
                <div className="mono" style={{ fontSize: 18, color: '#fff', fontWeight: 500, minWidth: 40, textAlign: 'right' }}>
                  {stats[k]}<span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>/{m.max}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* nav rows */}
        <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.24em', margin: '20px 0 8px' }}>
          NAVIGAZIONE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { label: 'Archivio dinastico', sub: '3 generazioni · 7 eredi' },
            { label: 'Registro eventi', sub: 'Ultimi 12 accadimenti' },
            { label: 'Impostazioni', sub: 'Audio · Lingua · Backup' },
          ].map(r => (
            <button key={r.label} style={{
              padding: '12px 14px', borderRadius: 12,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.10)',
              color: '#fff', textAlign: 'left', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div className="serif" style={{ fontSize: 15, fontWeight: 500 }}>{r.label}</div>
                <div className="mono caps" style={{ fontSize: 7.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.16em', marginTop: 2 }}>
                  {r.sub}
                </div>
              </div>
              <span className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuMeta({ label, value, suffix, accent = '#fff' }) {
  return (
    <div style={{
      flex: 1, padding: '10px 12px', borderRadius: 12,
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.10)',
      textAlign: 'center',
    }}>
      <div className="mono caps" style={{ fontSize: 7.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.18em', marginBottom: 3 }}>
        {label}
      </div>
      <div style={{ fontSize: 18, fontWeight: 600, color: accent, lineHeight: 1 }}>{value}</div>
      <div className="mono caps" style={{ fontSize: 7, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.18em', marginTop: 3 }}>
        {suffix}
      </div>
    </div>
  );
}


function GameVetro({ deck = _DECK, family = 'Marchetti', age = 34, year = 2026,
  generation = 3, heir = true, motto = 'Tempus pecunia est',
  stats: initStats = { mind: 6, wealth: 38, rep: 7, skill: 5 } }) {
  const [idx, setIdx] = React.useState(0);
  const [stats, setStats] = React.useState(initStats);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const scenario = deck[idx % deck.length];
  const next = deck[(idx + 1) % deck.length];

  const onCommit = (dir) => {
    setIdx(i => i + 1);
    const choice = dir === 'left' ? scenario.choiceA : scenario.choiceB;
    const map = { up:1, upup:2, down:-1, downdown:-2, flat:0, unknown:0, plus:0 };
    setStats(s => {
      const n = { ...s };
      for (const e of choice.effects || []) {
        if (!(e.stat in n)) continue;
        const d = map[e.dir] ?? 0;
        const scale = e.stat === 'wealth' ? 8 : 1;
        n[e.stat] = Math.max(0, Math.min(e.stat === 'wealth' ? 100 : 10, n[e.stat] + d * scale));
      }
      return n;
    });
  };

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: '#0A0B14',
      fontFamily: DYN_T.fUi, color: '#fff',
    }}>
      {/* ambient bg blobs */}
      <div style={{
        position: 'absolute', width: 380, height: 380, borderRadius: 190,
        top: -100, left: -120,
        background: 'radial-gradient(circle, rgba(217,119,87,0.42), transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', width: 320, height: 320, borderRadius: 160,
        bottom: -80, right: -100,
        background: 'radial-gradient(circle, rgba(123,160,196,0.42), transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', width: 280, height: 280, borderRadius: 140,
        top: 320, left: 100,
        background: 'radial-gradient(circle, rgba(201,168,106,0.28), transparent 70%)',
        filter: 'blur(50px)',
      }} />

      <div style={{ height: 54 }} />

      {/* glass header — family + gen + social class | heir */}
      <div style={{
        margin: '0 14px', padding: '10px 14px',
        borderRadius: 16, position: 'relative',
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.12)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3, color: '#fff' }}>{family}</span>
            <span className="mono caps" style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.22em' }}>
              GEN {toRoman(generation)}
            </span>
          </div>
          <div className="serif" style={{
            fontSize: 11.5, color: '#C9A86A', fontStyle: 'italic', marginTop: 1,
            letterSpacing: 0.2,
          }}>
            {socialClass(stats.wealth).toLowerCase()}
          </div>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '5px 9px', borderRadius: 100,
          background: heir ? 'rgba(143,180,138,0.12)' : 'rgba(217,119,87,0.12)',
          border: `1px solid ${heir ? 'rgba(143,180,138,0.35)' : 'rgba(217,119,87,0.35)'}`,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: 6,
            background: heir ? '#8FB48A' : '#D97757',
            boxShadow: `0 0 8px ${heir ? '#8FB48A' : '#D97757'}`,
          }}/>
          <span className="mono caps" style={{
            fontSize: 8.5, color: heir ? '#B8DAB3' : '#F1B098', letterSpacing: '0.18em',
          }}>{heir ? 'EREDE' : 'NO EREDE'}</span>
        </div>
      </div>

      {/* stats — icons, no numbers */}
      <div style={{
        margin: '10px 14px 0', padding: 6,
        borderRadius: 16,
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.10)',
        display: 'flex', gap: 4,
      }}>
        {['mind','wealth','rep','skill'].map(k => (
          <VetroStat key={k} kind={k} value={stats[k]} />
        ))}
      </div>

      {/* narrative — description above the card */}
      <div style={{ padding: '16px 22px 12px', textAlign: 'center' }}>
        <div className="mono caps" style={{
          fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.32em', marginBottom: 8,
        }}>{scenario.speaker}</div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 15.5, lineHeight: 1.4, color: '#fff',
          textWrap: 'pretty',
        }}>« {scenario.narrative} »</div>
      </div>

      {/* card */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <SwipeCard scenario={{...scenario, next}} Card={VetroCard}
          onCommit={onCommit} size={{ w: 290, h: 380 }} />
      </div>

      {/* footer: age + year + menu button */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 38,
        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8,
      }}>
        <div style={{
          padding: '8px 14px', borderRadius: 100,
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.14)',
          display: 'flex', alignItems: 'baseline', gap: 10,
        }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: '#fff' }}>{age}</span>
          <span className="mono caps" style={{ fontSize: 8, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.2em' }}>anni</span>
          <span style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.2)' }}/>
          <span className="mono" style={{ fontSize: 13, color: '#C9A86A', letterSpacing: 0.4 }}>{year}</span>
          <span className="mono caps" style={{ fontSize: 8, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.2em' }}>d.C.</span>
        </div>
        {/* menu button */}
        <button onClick={() => setMenuOpen(true)} style={{
          width: 38, height: 38, borderRadius: 19,
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', padding: 0,
        }}>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round">
            <line x1="0" y1="1" x2="14" y2="1" />
            <line x1="0" y1="5" x2="14" y2="5" />
            <line x1="0" y1="9" x2="14" y2="9" />
          </svg>
        </button>
      </div>

      <VetroStatsMenu
        open={menuOpen} onClose={() => setMenuOpen(false)}
        family={family} generation={generation} age={age} year={year}
        heir={heir} stats={stats} motto={motto}
      />
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// Shared overlay rendering — themed per variant
// ─────────────────────────────────────────────────────────────
function ChoiceTextOverlay({ side, choice, opacity, variant = 'noir' }) {
  const palettes = {
    noir:      { left: '#D27272', right: '#8FB48A', bg: 'rgba(10,11,14,0.7)' },
    manifesto: { left: '#0A0A0A', right: '#0A0A0A', bg: '#F4F1EA' },
    banconota: { left: '#7A1F1A', right: '#3A5A2E', bg: '#E8DDB8' },
    dossier:   { left: '#A03A3A', right: '#3A6A4A', bg: 'rgba(217,205,168,0.95)' },
    vetro:     { left: '#FFB8B8', right: '#B8E8C8', bg: 'rgba(10,11,20,0.65)' },
  };
  const p = palettes[variant];
  const color = side === 'left' ? p.left : p.right;
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none', opacity,
      transition: 'opacity .12s',
      background: side === 'left'
        ? `linear-gradient(90deg, ${withAlpha(color, 0.4 * opacity)} 0%, transparent 60%)`
        : `linear-gradient(270deg, ${withAlpha(color, 0.4 * opacity)} 0%, transparent 60%)`,
    }}>
      <div style={{
        position: 'absolute',
        top: 32, [side === 'left' ? 'left' : 'right']: 18,
        transform: side === 'left' ? 'rotate(-10deg)' : 'rotate(10deg)',
        padding: '10px 16px',
        border: `2px solid ${color}`,
        color, background: p.bg,
        textAlign: 'center', maxWidth: 200,
        boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
      }}>
        <div className="mono caps" style={{
          fontSize: 8, letterSpacing: '0.32em', opacity: 0.85, marginBottom: 5,
        }}>
          {side === 'left' ? '◂ RIFIUTI' : 'ACCETTI ▸'}
        </div>
        <div className="serif" style={{
          fontSize: 18, fontWeight: 600, lineHeight: 1.05, letterSpacing: -0.2,
        }}>{choice.label}</div>
      </div>
    </div>
  );
}

function withAlpha(hex, alpha) {
  // accept #RRGGBB; produce rgba
  if (hex.startsWith('#') && hex.length === 7) {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${alpha})`;
  }
  return hex;
}

Object.assign(window, {
  GameManifesto, GameBanconota, GameDossier, GameVetro,
  ManifestoCard, BanconotaCard, DossierCard, VetroCard,
});
