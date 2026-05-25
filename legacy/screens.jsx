// screens.jsx — Dynasty CEO — all six screens
/* global AppShell DynastyHeader StatBar EventCard ChoiceButton EventLog ScreenChrome StatusBadge HeirBadge DYN_T socialClass toRoman */

const T = DYN_T;

// ═════════════════════════════════════════════════════════════
// 1. START SCREEN
// ═════════════════════════════════════════════════════════════
function StartScreen() {
  return (
    <AppShell>
      {/* status-bar safe area */}
      <div style={{ height: 54 }} />

      {/* hero */}
      <div style={{
        padding: '60px 28px 0', display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center', position: 'relative',
      }}>
        {/* monogram */}
        <div style={{
          width: 56, height: 56, borderRadius: 28,
          border: `1px solid ${T.goldDim}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 30, position: 'relative',
        }}>
          <span className="serif" style={{ fontSize: 28, color: T.gold, fontStyle: 'italic', fontWeight: 500, lineHeight: 1 }}>DC</span>
          <span style={{ position: 'absolute', inset: -4, border: `1px solid ${T.hairline}`, borderRadius: 32 }} />
        </div>

        <div className="mono caps" style={{ fontSize: 10, color: T.goldDim, letterSpacing: '0.32em', marginBottom: 18 }}>
          MMXXVI · UN GIOCO DI SUCCESSIONE
        </div>

        <div className="serif" style={{
          fontSize: 56, lineHeight: 0.9, color: T.ink, fontWeight: 500, letterSpacing: -1.4,
        }}>
          Dynasty
          <br />
          <span style={{ fontStyle: 'italic', color: T.gold }}>CEO</span>
        </div>

        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 16, color: T.inkDim,
          marginTop: 20, lineHeight: 1.35, maxWidth: 280, textWrap: 'balance',
        }}>
          Costruisci una dinastia.<br />Consuma una vita alla volta.
        </div>
      </div>

      {/* hairline divider with ornament */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '40px 36px 0',
      }}>
        <div style={{ flex: 1, height: 1, background: T.hairline }} />
        <span style={{ color: T.goldDim, fontSize: 8 }}>◆</span>
        <div style={{ flex: 1, height: 1, background: T.hairline }} />
      </div>

      {/* CTAs */}
      <div style={{ padding: '28px 22px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryCTA label="Nuova partita" caption="Inizia una dinastia da zero" primary />
        <PrimaryCTA label="Continua" caption="Casata Marchetti · Gen III · 34 anni" />
        <PrimaryCTA label="Archivio dinastico" caption="7 dinastie · 23 generazioni" />
      </div>

      {/* footer ledger */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 46,
        display: 'flex', justifyContent: 'space-between',
        padding: '0 24px',
      }}>
        <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.22em' }}>
          v 0.4 · BETA
        </div>
        <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.22em' }}>
          ⏳ TEMPO IN CORSO
        </div>
      </div>
    </AppShell>
  );
}

function PrimaryCTA({ label, caption, primary }) {
  return (
    <button style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 16px',
      background: primary ? T.gold : T.surface1,
      border: `1px solid ${primary ? T.gold : T.hairline2}`,
      borderRadius: 4,
      textAlign: 'left', position: 'relative',
    }}>
      <div>
        <div className="serif" style={{
          fontSize: 18, lineHeight: 1, color: primary ? T.bgDeep : T.ink, fontWeight: 500,
        }}>{label}</div>
        {caption && (
          <div className="mono caps" style={{
            fontSize: 8.5, color: primary ? 'rgba(10,11,14,0.65)' : T.inkFaint,
            letterSpacing: '0.18em', marginTop: 5,
          }}>{caption}</div>
        )}
      </div>
      <span className="mono" style={{ fontSize: 14, color: primary ? T.bgDeep : T.inkFaint }}>→</span>
    </button>
  );
}


// ═════════════════════════════════════════════════════════════
// 2. MAIN GAME SCREEN
// ═════════════════════════════════════════════════════════════
function GameScreen({
  family = 'Marchetti',
  motto = 'Tempus pecunia est',
  generation = 3,
  age = 34,
  heir = true,
  stats = { mind: 6, wealth: 38, rep: 7, skill: 5 },
  card,
  log = [],
}) {
  card = card || {
    title: 'La prima startup',
    body: 'Hai trovato un problema reale. Puoi trasformarlo in un prodotto o restare sul percorso sicuro. La finestra non resterà aperta a lungo.',
    tags: [
      { label: 'STARTUP',     tone: 'gold' },
      { label: 'CRISI',       tone: 'ember' },
      { label: 'REPUTAZIONE', tone: 'neutral' },
    ],
    risk: 2,
    timeCost: '2 ANNI',
    deckIndex: 47, deckCount: 312,
    choiceA: {
      label: 'Fondala',
      effects: [
        { stat: 'wealth', dir: 'unknown' },
        { stat: 'rep',    dir: 'up' },
        { stat: 'mind',   dir: 'downdown' },
        { stat: 'risk',   dir: 'warnwarn' },
        { stat: 'time',   dir: 'hourhour' },
      ],
    },
    choiceB: {
      label: 'Rimanda',
      effects: [
        { stat: 'skill', dir: 'up' },
        { stat: 'mind',  dir: 'up' },
        { stat: 'time',  dir: 'hour' },
      ],
    },
  };

  return (
    <AppShell>
      <div style={{ height: 54 }} />
      <DynastyHeader family={family} motto={motto} generation={generation} age={age} heir={heir} />

      {/* stat block */}
      <div style={{
        padding: '12px 16px 14px',
        borderBottom: `1px solid ${T.hairline}`,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px',
      }}>
        <StatBar kind="mind"   value={stats.mind} />
        <StatBar kind="rep"    value={stats.rep} />
        <div style={{ gridColumn: '1 / -1' }}>
          <StatBar kind="wealth" value={stats.wealth} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <StatBar kind="skill" value={stats.skill} />
        </div>
      </div>

      {/* card */}
      <div style={{ padding: '14px 16px 10px' }}>
        <EventCard
          title={card.title} body={card.body}
          tags={card.tags} risk={card.risk}
          timeCost={card.timeCost}
          deckIndex={card.deckIndex} deckCount={card.deckCount}
        />
      </div>

      {/* choices */}
      <div style={{ padding: '4px 16px', display: 'flex', gap: 10 }}>
        <ChoiceButton side="left"  label={card.choiceA.label} effects={card.choiceA.effects} />
        <ChoiceButton side="right" label={card.choiceB.label} effects={card.choiceB.effects} />
      </div>

      {/* log drawer handle */}
      <div style={{ padding: '10px 16px 0' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '8px 10px', border: `1px solid ${T.hairline}`,
          borderRadius: 3, background: T.surface1,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: T.gold, fontSize: 10 }} className="mono">▴</span>
            <span className="mono caps" style={{ fontSize: 9, color: T.inkDim, letterSpacing: '0.18em' }}>
              REGISTRO · ULTIMI EVENTI
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <LogDot kind="startup" />
            <LogDot kind="laurea" />
            <LogDot kind="birth" />
            <LogDot kind="scandalo" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function LogDot({ kind }) {
  const map = {
    startup:'#C9A86A', laurea:'#8FB48A', birth:'#8FB48A',
    scandalo:'#D97757', bust:'#D27272', exit:'#C9A86A',
  };
  return <span style={{ width: 6, height: 6, borderRadius: 6, background: map[kind] || T.inkFaint }} />;
}


// ═════════════════════════════════════════════════════════════
// 3. SUCCESSION SCREEN
// ═════════════════════════════════════════════════════════════
function SuccessionScreen({
  predecessor = { name: 'Tomaso Marchetti', age: 71, cause: 'morte naturale', generation: 3 },
  inheritance = { wealth: 64, rep: 8, skills: 7 },
  heir = { name: 'Elena Marchetti', age: 28, generation: 4, born: 1998 },
}) {
  return (
    <AppShell scrollable>
      <div style={{ height: 54 }} />

      <div style={{ padding: '28px 22px 0', textAlign: 'center' }}>
        <ScreenChrome
          eyebrow="LA STIRPE CONTINUA"
          title="Successione"
          subtitle="Una vita si conclude. La casata accumula il suo peso."
        />
      </div>

      {/* exit panel */}
      <div style={{ padding: '32px 18px 0' }}>
        <div style={{
          border: `1px solid ${T.hairline2}`,
          borderRadius: 4, padding: '18px 18px 16px',
          background: T.surface1, position: 'relative',
        }}>
          <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.22em', marginBottom: 10 }}>
            USCITA DEL CAPOSTIPITE
          </div>
          <div className="serif" style={{ fontSize: 22, color: T.ink, fontWeight: 500, letterSpacing: -0.2, marginBottom: 4 }}>
            {predecessor.name}
          </div>
          <div className="mono caps" style={{ fontSize: 9.5, color: T.goldDim, letterSpacing: '0.18em' }}>
            GEN&nbsp;{toRoman(predecessor.generation)} · {predecessor.age} ANNI
          </div>
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px dashed ${T.hairline}` }}>
            <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.2em' }}>
              CAUSA
            </div>
            <div className="serif" style={{ fontStyle: 'italic', fontSize: 17, color: T.steel, marginTop: 4 }}>
              {predecessor.cause}
            </div>
          </div>
        </div>
      </div>

      {/* inheritance grid */}
      <div style={{ padding: '24px 18px 0' }}>
        <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.22em', marginBottom: 10, paddingLeft: 2 }}>
          CESSIONE PATRIMONIALE
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1,
          background: T.hairline2, border: `1px solid ${T.hairline2}`,
        }}>
          <InheritCell label="PATRIMONIO TRASFERITO" value={inheritance.wealth} suffix="/100" sub={socialClass(inheritance.wealth)} color={T.gold} />
          <InheritCell label="REPUTAZIONE EREDITATA" value={inheritance.rep} suffix="/10" sub="Cognome riconosciuto" color={T.ember} />
          <InheritCell label="SKILLS RESIDUE" value={inheritance.skills} suffix="/10" sub="trasferite per affiancamento" color={T.sage} />
          <InheritCell label="DEBITI MORALI" value={2} suffix="/10" sub="scandali non sopiti" color="#D27272" />
        </div>
      </div>

      {/* heir card */}
      <div style={{ padding: '24px 18px 0' }}>
        <div style={{
          border: `1px solid ${T.goldDim}`, borderRadius: 4,
          padding: '16px 16px 18px',
          background: 'linear-gradient(180deg, rgba(201,168,106,0.08), rgba(201,168,106,0.01))',
          position: 'relative',
        }}>
          <span style={{ position: 'absolute', top: -1, left: -1, width: 10, height: 10, borderTop: `1px solid ${T.gold}`, borderLeft: `1px solid ${T.gold}` }} />
          <span style={{ position: 'absolute', top: -1, right: -1, width: 10, height: 10, borderTop: `1px solid ${T.gold}`, borderRight: `1px solid ${T.gold}` }} />
          <div className="mono caps" style={{ fontSize: 8.5, color: T.gold, letterSpacing: '0.24em', marginBottom: 10 }}>
            NUOVO CAPOSTIPITE
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="serif" style={{ fontSize: 26, color: T.ink, fontWeight: 500, letterSpacing: -0.3, lineHeight: 1 }}>
                {heir.name}
              </div>
              <div className="serif" style={{ fontStyle: 'italic', fontSize: 12, color: T.inkDim, marginTop: 4 }}>
                figlia primogenita · nata {heir.born}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 22, color: T.gold, lineHeight: 1 }}>{heir.age}</div>
              <div className="mono caps" style={{ fontSize: 8, color: T.inkFaint, letterSpacing: '0.18em', marginTop: 2 }}>ANNI</div>
            </div>
          </div>
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${T.hairline}`, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.2em' }}>GENERAZIONE</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="mono caps" style={{ fontSize: 10, color: T.inkFaint }}>{toRoman(predecessor.generation)}</span>
              <span className="mono" style={{ color: T.gold, fontSize: 10 }}>→</span>
              <span className="mono caps" style={{ fontSize: 14, color: T.gold, letterSpacing: '0.1em' }}>{toRoman(heir.generation)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '22px 18px 30px' }}>
        <button style={{
          width: '100%', padding: '15px 16px', borderRadius: 4,
          background: T.gold, border: `1px solid ${T.gold}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ textAlign: 'left' }}>
            <div className="serif" style={{ fontSize: 18, color: T.bgDeep, fontWeight: 500, lineHeight: 1 }}>
              Continua con l'erede
            </div>
            <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(10,11,14,0.65)', letterSpacing: '0.2em', marginTop: 5 }}>
              ASSUMI IL CONTROLLO DELLA CASATA
            </div>
          </div>
          <span className="mono" style={{ fontSize: 14, color: T.bgDeep }}>→</span>
        </button>
      </div>
    </AppShell>
  );
}

function InheritCell({ label, value, suffix, sub, color }) {
  return (
    <div style={{ background: T.bg, padding: '12px 12px 14px' }}>
      <div className="mono caps" style={{ fontSize: 8, color: T.inkFaint, letterSpacing: '0.16em', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span className="mono" style={{ fontSize: 22, color, lineHeight: 1, fontWeight: 500 }}>{value}</span>
        <span className="mono" style={{ fontSize: 11, color: T.inkFaint }}>{suffix}</span>
      </div>
      {sub && (
        <div className="mono caps" style={{ fontSize: 8, color: T.inkFaint, marginTop: 6, letterSpacing: '0.14em' }}>
          {sub}
        </div>
      )}
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// 4. GAME OVER SCREEN
// ═════════════════════════════════════════════════════════════
function GameOverScreen({
  generations = 4,
  maxWealth = 71,
  maxRep = 9,
  cause = 'nessun erede vivente',
  causeDetail = 'L\'ultimo Marchetti è morto solo nel suo attico, senza figli, senza testimoni. La casata si estingue.',
}) {
  return (
    <AppShell scrollable>
      <div style={{ height: 54 }} />

      {/* dramatic title */}
      <div style={{ padding: '50px 28px 0', textAlign: 'center' }}>
        <div className="mono caps" style={{ fontSize: 10, color: '#A0524A', letterSpacing: '0.36em', marginBottom: 24 }}>
          ✕ — STIRPE ESTINTA — ✕
        </div>
        <div className="serif" style={{
          fontSize: 56, lineHeight: 0.9, color: T.ink, fontStyle: 'italic',
          fontWeight: 400, letterSpacing: -1,
        }}>
          finis<br />familiae
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: T.inkDim,
          marginTop: 22, lineHeight: 1.4, textWrap: 'balance',
          maxWidth: 300, marginLeft: 'auto', marginRight: 'auto',
        }}>
          {causeDetail}
        </div>
      </div>

      {/* tombstone ledger */}
      <div style={{ padding: '34px 22px 0' }}>
        <div style={{
          border: `1px solid ${T.hairline2}`,
          padding: '16px 18px 18px',
          background: T.surface1,
        }}>
          <LedgerRow label="GENERAZIONI RAGGIUNTE" value={generations} suffix="generazioni" />
          <LedgerRow label="PATRIMONIO MASSIMO" value={maxWealth} suffix={`/100 · ${socialClass(maxWealth)}`} color={T.gold} />
          <LedgerRow label="REPUTAZIONE MASSIMA" value={maxRep} suffix="/10" color={T.ember} />
          <LedgerRow label="CAUSA DELL'ESTINZIONE" italic value={cause} color="#D27272" last />
        </div>
      </div>

      {/* epitaph */}
      <div style={{ padding: '20px 28px 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ width: 30, height: 1, background: T.hairline }} />
          <span style={{ color: T.goldDim, fontSize: 8 }}>†</span>
          <span style={{ width: 30, height: 1, background: T.hairline }} />
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13, color: T.goldDim, lineHeight: 1.5,
        }}>
          « Qui giace una casata che credette<br />di poter comprare anche il tempo. »
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '32px 22px 26px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button style={{
          width: '100%', padding: '15px 16px', borderRadius: 4,
          background: T.surface2, border: `1px solid ${T.hairline2}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ textAlign: 'left' }}>
            <div className="serif" style={{ fontSize: 18, color: T.ink, fontWeight: 500, lineHeight: 1 }}>
              Nuova dinastia
            </div>
            <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.2em', marginTop: 5 }}>
              RICOMINCIA DA UN NUOVO COGNOME
            </div>
          </div>
          <span className="mono" style={{ fontSize: 14, color: T.inkFaint }}>→</span>
        </button>
        <button style={{
          width: '100%', padding: '12px 14px', borderRadius: 4,
          background: 'transparent', border: `1px solid ${T.hairline}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span className="mono caps" style={{ fontSize: 10, color: T.inkDim, letterSpacing: '0.22em' }}>
            ARCHIVIA QUESTA CASATA
          </span>
          <span className="mono" style={{ fontSize: 12, color: T.inkFaint }}>↓</span>
        </button>
      </div>
    </AppShell>
  );
}

function LedgerRow({ label, value, suffix, italic, color = T.ink, last }) {
  return (
    <div style={{
      padding: '10px 0', borderBottom: last ? 'none' : `1px solid ${T.hairline}`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12,
    }}>
      <span className="mono caps" style={{ fontSize: 9, color: T.inkFaint, letterSpacing: '0.18em' }}>
        {label}
      </span>
      <span className={italic ? 'serif' : 'mono'} style={{
        fontSize: italic ? 14 : 15, color,
        fontStyle: italic ? 'italic' : 'normal',
        textAlign: 'right', minWidth: 0,
      }}>
        {value}{suffix && <span style={{ color: T.inkFaint, marginLeft: 4, fontSize: 10 }}>{suffix}</span>}
      </span>
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// 5. VICTORY SCREEN
// ═════════════════════════════════════════════════════════════
function VictoryScreen({
  family = 'Marchetti',
  generation = 6,
  wealth = 100,
  rep = 10,
  heirs = 3,
  yearsActive = 184,
}) {
  return (
    <AppShell scrollable>
      <div style={{ height: 54 }} />

      {/* triumphal hero */}
      <div style={{ padding: '46px 24px 0', textAlign: 'center', position: 'relative' }}>
        {/* ornament */}
        <div style={{
          width: 1, height: 28, background: T.gold, margin: '0 auto 14px',
        }} />
        <div className="mono caps" style={{ fontSize: 10, color: T.gold, letterSpacing: '0.42em', marginBottom: 18 }}>
          APOTEOSI
        </div>
        <div className="serif" style={{
          fontSize: 48, lineHeight: 0.92, color: T.gold, fontStyle: 'italic',
          fontWeight: 500, letterSpacing: -0.8,
        }}>
          la casata<br />è eterna
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: T.inkDim,
          marginTop: 22, lineHeight: 1.45, textWrap: 'balance', maxWidth: 290,
          marginLeft: 'auto', marginRight: 'auto',
        }}>
          La famiglia <span style={{ color: T.gold, fontStyle: 'normal' }} className="serif">{family}</span> ha raggiunto un potere che nessuna istituzione può più contenere.
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 12, color: 'rgba(208,162,90,0.55)', marginTop: 14,
          maxWidth: 280, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.4,
        }}>
          — e qualcosa, in questa vittoria,<br />assomiglia a una condanna.
        </div>
      </div>

      {/* gold ledger */}
      <div style={{ padding: '30px 18px 0' }}>
        <div style={{
          border: `1px solid ${T.gold}`,
          padding: '0',
          background: 'linear-gradient(180deg, rgba(201,168,106,0.08), rgba(201,168,106,0.02))',
          position: 'relative',
        }}>
          {/* corners */}
          {[[0,0,'lt'],[0,1,'rt'],[1,0,'lb'],[1,1,'rb']].map(([y,x,k]) => (
            <span key={k} style={{
              position: 'absolute',
              top:    y === 0 ? -1 : 'auto', bottom: y === 1 ? -1 : 'auto',
              left:   x === 0 ? -1 : 'auto', right:  x === 1 ? -1 : 'auto',
              width: 12, height: 12,
              borderTop:    y === 0 ? `1px solid ${T.ink}` : 'none',
              borderBottom: y === 1 ? `1px solid ${T.ink}` : 'none',
              borderLeft:   x === 0 ? `1px solid ${T.ink}` : 'none',
              borderRight:  x === 1 ? `1px solid ${T.ink}` : 'none',
            }} />
          ))}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1,
            background: 'rgba(201,168,106,0.30)',
          }}>
            <VictoryCell label="PATRIMONIO" value={wealth} suffix="/100" sub="MASSIMO STORICO" />
            <VictoryCell label="REPUTAZIONE" value={rep} suffix="/10" sub="LEGGENDA" />
            <VictoryCell label="GENERAZIONI" value={generation} suffix="" sub={`${yearsActive} ANNI DI DOMINIO`} />
            <VictoryCell label="EREDI VIVENTI" value={heirs} suffix="" sub="CONTINUITÀ ASSICURATA" />
          </div>
        </div>
      </div>

      {/* coat of arms / mottos */}
      <div style={{ padding: '22px 22px 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <span style={{ width: 24, height: 1, background: T.goldDim }} />
          <span style={{ color: T.gold, fontSize: 9 }}>◆ ◆ ◆</span>
          <span style={{ width: 24, height: 1, background: T.goldDim }} />
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13, color: T.gold, lineHeight: 1.5,
        }}>
          « Tempus pecunia est. »<br />
          <span style={{ color: T.goldDim, fontSize: 11 }}>motto della casata</span>
        </div>
      </div>

      {/* CTAs */}
      <div style={{ padding: '28px 22px 30px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button style={{
          width: '100%', padding: '14px 16px', borderRadius: 4,
          background: T.surface2, border: `1px solid ${T.goldDim}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ textAlign: 'left' }}>
            <div className="serif" style={{ fontSize: 17, color: T.ink, fontWeight: 500, lineHeight: 1 }}>
              Continua a regnare
            </div>
            <div className="mono caps" style={{ fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.2em', marginTop: 5 }}>
              VEDI DOVE PORTA L'ECCESSO
            </div>
          </div>
          <span className="mono" style={{ fontSize: 14, color: T.gold }}>∞</span>
        </button>
        <button style={{
          width: '100%', padding: '12px 14px', borderRadius: 4,
          background: 'transparent', border: `1px solid ${T.hairline}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span className="mono caps" style={{ fontSize: 10, color: T.inkDim, letterSpacing: '0.22em' }}>
            ENTRA NELL'ARCHIVIO DINASTICO
          </span>
          <span className="mono" style={{ fontSize: 12, color: T.inkFaint }}>→</span>
        </button>
      </div>
    </AppShell>
  );
}

function VictoryCell({ label, value, suffix, sub }) {
  return (
    <div style={{ background: T.bg, padding: '14px 14px 16px', textAlign: 'left' }}>
      <div className="mono caps" style={{ fontSize: 8, color: T.gold, letterSpacing: '0.2em', marginBottom: 8 }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span className="serif" style={{ fontSize: 30, color: T.gold, lineHeight: 1, fontWeight: 500 }}>{value}</span>
        {suffix && <span className="mono" style={{ fontSize: 11, color: T.goldDim }}>{suffix}</span>}
      </div>
      {sub && (
        <div className="mono caps" style={{ fontSize: 7.5, color: T.inkFaint, marginTop: 8, letterSpacing: '0.16em' }}>
          {sub}
        </div>
      )}
    </div>
  );
}


// ═════════════════════════════════════════════════════════════
// 6. DYNASTY ARCHIVE / TIMELINE
// ═════════════════════════════════════════════════════════════
const ARCHIVE_DATA = [
  {
    gen: 1, name: 'Aurelio Marchetti', dates: '1962 — 2024', age: 62, wealth: 24,
    cause: 'morte naturale', tone: 'neutral',
    events: [
      { age: 24, kind: 'laurea',  text: 'Laurea in ingegneria · Politecnico' },
      { age: 31, kind: 'startup', text: 'Fonda Marchetti & Figli S.r.l.' },
      { age: 38, kind: 'birth',   text: 'Nasce Tomaso, primogenito' },
      { age: 54, kind: 'classe',  text: 'Salita a PICCOLA BORGHESIA' },
    ],
  },
  {
    gen: 2, name: 'Tomaso Marchetti', dates: '2000 — 2071', age: 71, wealth: 64,
    cause: 'morte naturale', tone: 'gold',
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
    cause: null, tone: 'sage',
    events: [
      { age: 24, kind: 'laurea',  text: 'MBA · INSEAD' },
      { age: 27, kind: 'startup', text: 'Founder · Ostro Labs' },
    ],
  },
];

function DynastyArchive() {
  return (
    <AppShell scrollable>
      <div style={{ height: 54 }} />

      {/* archive header */}
      <div style={{
        padding: '20px 18px 16px', borderBottom: `1px solid ${T.hairline}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
      }}>
        <div>
          <div className="mono caps" style={{ fontSize: 9, color: T.goldDim, letterSpacing: '0.26em', marginBottom: 6 }}>
            ARCHIVIO DINASTICO
          </div>
          <div className="serif" style={{
            fontSize: 28, lineHeight: 0.95, color: T.ink, fontWeight: 500, letterSpacing: -0.4,
          }}>
            Casata Marchetti
          </div>
          <div className="serif" style={{
            fontStyle: 'italic', fontSize: 12, color: T.inkDim, marginTop: 4,
          }}>
            1962 — presente · 64 anni di durata
          </div>
        </div>
        <button style={{
          padding: '6px 8px', border: `1px solid ${T.hairline2}`, borderRadius: 3,
        }}>
          <span className="mono caps" style={{ fontSize: 8.5, color: T.inkDim, letterSpacing: '0.16em' }}>FILTRA</span>
        </button>
      </div>

      {/* summary strip */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        borderBottom: `1px solid ${T.hairline}`,
      }}>
        {[
          { v: '3', l: 'GENERAZIONI' },
          { v: '7', l: 'EREDI' },
          { v: '2', l: 'EXIT' },
          { v: '1', l: 'SCANDALI' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: '12px 6px', textAlign: 'center',
            borderRight: i < 3 ? `1px solid ${T.hairline}` : 'none',
          }}>
            <div className="mono" style={{ fontSize: 18, color: T.gold, fontWeight: 500 }}>{s.v}</div>
            <div className="mono caps" style={{ fontSize: 7.5, color: T.inkFaint, letterSpacing: '0.16em', marginTop: 4 }}>
              {s.l}
            </div>
          </div>
        ))}
      </div>

      {/* timeline */}
      <div style={{ padding: '16px 0 24px', position: 'relative' }}>
        {/* spine */}
        <div style={{
          position: 'absolute', top: 16, bottom: 24, left: 38,
          width: 1, background: `linear-gradient(180deg, transparent, ${T.goldDim} 8%, ${T.goldDim} 92%, transparent)`,
        }} />
        {ARCHIVE_DATA.map((g) => (
          <GenerationBlock key={g.gen} g={g} />
        ))}
      </div>
    </AppShell>
  );
}

function GenerationBlock({ g }) {
  const isLiving = g.cause === null;
  return (
    <div style={{ padding: '0 18px 18px', position: 'relative' }}>
      {/* node */}
      <div style={{
        position: 'absolute', left: 14, top: 6,
        width: 14, height: 14, transform: 'rotate(45deg)',
        border: `1px solid ${isLiving ? T.sage : T.gold}`,
        background: T.bgDeep,
      }}>
        <span style={{
          position: 'absolute', inset: 3,
          background: isLiving ? T.sage : T.gold,
          boxShadow: isLiving ? `0 0 8px ${T.sage}` : 'none',
          animation: isLiving ? 'dyn-pulse-gold 2s ease-in-out infinite' : 'none',
        }} />
      </div>
      {/* gen header */}
      <div style={{ paddingLeft: 40 }}>
        <div className="mono caps" style={{ fontSize: 8.5, color: T.goldDim, letterSpacing: '0.24em' }}>
          GENERAZIONE&nbsp;{toRoman(g.gen)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
          <div className="serif" style={{ fontSize: 19, color: T.ink, fontWeight: 500, letterSpacing: -0.2 }}>
            {g.name}
          </div>
          <div className="mono" style={{ fontSize: 10, color: T.inkFaint }}>
            {g.dates}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <StatusBadge tone="gold">PATR. {g.wealth}</StatusBadge>
          {isLiving ? <StatusBadge tone="sage">VIVENTE</StatusBadge> : <StatusBadge tone="neutral">† {g.age}A</StatusBadge>}
        </div>

        {/* events */}
        <div style={{ marginTop: 12, borderTop: `1px dashed ${T.hairline}` }}>
          {g.events.map((e, i) => <ArchiveEvent key={i} event={e} />)}
        </div>
      </div>
    </div>
  );
}

function ArchiveEvent({ event }) {
  const meta = { 
    laurea: T.sage, startup: T.gold, birth: T.sage,
    exit: T.gold, scandalo: T.ember, classe: T.gold, bust: '#D27272', morte: '#D27272',
  };
  const c = meta[event.kind] || T.inkDim;
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', gap: 10,
      padding: '7px 0', borderBottom: `1px solid ${T.hairline}`,
    }}>
      <span className="mono" style={{ fontSize: 9.5, color: T.inkFaint, width: 26, flexShrink: 0 }}>
        {event.age}a
      </span>
      <span style={{ width: 4, height: 4, background: c, borderRadius: 4, flexShrink: 0 }} />
      <span style={{ fontSize: 12, color: T.ink, flex: 1, lineHeight: 1.3 }}>
        {event.text}
      </span>
    </div>
  );
}

// expose
Object.assign(window, {
  StartScreen, GameScreen, SuccessionScreen,
  GameOverScreen, VictoryScreen, DynastyArchive,
});
