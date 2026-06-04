// DeathScreen — card swipeable con i dati della run conclusa.
// Senza erede:  SX = menu, DX = nuova partita.
// Con erede:    SX = menu, DX = procedi all'erede (porta a SuccessionScreen).
// Pensata per rimuovere ogni frizione: nessun menù, nessun bottone aggiuntivo.
import { useMemo } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop } from '../game/VetroChrome';
import { SwipeOutcomeCard } from '../game/SwipeOutcomeCard';
import { socialClass } from '../../game/gameUtils';
import { SOCIAL_CLASSES } from '../../game/gameConstants';
import type { ExitReason } from '../../game/gameTypes';

const CAUSE_LABEL: Record<ExitReason, string> = {
  mental_collapse: 'COLLASSO MENTALE',
  economic_collapse: 'COLLASSO ECONOMICO',
  social_death: 'MORTE SOCIALE',
  natural_death: 'MORTE NATURALE',
};

const CAUSE_QUOTE: Record<ExitReason, string> = {
  mental_collapse: 'La mente ha ceduto prima dei conti.',
  economic_collapse: 'I numeri non perdonano mai.',
  social_death: 'Il cognome è diventato impronunciabile.',
  natural_death: 'Una vita finita al suo tempo.',
};

export function DeathScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const acknowledgeDeath = useGameStore((s) => s.acknowledgeDeath);
  const acknowledgeAndStartNewGame = useGameStore((s) => s.acknowledgeAndStartNewGame);
  const acknowledgeAndGoToStart = useGameStore((s) => s.acknowledgeAndGoToStart);

  // Memo per evitare re-roll della quote su re-render
  const sceneKey = `${gameState?.dynasty.family}-${gameState?.generation}-${gameState?.exitReason}`;
  const quote = useMemo(
    () => (gameState?.exitReason ? CAUSE_QUOTE[gameState.exitReason] : 'Una vita si è chiusa.'),
    [sceneKey],
  );

  if (!gameState) return null;

  const hasHeir = gameState.heir.exists;
  const causeLabel = gameState.exitReason ? CAUSE_LABEL[gameState.exitReason] : 'LA FINE';
  const age = Math.floor(gameState.age);
  const maxPat = gameState.runStats.maxPatrimony;
  const maxRep = gameState.runStats.maxReputation;
  const gens = gameState.runStats.generationsReached;
  const sc = socialClass(maxPat);

  // Swipe SX → torna al menù (la run viene archiviata in background).
  // Swipe DX con erede → continua all'erede (SuccessionScreen).
  // Swipe DX senza erede → nuova partita diretta (skip GameOver, senza flash).
  const onLeft = () => { void acknowledgeAndGoToStart(); };
  const onRight = hasHeir
    ? () => { void acknowledgeDeath(); }
    : () => { void acknowledgeAndStartNewGame(); };

  return (
    <VetroBackdrop mood="crimson">
      <div className="safe-top" />
      <div style={{ height: 30 }} />

      <div className="mono caps" style={{
        fontSize: 9, color: 'rgba(210,114,114,0.85)', letterSpacing: '0.42em',
        textAlign: 'center', marginTop: 12, marginBottom: 18,
      }}>
        {causeLabel}
      </div>

      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        padding: '8px 16px 0', height: 'calc(100% - 130px)',
      }}>
        <SwipeOutcomeCard
          accent="crimson"
          leftLabel="Menu"
          leftSub="TORNA"
          rightLabel={hasHeir ? "Continua con l'erede" : 'Nuova partita'}
          rightSub={hasHeir ? 'EREDE' : 'RICOMINCIA'}
          onLeft={onLeft}
          onRight={onRight}
        >
          <div style={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className="mono caps" style={{
              fontSize: 8, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.32em', marginBottom: 6,
            }}>
              CASATA
            </div>
            <div className="serif" style={{
              fontSize: 26, fontStyle: 'italic', color: '#fff', fontWeight: 500,
              letterSpacing: -0.3, lineHeight: 1.05, marginBottom: 14,
            }}>
              {gameState.dynasty.family}
            </div>

            <div className="serif" style={{
              fontSize: 14, fontStyle: 'italic', color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.35, padding: '0 8px', marginBottom: 18,
            }}>
              {quote}
            </div>

            <div style={{ width: 36, height: 1, background: 'rgba(255,255,255,0.18)', margin: '0 auto 16px' }} />

            <StatRow label="ETÀ ALLA MORTE" value={`${age} anni`} color="#D27272" />
            <StatRow label="GENERAZIONI" value={`${gens}`} color="#C9A86A" />
            <StatRow label="PATRIMONIO MAX" value={`${maxPat}`} sub={SOCIAL_CLASSES[sc]} color="#C9A86A" />
            <StatRow label="REPUTAZIONE MAX" value={`${maxRep}/10`} color="#D97757" />

            <div style={{ flex: 1 }} />

            <div className="mono caps" style={{
              fontSize: 7.5, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.24em',
              marginTop: 8,
            }}>
              {hasHeir ? 'la dinastia attende' : 'finis familiae'}
            </div>
          </div>
        </SwipeOutcomeCard>
      </div>
    </VetroBackdrop>
  );
}

function StatRow({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
      padding: '8px 4px', borderBottom: '1px solid rgba(255,255,255,0.08)',
    }}>
      <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.18em' }}>
        {label}
      </div>
      <div style={{ textAlign: 'right' }}>
        <span className="mono" style={{ fontSize: 15, color, fontWeight: 500 }}>{value}</span>
        {sub && (
          <div className="mono caps" style={{
            fontSize: 7, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.16em', marginTop: 2,
          }}>{sub}</div>
        )}
      </div>
    </div>
  );
}
