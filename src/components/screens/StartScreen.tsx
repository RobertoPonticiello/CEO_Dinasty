import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassButton } from '../game/VetroChrome';
import { FAMILY_NAMES } from '../../game/gameConstants';

function pickRandomFamily(): string {
  return FAMILY_NAMES[Math.floor(Math.random() * FAMILY_NAMES.length)];
}

export function StartScreen() {
  const startNewGame = useGameStore((s) => s.startNewGame);
  const continueGame = useGameStore((s) => s.continueGame);
  const goToArchive = useGameStore((s) => s.goToArchive);
  const hasExistingSave = useGameStore((s) => s.hasExistingSave);
  const [newGameOpen, setNewGameOpen] = useState(false);

  return (
    <VetroBackdrop mood="noir">
      <div className="safe-top" />
      <div style={{ height: 40 }} />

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
      </div>

      <div className="mono caps" style={{
        textAlign: 'center', fontSize: 10, color: 'rgba(201,168,106,0.7)',
        letterSpacing: '0.36em', marginTop: 22,
      }}>
        MMXXVI · UN GIOCO DI SUCCESSIONE
      </div>

      <div style={{ textAlign: 'center', marginTop: 18, padding: '0 28px' }}>
        <div className="serif" style={{
          fontSize: 60, lineHeight: 0.88, color: '#fff',
          fontWeight: 500, letterSpacing: -1.6,
        }}>
          Dynasty<br />
          <span style={{ fontStyle: 'italic', color: '#C9A86A' }}>CEO</span>
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 16, color: 'rgba(255,255,255,0.7)',
          marginTop: 18, lineHeight: 1.35, maxWidth: 300, margin: '18px auto 0',
        }}>
          Costruisci una dinastia.<br />Consuma una vita alla volta.
        </div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '36px 36px 0', justifyContent: 'center',
      }}>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' }} />
        <span style={{ color: 'rgba(201,168,106,0.6)', fontSize: 8 }}>◆</span>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' }} />
      </div>

      <div style={{ padding: '26px 18px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <GlassButton primary sub="INIZIA UNA DINASTIA DA ZERO" onClick={() => setNewGameOpen(true)}>
          Nuova partita
        </GlassButton>
        <GlassButton
          sub={hasExistingSave ? "RIPRENDI L'ULTIMA CASATA" : 'NESSUNA PARTITA SALVATA'}
          onClick={() => { if (hasExistingSave) void continueGame(); }}
          disabled={!hasExistingSave}
        >
          Continua
        </GlassButton>
        <GlassButton sub="GENERAZIONI · EREDI · MORTI" onClick={goToArchive}>
          Archivio dinastico
        </GlassButton>
      </div>

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 'max(env(safe-area-inset-bottom), 22px)',
        display: 'flex', justifyContent: 'space-between', padding: '0 24px',
      }}>
        <span className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.22em' }}>
          v 0.4 · MVP
        </span>
        <span className="mono caps" style={{ fontSize: 8.5, color: 'rgba(201,168,106,0.55)', letterSpacing: '0.22em' }}>
          ⏳ TEMPO IN CORSO
        </span>
      </div>

      {newGameOpen && (
        <NewGameDialog
          onCancel={() => setNewGameOpen(false)}
          onConfirm={(family) => {
            setNewGameOpen(false);
            startNewGame(family);
          }}
        />
      )}
    </VetroBackdrop>
  );
}

function NewGameDialog({
  onCancel, onConfirm,
}: { onCancel: () => void; onConfirm: (family: string) => void }) {
  const [name, setName] = useState(() => pickRandomFamily());

  const trimmed = name.trim();
  const valid = trimmed.length >= 2 && trimmed.length <= 32;

  return (
    <div onClick={onCancel} style={{
      position: 'absolute', inset: 0, zIndex: 60,
      background: 'rgba(10,11,20,0.78)',
      backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '0 18px',
      animation: 'dyn-fade-in 0.3s ease',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', maxWidth: 380,
        padding: '24px 22px 20px',
        borderRadius: 20,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
        border: '1px solid rgba(201,168,106,0.45)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(201,168,106,0.18)',
      }}>
        <div className="mono caps" style={{
          fontSize: 9, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.36em',
          textAlign: 'center', marginBottom: 14,
        }}>
          FONDARE UNA CASATA
        </div>
        <div className="serif" style={{
          fontSize: 26, color: '#fff', fontWeight: 500, textAlign: 'center',
          letterSpacing: -0.4, marginBottom: 8, fontStyle: 'italic',
        }}>
          Il nome che porterete
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13, color: 'rgba(255,255,255,0.6)',
          textAlign: 'center', marginBottom: 22, lineHeight: 1.42,
        }}>
          Verrà inciso su ogni lapide e su ogni atto di fondazione. Sceglilo bene.
        </div>

        <div style={{
          padding: '10px 14px',
          borderRadius: 12,
          background: 'rgba(0,0,0,0.25)',
          border: '1px solid rgba(201,168,106,0.35)',
          marginBottom: 18,
        }}>
          <input
            type="text"
            value={name}
            maxLength={32}
            onChange={(e) => setName(e.target.value)}
            placeholder="Casa..."
            autoFocus
            style={{
              width: '100%', background: 'transparent', border: 'none', outline: 'none',
              fontFamily: 'inherit', fontSize: 22, color: '#fff', fontWeight: 500,
              letterSpacing: -0.3, textAlign: 'center',
            }}
          />
        </div>

        <button
          onClick={() => setName(pickRandomFamily())}
          className="mono caps"
          style={{
            display: 'block', margin: '0 auto 16px',
            fontSize: 9, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.24em',
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '4px 8px',
          }}
        >
          ◇ ESTRAI UN COGNOME ◇
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <GlassButton
            primary
            sub={valid ? `CASA ${trimmed.toUpperCase()}` : 'MINIMO 2 CARATTERI'}
            onClick={() => valid && onConfirm(trimmed)}
            disabled={!valid}
          >
            Fonda la casata
          </GlassButton>
          <GlassButton sub="TORNA AL TITOLO" onClick={onCancel}>
            Annulla
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
