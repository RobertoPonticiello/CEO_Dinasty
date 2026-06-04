import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassPanel, GlassButton } from '../game/VetroChrome';
import { SOCIAL_CLASSES } from '../../game/gameConstants';
import { socialClass } from '../../game/gameUtils';

const EXIT_DETAIL: Record<string, string> = {
  mental_collapse: 'La mente ha ceduto. Le terapie sono arrivate troppo tardi, le riunioni anche.',
  economic_collapse: 'I conti sono crollati. Patrimonio in fumo. La casata si estingue tra creditori e silenzi.',
  social_death: 'Il cognome è diventato impronunciabile. Nessuno apre più le porte, nessuno richiama più.',
  natural_death: 'È finita per cause naturali. Senza eredi, la casata si chiude qui.',
};

export function GameOverScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const startNewGame = useGameStore((s) => s.startNewGame);
  const goToArchive = useGameStore((s) => s.goToArchive);
  if (!gameState) return null;

  const cause = gameState.exitReason ? EXIT_DETAIL[gameState.exitReason] : 'La casata si estingue.';
  const causeShort = gameState.exitReason ?? 'estinta';

  return (
    <VetroBackdrop mood="crimson" scrollable>
      <div className="safe-top" />
      <div style={{ height: 50 }} />
      <div style={{ padding: '36px 28px 0', textAlign: 'center' }}>
        <div className="mono caps" style={{
          fontSize: 10, color: 'rgba(210,114,114,0.85)', letterSpacing: '0.42em', marginBottom: 22,
        }}>
          ✕ — STIRPE ESTINTA — ✕
        </div>
        <div className="serif" style={{
          fontSize: 54, lineHeight: 0.88, color: '#fff', fontStyle: 'italic',
          fontWeight: 400, letterSpacing: -1,
        }}>
          finis<br />familiae
        </div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.65)',
          marginTop: 24, lineHeight: 1.45,
          maxWidth: 310, marginLeft: 'auto', marginRight: 'auto',
        }}>{cause}</div>
      </div>

      <div style={{ padding: '30px 16px 0' }}>
        <GlassPanel padding="6px 16px">
          <LedgerRow label="GENERAZIONI RAGGIUNTE" value={gameState.runStats.generationsReached} suffix="generazioni" />
          <LedgerRow label="PATRIMONIO MASSIMO" value={gameState.runStats.maxPatrimony} suffix={`/100 · ${SOCIAL_CLASSES[socialClass(gameState.runStats.maxPatrimony)]}`} color="#C9A86A" />
          <LedgerRow label="REPUTAZIONE MASSIMA" value={gameState.runStats.maxReputation} suffix="/10" color="#D97757" />
          <LedgerRow label="CAUSA" italic value={causeShort} color="#D27272" last />
        </GlassPanel>
      </div>

      <div style={{ padding: '22px 28px 0', textAlign: 'center' }}>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13, color: 'rgba(201,168,106,0.65)', lineHeight: 1.5,
        }}>
          « Qui giace una casata che credette<br />di poter comprare anche il tempo. »
        </div>
      </div>

      <div style={{ padding: '28px 16px max(env(safe-area-inset-bottom), 18px)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <GlassButton primary sub="RICOMINCIA DA UN NUOVO COGNOME" onClick={() => startNewGame()}>
          Nuova dinastia
        </GlassButton>
        <GlassButton sub="ARCHIVIA QUESTA CASATA" onClick={goToArchive}>
          Archivio
        </GlassButton>
      </div>
    </VetroBackdrop>
  );
}

function LedgerRow({ label, value, suffix, italic, color = '#fff', last }: {
  label: string; value: string | number; suffix?: string; italic?: boolean; color?: string; last?: boolean;
}) {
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
        fontSize: italic ? 15 : 16, color, fontStyle: italic ? 'italic' : 'normal', textAlign: 'right',
      }}>
        {value}
        {suffix && <span style={{ color: 'rgba(255,255,255,0.4)', marginLeft: 4, fontSize: 10 }}>{suffix}</span>}
      </span>
    </div>
  );
}
