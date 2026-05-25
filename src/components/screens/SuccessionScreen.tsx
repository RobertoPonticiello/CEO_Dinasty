import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassPanel, GlassButton, toRoman } from '../game/VetroChrome';
import { socialClass, heirReputationAfterSuccession, heirPatrimonyAfterSuccession } from '../../game/gameUtils';
import { SOCIAL_CLASSES } from '../../game/gameConstants';

const EXIT_LABEL: Record<string, string> = {
  mental_collapse: 'collasso mentale',
  economic_collapse: 'collasso economico',
  social_death: 'morte sociale',
  natural_death: 'morte naturale',
};

export function SuccessionScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const performSuccessionNow = useGameStore((s) => s.performSuccessionNow);
  if (!gameState || gameState.gameStatus !== 'succession') return null;

  const heirAge = Math.max(0, Math.floor(gameState.age) - (gameState.heir.bornAtParentAge ?? 0));
  const previewPatrimony = heirPatrimonyAfterSuccession(gameState.patrimony);
  const previewRep = heirReputationAfterSuccession(gameState.reputation);
  const cause = gameState.exitReason ? (EXIT_LABEL[gameState.exitReason] ?? gameState.exitReason) : '—';

  return (
    <VetroBackdrop mood="noir">
      <div className="safe-top" />
      <div style={{ height: 30 }} />
      <div style={{ padding: '22px 22px 0', textAlign: 'center' }}>
        <div className="mono caps" style={{
          fontSize: 10, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.36em', marginBottom: 10,
        }}>LA STIRPE CONTINUA</div>
        <div className="serif" style={{
          fontSize: 38, lineHeight: 0.92, color: '#fff', fontWeight: 500, letterSpacing: -0.7,
        }}>Successione</div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 13, color: 'rgba(255,255,255,0.55)',
          marginTop: 10, lineHeight: 1.4, maxWidth: 310, margin: '10px auto 0',
        }}>Una vita si conclude. La casata accumula il suo peso.</div>
      </div>

      <div style={{ padding: '24px 16px 0' }}>
        <GlassPanel padding="16px 18px">
          <div className="mono caps" style={{
            fontSize: 8.5, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.24em', marginBottom: 8,
          }}>USCITA DEL CAPOSTIPITE</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div className="serif" style={{ fontSize: 21, color: '#fff', fontWeight: 500, letterSpacing: -0.2, lineHeight: 1 }}>
                {gameState.dynasty.family}
              </div>
              <div className="mono caps" style={{ fontSize: 9, color: 'rgba(201,168,106,0.6)', letterSpacing: '0.18em', marginTop: 4 }}>
                GEN {toRoman(gameState.generation)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 24, color: '#fff', fontWeight: 500, lineHeight: 1 }}>
                {Math.floor(gameState.age)}
              </div>
              <div className="mono caps" style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.22em', marginTop: 3 }}>ANNI</div>
            </div>
          </div>
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px dashed rgba(255,255,255,0.18)' }}>
            <div className="mono caps" style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.22em' }}>CAUSA</div>
            <div className="serif" style={{
              fontStyle: 'italic', fontSize: 17, color: '#7BA0C4', marginTop: 4, fontWeight: 500,
            }}>{cause}</div>
          </div>
        </GlassPanel>
      </div>

      <div style={{ padding: '18px 16px 0' }}>
        <div className="mono caps" style={{
          fontSize: 8.5, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.26em', marginBottom: 8, paddingLeft: 2,
        }}>CESSIONE PATRIMONIALE</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <InheritCell label="PATRIMONIO" value={previewPatrimony} suffix="/100" sub={SOCIAL_CLASSES[socialClass(previewPatrimony)]} color="#C9A86A" />
          <InheritCell label="REPUTAZIONE" value={previewRep} suffix="/10" sub="Cognome che pesa" color="#D97757" />
          <InheritCell label="SALUTE MENTALE" value={5} suffix="/10" sub="Energia fresca" color="#7BA0C4" />
          <InheritCell label="SKILLS" value={0} suffix="/10" sub="Da costruire" color="#8FB48A" />
        </div>
      </div>

      <div style={{ padding: '18px 16px 0' }}>
        <GlassPanel accent="201,168,106" padding="16px 18px"
          style={{ background: 'linear-gradient(180deg, rgba(201,168,106,0.10), rgba(201,168,106,0.02))' }}>
          <div className="mono caps" style={{ fontSize: 9, color: '#C9A86A', letterSpacing: '0.28em', marginBottom: 10 }}>NUOVO CAPOSTIPITE</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="serif" style={{ fontSize: 23, color: '#fff', fontWeight: 500, letterSpacing: -0.3, lineHeight: 1 }}>
                {gameState.dynasty.family}
              </div>
              <div className="serif" style={{ fontStyle: 'italic', fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>
                erede primogenito · gen {toRoman(gameState.generation + 1)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 24, color: '#C9A86A', lineHeight: 1, fontWeight: 500 }}>{heirAge}</div>
              <div className="mono caps" style={{ fontSize: 8, color: 'rgba(201,168,106,0.65)', letterSpacing: '0.22em', marginTop: 3 }}>ANNI</div>
            </div>
          </div>
        </GlassPanel>
      </div>

      <div style={{ padding: '22px 16px max(env(safe-area-inset-bottom), 18px)' }}>
        <GlassButton primary sub="ASSUMI IL CONTROLLO DELLA CASATA" onClick={performSuccessionNow}>
          Continua con l'erede
        </GlassButton>
      </div>
    </VetroBackdrop>
  );
}

function InheritCell({ label, value, suffix, sub, color }: { label: string; value: number; suffix: string; sub: string; color: string }) {
  return (
    <div style={{
      padding: '12px 12px 14px', borderRadius: 14,
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.10)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
    }}>
      <div className="mono caps" style={{ fontSize: 8, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.18em', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span className="mono" style={{ fontSize: 24, color, lineHeight: 1, fontWeight: 500 }}>{value}</span>
        <span className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{suffix}</span>
      </div>
      {sub && (
        <div className="mono caps" style={{ fontSize: 7.5, color: 'rgba(255,255,255,0.45)', marginTop: 6, letterSpacing: '0.14em' }}>
          {sub}
        </div>
      )}
    </div>
  );
}
