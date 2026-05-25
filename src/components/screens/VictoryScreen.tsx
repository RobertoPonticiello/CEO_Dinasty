import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassButton } from '../game/VetroChrome';

export function VictoryScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const startNewGame = useGameStore((s) => s.startNewGame);
  const goToArchive = useGameStore((s) => s.goToArchive);
  if (!gameState) return null;
  const family = gameState.dynasty.family;
  const generation = gameState.runStats.generationsReached;

  return (
    <VetroBackdrop mood="gold">
      <div className="safe-top" />
      <div style={{ height: 40 }} />
      <div style={{ padding: '30px 26px 0', textAlign: 'center' }}>
        <div style={{ width: 1, height: 26, background: 'rgba(201,168,106,0.85)', margin: '0 auto 14px' }} />
        <div className="mono caps" style={{
          fontSize: 10, color: '#C9A86A', letterSpacing: '0.48em', marginBottom: 16,
        }}>APOTEOSI</div>
        <div className="serif" style={{
          fontSize: 50, lineHeight: 0.9, color: '#FFE9BC', fontStyle: 'italic',
          fontWeight: 500, letterSpacing: -0.8, textShadow: '0 0 24px rgba(201,168,106,0.4)',
        }}>la casata<br />è eterna</div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.7)',
          marginTop: 22, lineHeight: 1.45,
          maxWidth: 300, marginLeft: 'auto', marginRight: 'auto',
        }}>
          La famiglia <span style={{ color: '#C9A86A', fontStyle: 'normal' }} className="serif">{family}</span> ha raggiunto un potere che nessuna istituzione può più contenere.
        </div>
      </div>

      <div style={{ padding: '24px 16px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <Cell label="PATRIMONIO" value={gameState.patrimony} suffix="/100" sub="MASSIMO" />
          <Cell label="REPUTAZIONE" value={gameState.reputation} suffix="/10" sub="LEGGENDA" />
          <Cell label="GENERAZIONI" value={generation} suffix="" sub="LEGITTIMATE" />
          <Cell label="EREDI" value={gameState.heir.exists ? 1 : 0} suffix="" sub="CONTINUITÀ" />
        </div>
      </div>

      <div style={{ padding: '22px 22px 0', textAlign: 'center' }}>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 14, color: '#C9A86A', lineHeight: 1.5,
        }}>
          « {gameState.dynasty.motto} »<br />
          <span style={{ color: 'rgba(201,168,106,0.55)', fontSize: 11 }}>motto della casata</span>
        </div>
      </div>

      <div style={{ padding: '24px 16px max(env(safe-area-inset-bottom), 18px)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <GlassButton primary sub="INIZIA UNA NUOVA DINASTIA" onClick={() => startNewGame()}>
          Ricomincia
        </GlassButton>
        <GlassButton sub="ENTRA NELL'ARCHIVIO DINASTICO" onClick={goToArchive}>
          Archivio
        </GlassButton>
      </div>
    </VetroBackdrop>
  );
}

function Cell({ label, value, suffix, sub }: { label: string; value: number; suffix: string; sub: string }) {
  return (
    <div style={{
      padding: '14px 14px 16px',
      borderRadius: 14,
      background: 'linear-gradient(180deg, rgba(201,168,106,0.16), rgba(201,168,106,0.04))',
      border: '1px solid rgba(201,168,106,0.4)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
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
