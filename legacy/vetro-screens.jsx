// vetro-screens.jsx — all narrative screens reskinned in the Vetro language.
/* global DYN_T STAT_META STAT_ICONS socialClass toRoman */

const VT = DYN_T;

// ─────────────────────────────────────────────────────────────
// Shared chrome: ambient blob background
// ─────────────────────────────────────────────────────────────
function VetroBackdrop({ children, mood = 'noir' }) {
  // mood: 'noir' (default), 'crimson' (game over), 'gold' (victory), 'archive'
  const moods = {
    noir: [
      { w: 380, h: 380, x: -120, y: -100, c: 'rgba(217,119,87,0.40)' },
      { w: 320, h: 320, x: 'right:-100', y: 'bottom:-80', c: 'rgba(123,160,196,0.42)' },
      { w: 280, h: 280, x: 100, y: 320, c: 'rgba(201,168,106,0.28)' },
    ],
    crimson: [
      { w: 420, h: 420, x: -150, y: -120, c: 'rgba(160,58,58,0.45)' },
      { w: 320, h: 320, x: 'right:-100', y: 'bottom:-100', c: 'rgba(58,32,32,0.55)' },
      { w: 240, h: 240, x: 80, y: 400, c: 'rgba(210,114,114,0.18)' },
    ],
    gold: [
      { w: 400, h: 400, x: -100, y: -120, c: 'rgba(201,168,106,0.55)' },
      { w: 320, h: 320, x: 'right:-80', y: 'bottom:-80', c: 'rgba(230,200,134,0.40)' },
      { w: 260, h: 260, x: 120, y: 380, c: 'rgba(255,220,160,0.18)' },
    ],
    archive: [
      { w: 380, h: 380, x: -120, y: -80, c: 'rgba(123,160,196,0.30)' },
      { w: 320, h: 320, x: 'right:-100', y: 'bottom:-80', c: 'rgba(143,180,138,0.28)' },
      { w: 260, h: 260, x: 80, y: 460, c: 'rgba(201,168,106,0.20)' },
    ],
  };
  const blobs = moods[mood] || moods.noir;
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: '#0A0B14',
      fontFamily: VT.fUi, color: '#fff',
    }}>
      {blobs.map((b, i) => {
        const style = {
          position: 'absolute', width: b.w, height: b.h, borderRadius: b.w / 2,
          background: `radial-gradient(circle, ${b.c}, transparent 70%)`,
          filter: 'blur(44px)', pointerEvents: 'none',
        };
        if (typeof b.x === 'string') {
          const [side, val] = b.x.split(':'); style[side] = parseInt(val);
        } else style.left = b.x;
        if (typeof b.y === 'string') {
          const [side, val] = b.y.split(':'); style[side] = parseInt(val);
        } else style.top = b.y;
        return <div key={i} style={style} />;
      })}
      {children}
    </div>
  );
}

// Reusable glass surfaces
function GlassPanel({ children, padding = '14px 16px', style = {}, accent }) {
  return (
    <div style={{
      borderRadius: 18,
      background: 'rgba(255,255,255,0.06)',
      backdropFilter: 'blur(14px) saturate(1.1)',
      WebkitBackdropFilter: 'blur(14px) saturate(1.1)',
      border: `1px solid ${accent ? `rgba(${accent},0.32)` : 'rgba(255,255,255,0.12)'}`,
      padding, position: 'relative', overflow: 'hidden',
      ...style,
    }}>{children}</div>
  );
}

function GlassButton({ children, primary = false, sub, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', padding: '14px 16px',
      borderRadius: 16,
      background: primary
        ? 'linear-gradient(180deg, rgba(201,168,106,0.95), rgba(201,168,106,0.75))'
        : 'rgba(255,255,255,0.06)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      border: `1px solid ${primary ? 'rgba(201,168,106,0.7)' : 'rgba(255,255,255,0.16)'}`,
      color: primary ? '#0A0B14' : '#fff',
      cursor: 'pointer', textAlign: 'left',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      boxShadow: primary
        ? '0 8px 28px rgba(201,168,106,0.35), inset 0 1px 0 rgba(255,255,255,0.4)'
        : 'inset 0 1px 0 rgba(255,255,255,0.12)',
      fontFamily: VT.fUi,
      ...style,
    }}>
      <div>
        <div className="serif" style={{
          fontSize: 17, fontWeight: 500, lineHeight: 1,
          color: primary ? '#0A0B14' : '#fff',
        }}>{children}</div>
        {sub && (
          <div className="mono caps" style={{
            fontSize: 8.5,
            color: primary ? 'rgba(10,11,20,0.62)' : 'rgba(255,255,255,0.55)',
            letterSpacing: '0.22em', marginTop: 5,
          }}>{sub}</div>
        )}
      </div>
      <span className="mono" style={{
        fontSize: 14, color: primary ? '#0A0B14' : 'rgba(255,255,255,0.7)',
      }}>→</span>
    </button>
  );
}

// ═════════════════════════════════════════════════════════════
// 1. SPLASH — Vetro
// ═════════════════════════════════════════════════════════════
function StartScreenVetro() {
  return (
    <VetroBackdrop mood="noir">
      <div style={{ height: 54 }} />

      {/* monogram */}
      <div style={{
        margin: '40px auto 0', width: 64, height: 64, borderRadius: 32,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(201,168,106,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 12px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.18)',
        position: 'relative',
      }}>
        <span className="serif" style={{ fontSize: 30, color: '#C9A86A', fontStyle: 'italic', fontWeight: 500, lineHeight: 1 }}>DC</span>
        <span style={{
          position: 'absolute', inset: -5, borderRadius: 38,
          border: '1px solid rgba(255,255,255,0.07)',
        }} />
      </div>

      <div className="mono caps" style={{
        textAlign: 'center', fontSize: 10, color: 'rgba(201,168,106,0.7)',
        letterSpacing: '0.36em', marginTop: 22,
      }}>
        MMXXVI · UN GIOCO DI SUCCESSIONE
      </div>

      {/* title */}
      <div style={{ textAlign: 'center', marginTop: 18, padding: '0 28px' }}>
        <div className="serif" style={{
          fontSize: 60, lineHeight: 0.88, color: '#fff',
          fontWeight: 500, letterSpacing: -1.6,
        }}>
          Dynasty<br/>
          <span style={{ fontStyle: 'italic', color: '#C9A86A' }}>CEO</span>
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 17, color: 'rgba(255,255,255,0.7)',
          marginTop: 22, lineHeight: 1.35, textWrap: 'balance', maxWidth: 300, margin: '22px auto 0',
        }}>
          Costruisci una dinastia.<br/>Consuma una vita alla volta.
        </div>
      </div>

      {/* ornament */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '36px 36px 0', justifyContent: 'center',
      }}>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' }} />
        <span style={{ color: 'rgba(201,168,106,0.6)', fontSize: 8 }}>◆</span>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' }} />
      </div>

      {/* CTAs */}
      <div style={{ padding: '26px 18px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <GlassButton primary sub="INIZIA UNA DINASTIA DA ZERO">Nuova partita</GlassButton>
        <GlassButton sub="CASATA MARCHETTI · GEN III · 34 ANNI">Continua</GlassButton>
        <GlassButton sub="7 DINASTIE · 23 GENERAZIONI">Archivio dinastico</GlassButton>
      </div>

      {/* footer ledger */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 50,
        display: 'flex', justifyContent: 'space-between', padding: '0 24px',
      }}>
        <span className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.22em' }}>
          v 0.4 · BETA
        </span>
        <span className="mono caps" style={{ fontSize: 8.5, color: 'rgba(201,168,106,0.55)', letterSpacing: '0.22em' }}>
          ⏳ TEMPO IN CORSO
        </span>
      </div>
    </VetroBackdrop>
  );
}


// ═════════════════════════════════════════════════════════════
// 2. SUCCESSIONE — Vetro
// ═════════════════════════════════════════════════════════════
function SuccessionScreenVetro({
  predecessor = { name: 'Tomaso Marchetti', age: 71, cause: 'morte naturale', generation: 3 },
  inheritance = { wealth: 64, rep: 8, skills: 7, debts: 2 },
  heir = { name: 'Elena Marchetti', age: 28, generation: 4, born: 1998 },
}) {
  return (
    <VetroBackdrop mood="noir">
      <div style={{ height: 54 }} />
      <div style={{ padding: '22px 22px 0', textAlign: 'center' }}>
        <div className="mono caps" style={{
          fontSize: 10, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.36em', marginBottom: 10,
        }}>
          LA STIRPE CONTINUA
        </div>
        <div className="serif" style={{
          fontSize: 38, lineHeight: 0.92, color: '#fff', fontWeight: 500, letterSpacing: -0.7,
        }}>
          Successione
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13, color: 'rgba(255,255,255,0.55)',
          marginTop: 10, lineHeight: 1.4, textWrap: 'balance', maxWidth: 310, margin: '10px auto 0',
        }}>
          Una vita si conclude. La casata accumula il suo peso.
        </div>
      </div>

      {/* exit panel */}
      <div style={{ padding: '28px 16px 0' }}>
        <GlassPanel padding="16px 18px 16px">
          <div className="mono caps" style={{
            fontSize: 8.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.24em', marginBottom: 8,
          }}>USCITA DEL CAPOSTIPITE</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div className="serif" style={{ fontSize: 21, color: '#fff', fontWeight: 500, letterSpacing: -0.2, lineHeight: 1 }}>
                {predecessor.name}
              </div>
              <div className="mono caps" style={{ fontSize: 9, color: 'rgba(201,168,106,0.6)', letterSpacing: '0.18em', marginTop: 4 }}>
                GEN {toRoman(predecessor.generation)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 24, color: '#fff', fontWeight: 500, lineHeight: 1 }}>{predecessor.age}</div>
              <div className="mono caps" style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.22em', marginTop: 3 }}>ANNI</div>
            </div>
          </div>
          <div style={{
            marginTop: 12, paddingTop: 10,
            borderTop: '1px dashed rgba(255,255,255,0.18)',
          }}>
            <div className="mono caps" style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.22em' }}>
              CAUSA
            </div>
            <div className="serif" style={{
              fontStyle: 'italic', fontSize: 17, color: '#7BA0C4', marginTop: 4, fontWeight: 500,
            }}>{predecessor.cause}</div>
          </div>
        </GlassPanel>
      </div>

      {/* inheritance grid */}
      <div style={{ padding: '18px 16px 0' }}>
        <div className="mono caps" style={{
          fontSize: 8.5, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.26em', marginBottom: 8, paddingLeft: 2,
        }}>CESSIONE PATRIMONIALE</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <InheritGlass label="PATRIMONIO" value={inheritance.wealth} suffix="/100" sub={socialClass(inheritance.wealth)} color="#C9A86A" iconKind="wealth" />
          <InheritGlass label="REPUTAZIONE" value={inheritance.rep} suffix="/10" sub="Cognome noto" color="#D97757" iconKind="rep" />
          <InheritGlass label="SKILLS" value={inheritance.skills} suffix="/10" sub="Affiancamento" color="#8FB48A" iconKind="skill" />
          <InheritGlass label="DEBITI MORALI" value={inheritance.debts} suffix="/10" sub="Scandali aperti" color="#D27272" iconKind="mind" inverse />
        </div>
      </div>

      {/* heir card */}
      <div style={{ padding: '18px 16px 0' }}>
        <GlassPanel accent="201,168,106" padding="16px 18px 16px"
          style={{ background: 'linear-gradient(180deg, rgba(201,168,106,0.10), rgba(201,168,106,0.02))' }}>
          <div className="mono caps" style={{
            fontSize: 9, color: '#C9A86A', letterSpacing: '0.28em', marginBottom: 10,
          }}>NUOVO CAPOSTIPITE</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="serif" style={{ fontSize: 23, color: '#fff', fontWeight: 500, letterSpacing: -0.3, lineHeight: 1 }}>
                {heir.name}
              </div>
              <div className="serif" style={{ fontStyle: 'italic', fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>
                figlia primogenita · nata {heir.born}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 24, color: '#C9A86A', lineHeight: 1, fontWeight: 500 }}>{heir.age}</div>
              <div className="mono caps" style={{ fontSize: 8, color: 'rgba(201,168,106,0.65)', letterSpacing: '0.22em', marginTop: 3 }}>ANNI</div>
            </div>
          </div>
          <div style={{
            marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <span className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.22em' }}>GENERAZIONE</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="mono caps" style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>{toRoman(predecessor.generation)}</span>
              <span className="mono" style={{ color: '#C9A86A', fontSize: 11 }}>→</span>
              <span className="mono caps" style={{ fontSize: 15, color: '#C9A86A', letterSpacing: 0.5, fontWeight: 600 }}>{toRoman(heir.generation)}</span>
            </div>
          </div>
        </GlassPanel>
      </div>

      {/* CTA */}
      <div style={{ padding: '20px 16px 0' }}>
        <GlassButton primary sub="ASSUMI IL CONTROLLO DELLA CASATA">Continua con l'erede</GlassButton>
      </div>
    </VetroBackdrop>
  );
}

function InheritGlass({ label, value, suffix, sub, color, iconKind, inverse }) {
  return (
    <div style={{
      padding: '12px 12px 14px', borderRadius: 14,
      background: 'rgba(255,255,255,0.05)',
      border: `1px solid ${inverse ? 'rgba(210,114,114,0.32)' : 'rgba(255,255,255,0.10)'}`,
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 8, right: 8, opacity: 0.4,
        width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {React.cloneElement(STAT_ICONS[iconKind](color), { width: 14, height: 14 })}
      </div>
      <div className="mono caps" style={{
        fontSize: 8, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.18em', marginBottom: 6,
      }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span className="mono" style={{ fontSize: 24, color, lineHeight: 1, fontWeight: 500 }}>{value}</span>
        <span className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{suffix}</span>
      </div>
      {sub && (
        <div className="mono caps" style={{
          fontSize: 7.5, color: 'rgba(255,255,255,0.45)', marginTop: 6, letterSpacing: '0.14em',
        }}>{sub}</div>
      )}
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// 3. GAME OVER — Vetro
// ═════════════════════════════════════════════════════════════
function GameOverScreenVetro({
  generations = 4,
  maxWealth = 71,
  maxRep = 9,
  cause = "nessun erede vivente",
  causeDetail = "L'ultimo Marchetti è morto solo nel suo attico, senza figli, senza testimoni. La casata si estingue.",
}) {
  return (
    <VetroBackdrop mood="crimson">
      <div style={{ height: 54 }} />

      <div style={{ padding: '40px 28px 0', textAlign: 'center' }}>
        <div className="mono caps" style={{
          fontSize: 10, color: 'rgba(210,114,114,0.85)', letterSpacing: '0.42em', marginBottom: 22,
        }}>
          ✕ — STIRPE ESTINTA — ✕
        </div>
        <div className="serif" style={{
          fontSize: 58, lineHeight: 0.88, color: '#fff', fontStyle: 'italic',
          fontWeight: 400, letterSpacing: -1,
        }}>
          finis<br/>familiae
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.65)',
          marginTop: 24, lineHeight: 1.45, textWrap: 'balance',
          maxWidth: 310, marginLeft: 'auto', marginRight: 'auto',
        }}>{causeDetail}</div>
      </div>

      {/* ledger glass */}
      <div style={{ padding: '34px 16px 0' }}>
        <GlassPanel padding="6px 16px">
          <LedgerRowV label="GENERAZIONI RAGGIUNTE" value={generations} suffix="generazioni" />
          <LedgerRowV label="PATRIMONIO MASSIMO" value={maxWealth} suffix={`/100 · ${socialClass(maxWealth)}`} color="#C9A86A" />
          <LedgerRowV label="REPUTAZIONE MASSIMA" value={maxRep} suffix="/10" color="#D97757" />
          <LedgerRowV label="CAUSA DELL'ESTINZIONE" italic value={cause} color="#D27272" last />
        </GlassPanel>
      </div>

      {/* epitaph */}
      <div style={{ padding: '22px 28px 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span style={{ width: 30, height: 1, background: 'rgba(255,255,255,0.15)' }} />
          <span style={{ color: 'rgba(201,168,106,0.55)', fontSize: 8 }}>†</span>
          <span style={{ width: 30, height: 1, background: 'rgba(255,255,255,0.15)' }} />
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13, color: 'rgba(201,168,106,0.65)', lineHeight: 1.5,
        }}>
          « Qui giace una casata che credette<br/>di poter comprare anche il tempo. »
        </div>
      </div>

      {/* CTAs */}
      <div style={{ padding: '30px 16px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <GlassButton primary sub="RICOMINCIA DA UN NUOVO COGNOME">Nuova dinastia</GlassButton>
        <GlassButton sub="ARCHIVIA QUESTA CASATA">Archivio</GlassButton>
      </div>
    </VetroBackdrop>
  );
}

function LedgerRowV({ label, value, suffix, italic, color = '#fff', last }) {
  return (
    <div style={{
      padding: '12px 0',
      borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.10)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12,
    }}>
      <span className="mono caps" style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.2em' }}>
        {label}
      </span>
      <span className={italic ? 'serif' : 'mono'} style={{
        fontSize: italic ? 15 : 16, color,
        fontStyle: italic ? 'italic' : 'normal', textAlign: 'right',
        fontWeight: italic ? 500 : 500,
      }}>
        {value}{suffix && <span style={{ color: 'rgba(255,255,255,0.4)', marginLeft: 4, fontSize: 10 }}>{suffix}</span>}
      </span>
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// 4. VICTORY — Vetro
// ═════════════════════════════════════════════════════════════
function VictoryScreenVetro({
  family = 'Marchetti', generation = 6,
  wealth = 100, rep = 10, heirs = 3, yearsActive = 184,
}) {
  return (
    <VetroBackdrop mood="gold">
      <div style={{ height: 54 }} />

      <div style={{ padding: '34px 26px 0', textAlign: 'center', position: 'relative' }}>
        <div style={{ width: 1, height: 26, background: 'rgba(201,168,106,0.85)', margin: '0 auto 14px' }} />
        <div className="mono caps" style={{
          fontSize: 10, color: '#C9A86A', letterSpacing: '0.48em', marginBottom: 16,
        }}>APOTEOSI</div>
        <div className="serif" style={{
          fontSize: 50, lineHeight: 0.9, color: '#FFE9BC', fontStyle: 'italic',
          fontWeight: 500, letterSpacing: -0.8, textShadow: '0 0 24px rgba(201,168,106,0.4)',
        }}>la casata<br/>è eterna</div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.7)',
          marginTop: 22, lineHeight: 1.45, textWrap: 'balance',
          maxWidth: 300, marginLeft: 'auto', marginRight: 'auto',
        }}>
          La famiglia <span style={{ color: '#C9A86A', fontStyle: 'normal' }} className="serif">{family}</span> ha raggiunto un potere che nessuna istituzione può più contenere.
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 12, color: 'rgba(201,168,106,0.55)',
          marginTop: 12, maxWidth: 280, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.4,
        }}>— e qualcosa, in questa vittoria,<br/>assomiglia a una condanna.</div>
      </div>

      {/* victory grid */}
      <div style={{ padding: '24px 16px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <VictoryGlassCell label="PATRIMONIO" value={wealth} suffix="/100" sub="MASSIMO STORICO" />
          <VictoryGlassCell label="REPUTAZIONE" value={rep} suffix="/10" sub="LEGGENDA" />
          <VictoryGlassCell label="GENERAZIONI" value={generation} suffix="" sub={`${yearsActive} ANNI DI DOMINIO`} />
          <VictoryGlassCell label="EREDI VIVENTI" value={heirs} suffix="" sub="CONTINUITÀ ASSICURATA" />
        </div>
      </div>

      {/* motto */}
      <div style={{ padding: '22px 22px 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <span style={{ width: 24, height: 1, background: 'rgba(201,168,106,0.5)' }} />
          <span style={{ color: '#C9A86A', fontSize: 9 }}>◆ ◆ ◆</span>
          <span style={{ width: 24, height: 1, background: 'rgba(201,168,106,0.5)' }} />
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: '#C9A86A', lineHeight: 1.5,
        }}>
          « Tempus pecunia est. »<br/>
          <span style={{ color: 'rgba(201,168,106,0.55)', fontSize: 11 }}>motto della casata</span>
        </div>
      </div>

      {/* CTAs */}
      <div style={{ padding: '24px 16px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <GlassButton primary sub="VEDI DOVE PORTA L'ECCESSO">Continua a regnare</GlassButton>
        <GlassButton sub="ENTRA NELL'ARCHIVIO DINASTICO">Archivio</GlassButton>
      </div>
    </VetroBackdrop>
  );
}

function VictoryGlassCell({ label, value, suffix, sub }) {
  return (
    <div style={{
      padding: '14px 14px 16px',
      borderRadius: 14,
      background: 'linear-gradient(180deg, rgba(201,168,106,0.16), rgba(201,168,106,0.04))',
      border: '1px solid rgba(201,168,106,0.4)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      textAlign: 'left',
    }}>
      <div className="mono caps" style={{
        fontSize: 8, color: '#C9A86A', letterSpacing: '0.22em', marginBottom: 8,
      }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span className="serif" style={{ fontSize: 32, color: '#FFE9BC', lineHeight: 1, fontWeight: 500 }}>{value}</span>
        {suffix && <span className="mono" style={{ fontSize: 11, color: 'rgba(201,168,106,0.7)' }}>{suffix}</span>}
      </div>
      {sub && (
        <div className="mono caps" style={{
          fontSize: 7.5, color: 'rgba(255,255,255,0.45)', marginTop: 8, letterSpacing: '0.16em',
        }}>{sub}</div>
      )}
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// 5. DYNASTY ARCHIVE — Vetro
// ═════════════════════════════════════════════════════════════
const ARCHIVE_DATA_V = [
  {
    gen: 1, name: 'Aurelio Marchetti', dates: '1962 — 2024', age: 62, wealth: 24,
    cause: 'morte naturale', isLiving: false,
    events: [
      { age: 24, kind: 'laurea',  text: 'Laurea in ingegneria · Politecnico' },
      { age: 31, kind: 'startup', text: 'Fonda Marchetti & Figli S.r.l.' },
      { age: 38, kind: 'birth',   text: 'Nasce Tomaso, primogenito' },
      { age: 54, kind: 'classe',  text: 'Salita a PICCOLA BORGHESIA' },
    ],
  },
  {
    gen: 2, name: 'Tomaso Marchetti', dates: '2000 — 2071', age: 71, wealth: 64,
    cause: 'morte naturale', isLiving: false,
    events: [
      { age: 29, kind: 'exit',     text: 'Exit di Marchetti S.r.l. · 14M' },
      { age: 33, kind: 'startup',  text: 'Co-founder · Velario Ventures' },
      { age: 41, kind: 'scandalo', text: 'Indagato per evasione, archiviato' },
      { age: 47, kind: 'birth',    text: 'Nasce Elena' },
      { age: 58, kind: 'classe',   text: 'Salita a ALTA BORGHESIA' },
    ],
  },
  {
    gen: 3, name: 'Elena Marchetti', dates: '2047 — vivente', age: 28, wealth: 38,
    cause: null, isLiving: true,
    events: [
      { age: 24, kind: 'laurea',  text: 'MBA · INSEAD' },
      { age: 27, kind: 'startup', text: 'Founder · Ostro Labs' },
    ],
  },
];

const EVENT_COLORS = {
  laurea: '#8FB48A', startup: '#C9A86A', birth: '#8FB48A',
  exit: '#C9A86A', scandalo: '#D97757', classe: '#C9A86A',
  bust: '#D27272', morte: '#D27272',
};

function DynastyArchiveVetro() {
  return (
    <VetroBackdrop mood="archive">
      <div style={{ height: 54 }} />

      {/* header */}
      <div style={{ padding: '14px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 10 }}>
          <div>
            <div className="mono caps" style={{
              fontSize: 9, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.28em', marginBottom: 4,
            }}>ARCHIVIO DINASTICO</div>
            <div className="serif" style={{
              fontSize: 26, lineHeight: 0.95, color: '#fff', fontWeight: 500, letterSpacing: -0.4,
            }}>Casata Marchetti</div>
            <div className="serif" style={{
              fontStyle: 'italic', fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4,
            }}>1962 — presente · 64 anni di durata</div>
          </div>
          <button style={{
            padding: '6px 10px', borderRadius: 100,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)',
            color: '#fff', cursor: 'pointer',
          }}>
            <span className="mono caps" style={{ fontSize: 8, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.16em' }}>FILTRA</span>
          </button>
        </div>
      </div>

      {/* summary chips */}
      <div style={{
        margin: '12px 16px 0', padding: 4,
        borderRadius: 14,
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.10)',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4,
      }}>
        {[
          { v: '3', l: 'GEN' },
          { v: '7', l: 'EREDI' },
          { v: '2', l: 'EXIT' },
          { v: '1', l: 'SCAND.' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: '8px 4px', textAlign: 'center',
            borderRadius: 10, background: 'rgba(255,255,255,0.02)',
          }}>
            <div className="mono" style={{ fontSize: 16, color: '#C9A86A', fontWeight: 600 }}>{s.v}</div>
            <div className="mono caps" style={{ fontSize: 7, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.18em', marginTop: 3 }}>
              {s.l}
            </div>
          </div>
        ))}
      </div>

      {/* timeline */}
      <div style={{ padding: '14px 0 24px', position: 'relative' }}>
        {/* spine */}
        <div style={{
          position: 'absolute', top: 18, bottom: 24, left: 36,
          width: 1,
          background: 'linear-gradient(180deg, transparent, rgba(201,168,106,0.45) 8%, rgba(201,168,106,0.45) 92%, transparent)',
        }} />
        {ARCHIVE_DATA_V.map((g) => <GenerationGlass key={g.gen} g={g} />)}
      </div>
    </VetroBackdrop>
  );
}

function GenerationGlass({ g }) {
  return (
    <div style={{ padding: '0 16px 18px', position: 'relative' }}>
      {/* node */}
      <div style={{
        position: 'absolute', left: 30, top: 14,
        width: 12, height: 12, transform: 'rotate(45deg)',
        border: `1px solid ${g.isLiving ? '#8FB48A' : '#C9A86A'}`,
        background: '#0A0B14',
      }}>
        <span style={{
          position: 'absolute', inset: 2,
          background: g.isLiving ? '#8FB48A' : '#C9A86A',
          boxShadow: g.isLiving ? '0 0 8px #8FB48A' : 'none',
          animation: g.isLiving ? 'dyn-pulse-gold 2s ease-in-out infinite' : 'none',
        }} />
      </div>
      <div style={{ paddingLeft: 42 }}>
        <GlassPanel padding="12px 14px 4px" accent={g.isLiving ? '143,180,138' : '255,255,255,0.18'.split(',').slice(0,3).join(',')}>
          <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.24em' }}>
            GENERAZIONE {toRoman(g.gen)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
            <div className="serif" style={{ fontSize: 18, color: '#fff', fontWeight: 500, letterSpacing: -0.2 }}>
              {g.name}
            </div>
            <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>
              {g.dates}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 8, marginBottom: 8 }}>
            <ArchiveChip color="#C9A86A">PATR. {g.wealth}</ArchiveChip>
            {g.isLiving
              ? <ArchiveChip color="#8FB48A">VIVENTE</ArchiveChip>
              : <ArchiveChip color="rgba(255,255,255,0.5)">† {g.age}A</ArchiveChip>}
          </div>
          <div style={{ borderTop: '1px dashed rgba(255,255,255,0.10)', paddingTop: 4 }}>
            {g.events.map((e, i) => (
              <ArchiveEventGlass key={i} event={e} last={i === g.events.length - 1} />
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

function ArchiveChip({ color, children }) {
  return (
    <span className="mono caps" style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '3px 8px', borderRadius: 100,
      background: 'rgba(255,255,255,0.06)',
      border: `1px solid ${color === 'rgba(255,255,255,0.5)' ? 'rgba(255,255,255,0.18)' : `${color}55`}`,
      color, fontSize: 8.5, letterSpacing: '0.14em', lineHeight: 1.2,
    }}>{children}</span>
  );
}

function ArchiveEventGlass({ event, last }) {
  const c = EVENT_COLORS[event.kind] || 'rgba(255,255,255,0.6)';
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', gap: 10,
      padding: '7px 0', borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.06)',
    }}>
      <span className="mono" style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.45)', width: 26, flexShrink: 0 }}>
        {event.age}a
      </span>
      <span style={{
        width: 5, height: 5, background: c, borderRadius: 5, flexShrink: 0,
        boxShadow: `0 0 4px ${c}80`,
      }} />
      <span style={{ fontSize: 12, color: '#fff', flex: 1, lineHeight: 1.3 }}>
        {event.text}
      </span>
    </div>
  );
}


Object.assign(window, {
  StartScreenVetro, SuccessionScreenVetro, GameOverScreenVetro,
  VictoryScreenVetro, DynastyArchiveVetro,
  VetroBackdrop, GlassPanel, GlassButton,
});
