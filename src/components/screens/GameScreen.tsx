// GameScreen — design Vetro completo.
// Header glass + stat row glass + narrative + carta swipeable + footer pill età/anno.
// Mostra anche l'educationalFeedback come tooltip dopo le scelte.
import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroStat } from '../game/VetroStat';
import { EventCard } from '../game/EventCard';
import { EmblemsRow, EmblemBanner } from '../game/Emblems';
import { socialClass } from '../../game/gameUtils';
import { SOCIAL_CLASSES } from '../../game/gameConstants';
import { toRoman } from '../game/VetroChrome';
import type { StatKey } from '../../game/gameTypes';

const STAT_ORDER: StatKey[] = ['mentalHealth', 'patrimony', 'reputation', 'skills'];

export function GameScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const currentCard = useGameStore((s) => s.currentCard);
  const makeChoice = useGameStore((s) => s.makeChoice);
  const dismissEmblemBanner = useGameStore((s) => s.dismissEmblemBanner);
  const goToArchive = useGameStore((s) => s.goToArchive);
  const goToStart = useGameStore((s) => s.goToStart);
  const goToCV = useGameStore((s) => s.goToCV);
  const [menuOpen, setMenuOpen] = useState(false);
  const [insightOpen, setInsightOpen] = useState(false);

  // Auto-dismiss del banner emblema dopo l'animazione (4.2s).
  const bannerFlag = gameState?.pendingEmblemBanner ?? null;
  useEffect(() => {
    if (!bannerFlag) return;
    const t = window.setTimeout(() => dismissEmblemBanner(), 4200);
    return () => window.clearTimeout(t);
  }, [bannerFlag, dismissEmblemBanner]);

  // Chiude il pannello insight quando cambia la carta (nuova scelta giocata).
  const currentCardId = gameState?.currentCardId;
  useEffect(() => { setInsightOpen(false); }, [currentCardId]);

  if (!gameState || !currentCard) {
    // Stato di emergenza: non dovremmo mai finire qui in 'playing' (il fallback
    // nello store forza 'dying'). Se accade comunque, mostriamo un placeholder
    // narrativo invece di una schermata nera.
    return (
      <div style={{ ...vetroBgStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 28px' }}>
        <div className="serif" style={{
          fontStyle: 'italic', color: 'rgba(234,230,221,0.6)',
          fontSize: 16, textAlign: 'center', lineHeight: 1.5,
        }}>
          « Il tempo si è fermato. La casata attende un segno…<br />
          (sto recuperando il prossimo capitolo) »
        </div>
      </div>
    );
  }

  const heir = gameState.heir.exists;
  const age = Math.floor(gameState.age);
  const year = gameState.dynasty.yearStart + age;
  const sc = socialClass(gameState.patrimony);
  const feedback = gameState.lastEducationalFeedback;

  return (
    <div style={vetroBgStyle}>
      {/* ambient blobs — fissi nel layer di sfondo, non scrollano */}
      <Blob w={380} h={380} top={-100} left={-120} color="rgba(217,119,87,0.42)" />
      <Blob w={320} h={320} bottom={-80} right={-100} color="rgba(123,160,196,0.42)" />
      <Blob w={280} h={280} top={320} left={100} color="rgba(201,168,106,0.28)" blur={50} />

      {/* layout flex column: tutto entra nel viewport senza scroll.
          La card vive nella sezione centrale e si dimensiona in altezza per riempire
          lo spazio rimanente fra header+stat+narrative e il footer pill. */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        paddingBottom: 'calc(max(env(safe-area-inset-bottom), 22px) + 64px)',
      }}>
      <div className="safe-top" />
      <div style={{ height: 18 }} />

      {/* glass header — altezza fissa: gli emblemi non spostano il layout */}
      <div style={{
        margin: '0 14px', padding: '10px 14px',
        borderRadius: 16, position: 'relative',
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.12)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        zIndex: 2,
        minHeight: 56, flexShrink: 0,
      }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          {/* Riga 1: nome + gen + emblemi inline (flex-wrap-none, troncatura) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <span style={{
              fontSize: 17, fontWeight: 600, letterSpacing: -0.3, color: '#fff',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flexShrink: 0,
            }}>
              {gameState.dynasty.family}
            </span>
            <span className="mono caps" style={{
              fontSize: 9, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.22em', flexShrink: 0,
            }}>
              GEN {toRoman(gameState.generation)}
            </span>
            <div style={{ display: 'flex', gap: 4, overflow: 'hidden', flex: 1 }}>
              <EmblemsRow state={gameState} compact />
            </div>
          </div>
          <div className="serif" style={{
            fontSize: 11.5, color: '#C9A86A', fontStyle: 'italic', marginTop: 2,
            letterSpacing: 0.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {SOCIAL_CLASSES[sc].toLowerCase()} · {STATUS_LABEL[gameState.status]}
          </div>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '5px 9px', borderRadius: 100,
          background: heir ? 'rgba(143,180,138,0.12)' : 'rgba(217,119,87,0.12)',
          border: `1px solid ${heir ? 'rgba(143,180,138,0.35)' : 'rgba(217,119,87,0.35)'}`,
          flexShrink: 0, marginLeft: 8,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: 6,
            background: heir ? '#8FB48A' : '#D97757',
            boxShadow: `0 0 8px ${heir ? '#8FB48A' : '#D97757'}`,
          }} />
          <span className="mono caps" style={{
            fontSize: 8.5, color: heir ? '#B8DAB3' : '#F1B098', letterSpacing: '0.18em',
          }}>{heir ? 'EREDE' : 'NO EREDE'}</span>
        </div>
      </div>

      <div style={{
        margin: '10px 14px 0', padding: 6,
        borderRadius: 16,
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.10)',
        display: 'flex', gap: 4,
        position: 'relative', zIndex: 2, flexShrink: 0,
      }}>
        {STAT_ORDER.map((k) => (
          <VetroStat
            key={k}
            kind={k}
            value={gameState[k]}
            showNumbers={gameState.flags.includes('emblem_maturity')}
          />
        ))}
      </div>

      {/* Narrative quote — altezza FISSA per evitare salti di layout fra carte */}
      <div style={{
        padding: '8px 22px 6px',
        textAlign: 'center',
        position: 'relative', zIndex: 2,
        height: 86, flexShrink: 0,
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
      }}>
        {currentCard.speaker && (
          <div className="mono caps" style={{
            fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.32em',
            marginBottom: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{currentCard.speaker}</div>
        )}
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 17, lineHeight: 1.32, color: '#fff',
          letterSpacing: -0.3, textShadow: '0 2px 16px rgba(0,0,0,0.45)',
          display: '-webkit-box',
          WebkitLineClamp: 3 as unknown as number,
          WebkitBoxOrient: 'vertical' as React.CSSProperties['WebkitBoxOrient'],
          overflow: 'hidden',
        }}>{currentCard.text}</div>
      </div>

      {/* Sezione carta: flex:1 → riempie l'altezza residua. La card mantiene
          il suo aspect ratio (290/380) ridimensionandosi in altezza. Lo swipe
          è l'unica modalità di scelta (niente bottoni, niente toggle). */}
      <div style={{
        flex: 1, minHeight: 0,
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        padding: '4px 12px 12px', position: 'relative', zIndex: 2,
      }}>
        <EventCard
          card={currentCard}
          onChoose={(id) => void makeChoice(id)}
          fitHeight
          showDirections={gameState.flags.includes('emblem_maturity')}
        />
      </div>
      </div>{/* /flex-column */}

      {/* footer — fuori dallo scroll: sempre visibile in basso */}
      <div style={{
        position: 'absolute', left: 0, right: 0,
        bottom: 'max(env(safe-area-inset-bottom), 22px)',
        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8,
        zIndex: 3,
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
          <span style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.2)' }} />
          <span className="mono" style={{ fontSize: 13, color: '#C9A86A', letterSpacing: 0.4 }}>{year}</span>
          <span className="mono caps" style={{ fontSize: 8, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.2em' }}>d.C.</span>
        </div>
        <InsightBulb lit={!!feedback} onClick={() => { if (feedback) setInsightOpen(true); }} />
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

      {/* insight: visibile solo se l'utente tap sulla lampadina */}
      {insightOpen && feedback && (
        <FeedbackToast text={feedback} onClose={() => setInsightOpen(false)} />
      )}

      {bannerFlag && (
        <EmblemBanner emblemFlag={bannerFlag} onDismiss={dismissEmblemBanner} />
      )}

      {menuOpen && (
        <SimpleMenu
          onClose={() => setMenuOpen(false)}
          onCV={() => { setMenuOpen(false); goToCV(); }}
          onArchive={() => { setMenuOpen(false); goToArchive(); }}
          onHome={() => { setMenuOpen(false); goToStart(); }}
        />
      )}
    </div>
  );
}

const STATUS_LABEL: Record<string, string> = {
  child: 'infanzia',
  student: 'studente',
  unemployed: 'in cerca',
  employee: 'dipendente',
  manager: 'manager',
  founder: 'founder',
  ceo: 'CEO',
  investor: 'investitore',
  retired: 'in ritiro',
};

const vetroBgStyle: React.CSSProperties = {
  width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
  background: '#0A0B14', color: '#fff',
};

function Blob({ w, h, top, left, bottom, right, color, blur = 40 }: {
  w: number; h: number; top?: number; left?: number; bottom?: number; right?: number; color: string; blur?: number;
}) {
  return (
    <div style={{
      position: 'absolute', width: w, height: h, borderRadius: w / 2,
      top, left, bottom, right,
      background: `radial-gradient(circle, ${color}, transparent 70%)`,
      filter: `blur(${blur}px)`, pointerEvents: 'none', zIndex: 1,
    }} />
  );
}

function FeedbackToast({ text, onClose }: { text: string; onClose: () => void }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', left: 14, right: 14, bottom: 'max(env(safe-area-inset-bottom), 78px)',
      zIndex: 40,
      padding: '12px 14px',
      borderRadius: 12,
      background: 'linear-gradient(180deg, rgba(201,168,106,0.18), rgba(201,168,106,0.06))',
      border: '1px solid rgba(201,168,106,0.45)',
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      animation: 'dyn-slide-in .35s ease',
      cursor: 'pointer',
    }}>
      <div className="mono caps" style={{
        fontSize: 8, color: '#C9A86A', letterSpacing: '0.28em', marginBottom: 4,
      }}>INSIGHT · TOCCA PER CHIUDERE</div>
      <div className="serif" style={{ fontStyle: 'italic', fontSize: 13, color: '#fff', lineHeight: 1.45 }}>
        « {text} »
      </div>
    </div>
  );
}

/**
 * Lampadina nel footer: si illumina (oro + pulse) quando c'è un insight
 * disponibile dall'ultima scelta. Tap → apre il pannello insight.
 * Spenta e non interattiva quando non c'è nulla da mostrare.
 */
function InsightBulb({ lit, onClick }: { lit: boolean; onClick: () => void }) {
  const color = lit ? '#E8C36A' : 'rgba(255,255,255,0.4)';
  return (
    <button onClick={onClick} aria-label="Insight" style={{
      width: 38, height: 38, borderRadius: 19,
      background: lit ? 'rgba(201,168,106,0.16)' : 'rgba(255,255,255,0.08)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      border: `1px solid ${lit ? 'rgba(201,168,106,0.55)' : 'rgba(255,255,255,0.18)'}`,
      boxShadow: lit ? '0 0 14px rgba(232,195,106,0.55)' : 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: lit ? 'pointer' : 'default', padding: 0,
      transition: 'all .25s ease',
    }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
        style={lit ? { animation: 'dyn-pulse-gold 1.6s infinite ease-in-out' } : undefined}>
        <path d="M9 18h6" />
        <path d="M10 21h4" />
        <path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.3V16h6v-.2c0-.9.4-1.7 1-2.3A6 6 0 0 0 12 3z"
          fill={lit ? 'rgba(232,195,106,0.22)' : 'none'} />
      </svg>
    </button>
  );
}

function SimpleMenu({ onClose, onArchive, onHome, onCV }: { onClose: () => void; onArchive: () => void; onHome: () => void; onCV: () => void }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 50,
      background: 'rgba(10,11,20,0.72)',
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      padding: '0 12px 40px',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', maxWidth: 440,
        borderRadius: 22,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
        backdropFilter: 'blur(24px) saturate(1.2)', WebkitBackdropFilter: 'blur(24px) saturate(1.2)',
        border: '1px solid rgba(255,255,255,0.20)',
        padding: '20px 18px 22px', color: '#fff',
        boxShadow: '0 -20px 60px rgba(0,0,0,0.6)',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.3)', margin: '0 auto 14px' }} />
        <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.24em', marginBottom: 8 }}>
          NAVIGAZIONE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <MenuRow label="CV personale" sub="Storia, scelte chiave, statistiche" onClick={onCV} />
          <MenuRow label="Archivio dinastico" sub="Generazioni · Eredi · Morti" onClick={onArchive} />
          <MenuRow label="Schermata iniziale" sub="Mostra splash" onClick={onHome} />
          <MenuRow label="Chiudi menu" sub="Torna alla partita" onClick={onClose} />
        </div>
      </div>
    </div>
  );
}

function MenuRow({ label, sub, onClick }: { label: string; sub: string; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      padding: '12px 14px', borderRadius: 12,
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.10)',
      color: '#fff', textAlign: 'left', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div>
        <div className="serif" style={{ fontSize: 15, fontWeight: 500 }}>{label}</div>
        <div className="mono caps" style={{ fontSize: 7.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.16em', marginTop: 2 }}>
          {sub}
        </div>
      </div>
      <span className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>→</span>
    </button>
  );
}
