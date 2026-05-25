// CVScreen — la storia del personaggio in formato curriculum.
// Mostra: identità, stat con valori numerici espliciti, emblemi, fase di vita,
// timeline scelte chiave raggruppate per fase, sezioni educational.
import { useMemo } from 'react';
import { useGameStore } from '../../store/gameStore';
import { VetroBackdrop, GlassPanel, GlassButton, toRoman } from '../game/VetroChrome';
import { EmblemsRow } from '../game/Emblems';
import { socialClass, getLifePhase } from '../../game/gameUtils';
import { SOCIAL_CLASSES } from '../../game/gameConstants';
import { getAllCards } from '../../game/contentLoader';
import type { Card, CardHistoryEntry, LifePhase, StatKey } from '../../game/gameTypes';

const STAT_META: Record<StatKey, { label: string; color: string; max: number }> = {
  mentalHealth: { label: 'Salute mentale', color: '#7BA0C4', max: 10 },
  patrimony:    { label: 'Patrimonio',     color: '#C9A86A', max: 100 },
  reputation:   { label: 'Reputazione',    color: '#D97757', max: 10 },
  skills:       { label: 'Skills',         color: '#8FB48A', max: 10 },
};

const STATUS_LABEL: Record<string, string> = {
  child: 'Infanzia', student: 'Studente', unemployed: 'In cerca',
  employee: 'Dipendente', manager: 'Manager', executive: 'Executive',
  founder: 'Founder', ceo: 'CEO', investor: 'Investitore',
  public_figure: 'Personalità pubblica', retired: 'Ritirato',
};

const PHASE_LABEL: Record<LifePhase, string> = {
  dynastic_childhood: 'Fase dinastica (0-13)',
  adolescence: 'Adolescenza (14-18)',
  formation: 'Formazione (19-25)',
  building: 'Costruzione (26-40)',
  consolidation: 'Consolidamento (41-65)',
  legacy: 'Legacy (66-80)',
  decline: 'Declino (81-100)',
};

const PHASE_ORDER: LifePhase[] = [
  'dynastic_childhood', 'adolescence', 'formation', 'building', 'consolidation', 'legacy', 'decline',
];

interface ResolvedEntry {
  entry: CardHistoryEntry;
  card?: Card;
}

export function CVScreen() {
  const gameState = useGameStore((s) => s.gameState);
  const goToGame = useGameStore((s) => s.goToGame);

  const cardsById = useMemo(() => {
    const map = new Map<string, Card>();
    for (const c of getAllCards()) map.set(c.id, c);
    return map;
  }, []);

  if (!gameState) {
    return (
      <VetroBackdrop mood="archive">
        <div className="safe-top" />
        <div style={{ padding: '40vh 24px', textAlign: 'center' }} className="serif">
          <span style={{ fontStyle: 'italic', color: 'rgba(234,230,221,0.6)' }}>Nessuna partita attiva.</span>
        </div>
      </VetroBackdrop>
    );
  }

  // Raggruppa la cardHistory della generazione corrente per fase di vita.
  const currentGen = gameState.generation;
  const entriesByPhase = new Map<LifePhase, ResolvedEntry[]>();
  for (const e of gameState.cardHistory) {
    if (e.generation !== currentGen) continue;
    const phase = getLifePhase(e.shownAtAge);
    const list = entriesByPhase.get(phase) ?? [];
    list.push({ entry: e, card: cardsById.get(e.cardId) });
    entriesByPhase.set(phase, list);
  }

  const sc = socialClass(gameState.patrimony);
  const trajectory = Object.entries(gameState.trajectoryScores)
    .filter(([, v]) => v > 0)
    .sort(([, a], [, b]) => b - a);

  return (
    <VetroBackdrop mood="archive">
      <div className="safe-top" />
      <div style={{ height: 16 }} />

      <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 90px)', padding: '0 16px 110px' }}>
        {/* Identità */}
        <div style={{ padding: '4px 2px 14px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
          <div className="mono caps" style={{ fontSize: 9, color: 'rgba(201,168,106,0.7)', letterSpacing: '0.28em', marginBottom: 4 }}>
            CURRICULUM · GEN {toRoman(gameState.generation)}
          </div>
          <div className="serif" style={{ fontSize: 28, color: '#fff', fontWeight: 500, lineHeight: 1.0, letterSpacing: -0.4 }}>
            {gameState.dynasty.family}
          </div>
          <div className="serif" style={{ fontSize: 13, color: '#C9A86A', fontStyle: 'italic', marginTop: 4 }}>
            « {gameState.dynasty.motto} »
          </div>
          <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 8 }}>
            {Math.floor(gameState.age)} anni · {STATUS_LABEL[gameState.status] ?? gameState.status} · {SOCIAL_CLASSES[sc]}
          </div>
          <div style={{ marginTop: 10 }}>
            <EmblemsRow state={gameState} />
          </div>
        </div>

        {/* Stat dettaglio */}
        <Section title="STATISTICHE">
          <GlassPanel padding="14px 16px">
            {(['mentalHealth', 'patrimony', 'reputation', 'skills'] as StatKey[]).map((k) => {
              const meta = STAT_META[k];
              const value = gameState[k];
              const pct = Math.max(0, Math.min(1, value / meta.max));
              return (
                <div key={k} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 5 }}>
                    <span className="serif" style={{ fontSize: 13, color: '#fff' }}>{meta.label}</span>
                    <span>
                      <span className="mono" style={{ fontSize: 16, color: meta.color, fontWeight: 600 }}>{value}</span>
                      <span className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginLeft: 2 }}>
                        /{meta.max}
                      </span>
                    </span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{
                      width: `${pct * 100}%`, height: '100%',
                      background: meta.color, boxShadow: `0 0 6px ${meta.color}80`,
                    }} />
                  </div>
                </div>
              );
            })}
            {gameState.debt > 0 && (
              <div style={{
                marginTop: 8, padding: '8px 10px', borderRadius: 8,
                background: 'rgba(210,114,114,0.08)', border: '1px solid rgba(210,114,114,0.32)',
              }}>
                <span className="mono caps" style={{ fontSize: 9, color: '#D27272', letterSpacing: '0.18em' }}>
                  DEBITO IN CORSO
                </span>
                <span className="mono" style={{ fontSize: 14, color: '#D27272', marginLeft: 8 }}>{gameState.debt}</span>
                <span className="mono" style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', marginLeft: 6 }}>
                  · erosione annuale automatica
                </span>
              </div>
            )}
          </GlassPanel>
        </Section>

        {/* Traiettorie */}
        {trajectory.length > 0 && (
          <Section title="TRAIETTORIE PROFESSIONALI">
            <GlassPanel padding="12px 14px">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {trajectory.map(([k, v]) => (
                  <div key={k} style={{
                    padding: '8px 10px', borderRadius: 8,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.10)',
                  }}>
                    <div className="mono caps" style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.18em' }}>
                      {k}
                    </div>
                    <div className="mono" style={{ fontSize: 16, color: '#C9A86A', fontWeight: 600, marginTop: 3 }}>
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </Section>
        )}

        {/* Timeline scelte chiave */}
        <Section title="STORIA PROFESSIONALE">
          {PHASE_ORDER.map((phase) => {
            const list = entriesByPhase.get(phase);
            if (!list || list.length === 0) return null;
            return (
              <div key={phase} style={{ marginBottom: 14 }}>
                <div className="mono caps" style={{
                  fontSize: 8.5, color: '#C9A86A', letterSpacing: '0.22em', marginBottom: 6, paddingLeft: 2,
                }}>
                  {PHASE_LABEL[phase]}
                </div>
                <GlassPanel padding="6px 14px">
                  {list.map(({ entry, card }, idx) => {
                    const title = card?.title ?? entry.cardId;
                    const choice = card?.choices.find((c) => c.id === entry.choiceId);
                    const last = idx === list.length - 1;
                    return (
                      <div key={`${entry.cardId}-${idx}`} style={{
                        padding: '10px 0',
                        borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.08)',
                        display: 'flex', gap: 10, alignItems: 'flex-start',
                      }}>
                        <span className="mono" style={{
                          fontSize: 10, color: 'rgba(255,255,255,0.4)',
                          width: 32, flexShrink: 0, paddingTop: 2,
                        }}>{entry.shownAtAge}a</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="serif" style={{ fontSize: 13, color: '#fff', fontWeight: 500, lineHeight: 1.2 }}>
                            {title}
                          </div>
                          {choice && (
                            <div className="serif" style={{
                              fontSize: 11.5, color: 'rgba(234,230,221,0.65)', fontStyle: 'italic', marginTop: 2,
                            }}>
                              → {choice.label}
                            </div>
                          )}
                          {entry.outcome && (
                            <div className="mono caps" style={{
                              display: 'inline-block', marginTop: 4,
                              fontSize: 7.5, letterSpacing: '0.18em',
                              color: entry.outcome === 'success' ? '#8FB48A' : '#D27272',
                            }}>
                              {entry.outcome === 'success' ? '◯ ESITO POSITIVO' : '✕ ESITO NEGATIVO'}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </GlassPanel>
              </div>
            );
          })}
          {[...entriesByPhase.values()].every((l) => l.length === 0) && (
            <div className="serif" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.5)', padding: '20px 4px' }}>
              Nessuna voce ancora — la carriera è appena iniziata.
            </div>
          )}
        </Section>
      </div>

      {/* CTA torna alla partita */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '12px 16px max(env(safe-area-inset-bottom), 14px)',
        background: 'linear-gradient(180deg, transparent, rgba(10,11,20,0.92) 40%)',
      }}>
        <GlassButton primary sub="CHIUDI IL DOSSIER" onClick={goToGame}>
          Torna alla partita
        </GlassButton>
      </div>
    </VetroBackdrop>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: 18 }}>
      <div className="mono caps" style={{
        fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.28em', marginBottom: 8, paddingLeft: 2,
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}
