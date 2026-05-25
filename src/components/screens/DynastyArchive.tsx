import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassPanel, GlassButton, toRoman } from '../game/VetroChrome';
import { listCompletedRuns } from '../../services/saves';
import type { CompletedRunRow } from '../../services/db';
import { EventLog } from '../game/EventLog';
import type { EventLogEntry } from '../../game/gameTypes';

function historyToLog(state: NonNullable<ReturnType<typeof useGameStore['getState']>['gameState']>): EventLogEntry[] {
  return state.cardHistory.map((h, i) => ({
    id: `${h.cardId}-${i}`,
    generation: h.generation,
    age: h.shownAtAge,
    cardId: h.cardId,
    cardTitle: h.cardId,
    choiceId: h.choiceId,
    choiceLabel: h.choiceId,
    kind: 'choice',
  }));
}

export function DynastyArchive() {
  const goToStart = useGameStore((s) => s.goToStart);
  const currentRun = useGameStore((s) => s.gameState);
  const [runs, setRuns] = useState<CompletedRunRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const list = await listCompletedRuns();
        if (active) setRuns(list);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <VetroBackdrop mood="archive">
      <div className="safe-top" />
      <div style={{ height: 30 }} />
      <div style={{
        padding: '14px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.10)',
      }}>
        <div className="mono caps" style={{
          fontSize: 9, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.28em', marginBottom: 4,
        }}>ARCHIVIO DINASTICO</div>
        <div className="serif" style={{
          fontSize: 26, lineHeight: 0.95, color: '#fff', fontWeight: 500, letterSpacing: -0.4,
        }}>Le casate</div>
        <div className="serif" style={{
          fontStyle: 'italic', fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4,
        }}>
          {runs.length === 0 ? 'Nessuna dinastia conclusa ancora.' : `${runs.length} casate registrate.`}
        </div>
      </div>

      <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 220px)', padding: '14px 16px 100px' }}>
        {currentRun && currentRun.gameStatus === 'playing' && (
          <GlassPanel padding="14px 16px" accent="143,180,138" style={{ marginBottom: 14 }}>
            <div className="mono caps" style={{ fontSize: 9, color: '#8FB48A', letterSpacing: '0.22em' }}>
              CASATA ATTIVA
            </div>
            <div className="serif" style={{ fontSize: 20, color: '#fff', marginTop: 4, fontWeight: 500 }}>
              {currentRun.dynasty.family} · GEN {toRoman(currentRun.generation)}
            </div>
            <div className="serif" style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', marginTop: 2 }}>
              « {currentRun.dynasty.motto} »
            </div>
            <div style={{ marginTop: 10 }}>
              <EventLog entries={historyToLog(currentRun)} max={6} />
            </div>
          </GlassPanel>
        )}

        {loading && (
          <div className="serif" style={{ color: 'rgba(255,255,255,0.5)', fontStyle: 'italic', padding: '40px 8px', textAlign: 'center' }}>
            Lettura del registro…
          </div>
        )}

        {!loading && runs.map((r) => (
          <GlassPanel key={r.id} padding="14px 16px" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div className="serif" style={{ fontSize: 18, color: '#fff', fontWeight: 500 }}>
                {r.family}
              </div>
              <div className="mono caps" style={{ fontSize: 9, color: r.outcome === 'victory' ? '#C9A86A' : '#D27272', letterSpacing: '0.2em' }}>
                {r.outcome === 'victory' ? 'APOTEOSI' : 'ESTINTA'}
              </div>
            </div>
            <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
              {r.generations} gen · max patr {r.maxPatrimony} · max rep {r.maxReputation}
            </div>
            {r.exitReason && (
              <div className="serif" style={{ fontSize: 12, color: 'rgba(123,160,196,0.85)', fontStyle: 'italic', marginTop: 4 }}>
                {r.exitReason}
              </div>
            )}
          </GlassPanel>
        ))}
      </div>

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '12px 16px max(env(safe-area-inset-bottom), 14px)',
        background: 'linear-gradient(180deg, transparent, rgba(10,11,20,0.9) 40%)',
      }}>
        <GlassButton sub="TORNA ALLA SCHERMATA INIZIALE" onClick={goToStart}>
          Indietro
        </GlassButton>
      </div>
    </VetroBackdrop>
  );
}
