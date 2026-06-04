// SuccessionScreen — card swipeable con i dati del nuovo erede.
// SX = torna al menù.
// DX = continua con l'erede (entra in gioco).
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop } from '../game/VetroChrome';
import { SwipeOutcomeCard } from '../game/SwipeOutcomeCard';
import { socialClass, heirReputationAfterSuccession, heirPatrimonyAfterSuccession } from '../../game/gameUtils';
import { SOCIAL_CLASSES } from '../../game/gameConstants';

export function SuccessionScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const performSuccessionNow = useGameStore((s) => s.performSuccessionNow);
  const goToStart = useGameStore((s) => s.goToStart);

  if (!gameState || gameState.gameStatus !== 'succession') return null;

  const heirAge = Math.max(0, Math.floor(gameState.age) - (gameState.heir.bornAtParentAge ?? 0));
  const newPat = heirPatrimonyAfterSuccession(gameState.patrimony);
  const newRep = heirReputationAfterSuccession(gameState.reputation);
  const sc = socialClass(newPat);
  const nextGen = gameState.generation + 1;

  return (
    <VetroBackdrop mood="noir">
      <div className="safe-top" />
      <div style={{ height: 30 }} />

      <div className="mono caps" style={{
        fontSize: 9, color: 'rgba(201,168,106,0.85)', letterSpacing: '0.42em',
        textAlign: 'center', marginTop: 12, marginBottom: 18,
      }}>
        LA STIRPE CONTINUA
      </div>

      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        padding: '8px 16px 0', height: 'calc(100% - 130px)',
      }}>
        <SwipeOutcomeCard
          accent="gold"
          leftLabel="Menu"
          leftSub="TORNA"
          rightLabel="Continua con l'erede"
          rightSub="ASSUMI IL CONTROLLO"
          onLeft={() => goToStart()}
          onRight={() => performSuccessionNow()}
        >
          <div style={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className="mono caps" style={{
              fontSize: 8, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.32em', marginBottom: 6,
            }}>
              NUOVO CAPOSTIPITE
            </div>
            <div className="serif" style={{
              fontSize: 26, fontStyle: 'italic', color: '#fff', fontWeight: 500,
              letterSpacing: -0.3, lineHeight: 1.05,
            }}>
              {gameState.dynasty.family}
            </div>
            <div className="serif" style={{
              fontSize: 12, fontStyle: 'italic', color: 'rgba(201,168,106,0.75)',
              marginTop: 4, marginBottom: 14,
            }}>
              generazione {nextGen}
            </div>

            <div style={{ width: 36, height: 1, background: 'rgba(201,168,106,0.3)', margin: '0 auto 16px' }} />

            <StatRow label="ETÀ" value={`${heirAge} anni`} color="#fff" />
            <StatRow label="PATRIMONIO" value={`${newPat}`} sub={SOCIAL_CLASSES[sc]} color="#C9A86A" />
            <StatRow label="REPUTAZIONE" value={`${newRep}/10`} color="#D97757" />
            <StatRow label="SALUTE MENTALE" value="8/10" sub="energia fresca" color="#7BA0C4" />
            <StatRow label="SKILLS" value="0/10" sub="da costruire" color="#8FB48A" />

            <div style={{ flex: 1 }} />

            <div className="mono caps" style={{
              fontSize: 7.5, color: 'rgba(201,168,106,0.5)', letterSpacing: '0.24em',
              marginTop: 8,
            }}>
              eredità del cognome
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
