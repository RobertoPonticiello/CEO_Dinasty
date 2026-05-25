// GameScreen — design Vetro completo.
// Header glass + stat row glass + narrative + carta swipeable + footer pill età/anno.
// Mostra anche l'educationalFeedback come tooltip dopo le scelte.
import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroStat } from '../game/VetroStat';
import { EventCard } from '../game/EventCard';
import { ChoiceButton } from '../game/ChoiceButton';
import { EmblemsRow } from '../game/Emblems';
import { socialClass } from '../../game/gameUtils';
import { SOCIAL_CLASSES } from '../../game/gameConstants';
import { toRoman } from '../game/VetroChrome';
import type { StatKey } from '../../game/gameTypes';

const STAT_ORDER: StatKey[] = ['mentalHealth', 'patrimony', 'reputation', 'skills'];

export function GameScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const currentCard = useGameStore((s) => s.currentCard);
  const makeChoice = useGameStore((s) => s.makeChoice);
  const dismissFeedback = useGameStore((s) => s.dismissFeedback);
  const goToArchive = useGameStore((s) => s.goToArchive);
  const goToStart = useGameStore((s) => s.goToStart);
  const goToCV = useGameStore((s) => s.goToCV);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showChoiceButtons, setShowChoiceButtons] = useState(false);

  if (!gameState || !currentCard) {
    return <div style={vetroBgStyle} />;
  }

  const heir = gameState.heir.exists;
  const age = Math.floor(gameState.age);
  const year = gameState.dynasty.yearStart + age;
  const sc = socialClass(gameState.patrimony);
  const feedback = gameState.lastEducationalFeedback;

  return (
    <div style={vetroBgStyle}>
      {/* ambient blobs */}
      <Blob w={380} h={380} top={-100} left={-120} color="rgba(217,119,87,0.42)" />
      <Blob w={320} h={320} bottom={-80} right={-100} color="rgba(123,160,196,0.42)" />
      <Blob w={280} h={280} top={320} left={100} color="rgba(201,168,106,0.28)" blur={50} />

      <div className="safe-top" />
      <div style={{ height: 30 }} />

      {/* glass header */}
      <div style={{
        margin: '0 14px', padding: '10px 14px',
        borderRadius: 16, position: 'relative',
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.12)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        zIndex: 2,
      }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: -0.3, color: '#fff' }}>
              {gameState.dynasty.family}
            </span>
            <span className="mono caps" style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.22em' }}>
              GEN {toRoman(gameState.generation)}
            </span>
          </div>
          <div className="serif" style={{
            fontSize: 11.5, color: '#C9A86A', fontStyle: 'italic', marginTop: 1,
            letterSpacing: 0.2,
          }}>
            {SOCIAL_CLASSES[sc].toLowerCase()} · {STATUS_LABEL[gameState.status]}
          </div>
          <div style={{ marginTop: 6 }}>
            <EmblemsRow state={gameState} compact />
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
        position: 'relative', zIndex: 2,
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

      <div style={{ padding: '16px 22px 12px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
        {currentCard.speaker && (
          <div className="mono caps" style={{
            fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.32em', marginBottom: 8,
          }}>{currentCard.speaker}</div>
        )}
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 18, lineHeight: 1.36, color: '#fff',
          letterSpacing: -0.3, textShadow: '0 2px 16px rgba(0,0,0,0.45)',
        }}>« {currentCard.text} »</div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', padding: '0 8px', position: 'relative', zIndex: 2 }}>
        <EventCard
          card={currentCard}
          onChoose={(id) => void makeChoice(id)}
          enterpriseGlow={gameState.enterpriseMode.active}
        />
      </div>

      <div style={{
        textAlign: 'center', padding: '14px 16px 8px', position: 'relative', zIndex: 2,
      }}>
        <button onClick={() => setShowChoiceButtons((v) => !v)} className="mono caps" style={{
          fontSize: 8.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.28em',
          padding: '6px 12px', cursor: 'pointer',
        }}>
          ◂ TRASCINA · O TOCCA PER {showChoiceButtons ? 'NASCONDERE' : 'VEDERE'} I BOTTONI ▸
        </button>
      </div>

      {showChoiceButtons && currentCard.choices.length >= 2 && (
        <div style={{
          padding: '0 14px 12px',
          display: 'flex', flexDirection: currentCard.choices.length === 2 ? 'row' : 'column',
          gap: 8, position: 'relative', zIndex: 2,
        }}>
          {currentCard.choices.length === 2 ? (
            <>
              <ChoiceButton side="left" choice={currentCard.choices[0]} onClick={() => void makeChoice(currentCard.choices[0].id)} />
              <ChoiceButton side="right" choice={currentCard.choices[1]} onClick={() => void makeChoice(currentCard.choices[1].id)} />
            </>
          ) : (
            currentCard.choices.map((c, i) => (
              <ChoiceButton key={c.id} side={i % 2 === 0 ? 'left' : 'right'} choice={c} onClick={() => void makeChoice(c.id)} />
            ))
          )}
        </div>
      )}

      {/* footer */}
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

      {/* educational feedback toast */}
      {feedback && <FeedbackToast text={feedback} onClose={dismissFeedback} />}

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
      }}>INSIGHT SBLOCCATO · TOCCA PER CHIUDERE</div>
      <div className="serif" style={{ fontStyle: 'italic', fontSize: 13, color: '#fff', lineHeight: 1.45 }}>
        « {text} »
      </div>
    </div>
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
