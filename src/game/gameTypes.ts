// Tipi core post-migrazione al content bundle canonical-1.0.0 (blocchi 01-10).
// Internal model normalizzato. Il loader converte il bundle canonico → internal.

export type StatKey = 'mentalHealth' | 'patrimony' | 'reputation' | 'skills';

export type LifePhase =
  | 'dynastic_childhood'
  | 'adolescence'
  | 'formation'
  | 'building'
  | 'consolidation'
  | 'legacy'
  | 'decline';

export type CharacterStatus =
  | 'child'
  | 'student'
  | 'unemployed'
  | 'employee'
  | 'manager'
  | 'executive'      // nuovo (blocco 03+)
  | 'founder'
  | 'ceo'
  | 'investor'
  | 'public_figure'  // nuovo (blocco 05+)
  | 'retired';

export type TrajectoryKey =
  | 'founder'
  | 'corporate'
  | 'leverage'
  | 'reputation'
  | 'ethical'
  | 'heir';

export type GameStatus = 'playing' | 'succession' | 'game_over' | 'victory';

export type ExitReason =
  | 'mental_collapse'
  | 'economic_collapse'
  | 'social_death'
  | 'natural_death';

export type SocialClass = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type Operator = '>' | '>=' | '<' | '<=' | '==' | '!=';

export type PreviewDirection =
  | 'up' | 'up2' | 'down' | 'down2'
  | 'flat' | 'unknown' | 'risk'
  | 'low' | 'medium' | 'high' | 'very_high' | 'extreme'
  | 'stable' | 'yes';

export type Priority = 'A' | 'B' | 'C';

// ─── Effects / Preview ────────────────────────────────────────

export interface Effects {
  mentalHealth?: number;
  patrimony?: number;
  reputation?: number;
  skills?: number;
  timeYears: number;
}

export type ChoicePreview = Record<string, PreviewDirection | string | number>;

// ─── Requirements (ricorsivi) ─────────────────────────────────

export interface RequirementBlock {
  minAge?: number;
  maxAge?: number;
  minPatrimony?: number;
  maxPatrimony?: number;
  minReputation?: number;
  maxReputation?: number;
  minSkills?: number;
  maxSkills?: number;
  minMentalHealth?: number;
  maxMentalHealth?: number;
  // Erede
  hasHeir?: boolean;
  // Flag
  flagsAll?: string[];        // tutti presenti
  flagsAny?: string[];        // almeno uno presente
  flagsNone?: string[];       // nessuno presente
  // Disgiunzioni
  any?: RequirementBlock[];   // almeno un blocco deve passare (alias di anyOf)
}

// ─── Weight modifiers ─────────────────────────────────────────

export type WeightModifier =
  | { type: 'flag';       flag: string;       add: number }
  | { type: 'notFlag';    flag: string;       add: number }
  | { type: 'stat';       stat: StatKey;       operator: Operator; value: number; add: number }
  | { type: 'lifePhase';  lifePhase: LifePhase; add: number }
  | { type: 'status';     status: CharacterStatus; add: number }
  | { type: 'trajectory'; trajectory: TrajectoryKey; operator?: Operator; value?: number; add: number };

// ─── Success check ────────────────────────────────────────────

export interface SuccessCheck {
  type?: 'weighted';
  baseChance: number;
  difficulty: number;
  statModifiers?: {
    skills?: number;
    reputation?: number;
    socialClass?: number;
    mentalHealth?: number;
    patrimony?: number;
  };
  flagModifiers?: Array<{ flag: string; add: number }>;
  minChance?: number;
  maxChance?: number;
}

// successEffects/failureEffects nel bundle includono opzionalmente flagsAdd/flagsRemove
export interface BranchEffects {
  mentalHealth?: number;
  patrimony?: number;
  reputation?: number;
  skills?: number;
  flagsAdd?: string[];
  flagsRemove?: string[];
}

// ─── Status transition ────────────────────────────────────────

export type StatusTransitionRule =
  | { if: RequirementBlock; to: CharacterStatus }
  | { elseTo: CharacterStatus };

export type StatusTransition =
  | { to: CharacterStatus }
  | { type: 'conditional'; rules: StatusTransitionRule[] };

// ─── Choice ───────────────────────────────────────────────────

export interface Choice {
  id: string;
  label: string;
  effects: Effects;
  preview?: ChoicePreview;
  flagsAdd?: string[];
  flagsRemove?: string[];
  trajectoryEffects?: Partial<Record<TrajectoryKey, number>>;
  statusTransition?: StatusTransition;
  /** Alias usato da alcuni pack: status diretto da settare */
  statusSet?: CharacterStatus;
  spawnHeir?: boolean;
  successCheck?: SuccessCheck;
  successEffects?: BranchEffects;
  failureEffects?: BranchEffects;
  educationalFeedback?: string;
}

// ─── Card ─────────────────────────────────────────────────────

export interface Card {
  id: string;
  title: string;
  text: string;
  pool?: string[];
  storyline?: string;
  beat?: string;
  tags?: string[];
  lifePhases?: LifePhase[];
  statusRequired?: CharacterStatus[];
  requirements?: RequirementBlock;
  weightBase: number;
  weightModifiers?: WeightModifier[];
  cooldownYears?: number | null;
  maxOccurrences?: number | null;
  priority?: Priority;
  choices: Choice[];
  educationalConcepts?: string[];
  // Provenienza (per debug / future analitiche)
  sourcePackId?: string;
  sourceBlock?: number;
  // Visivi opzionali
  speaker?: string;
  role?: string;
  palette?: 'burgundy' | 'forest' | 'ink' | 'amber' | 'ash' | 'rust';
}

export interface ContentPackTaxonomies {
  stats?: Record<string, { label: string; min: number; max: number; initial: number }>;
  lifePhases?: Record<string, { ageMin: number; ageMax: number; label: string }>;
  statuses?: Record<string, string>;
  trajectoryScores?: string[];
  educationalConcepts?: Record<string, string>;
}

export interface ContentPack {
  contentPackId: string;
  schemaVersion: string;
  language: string;
  title?: string;
  description?: string;
  designNotes?: string[];
  taxonomies?: ContentPackTaxonomies;
  cards: Card[];
}

// ─── GameState ───────────────────────────────────────────────

export interface CardHistoryEntry {
  cardId: string;
  shownAtAge: number;
  generation: number;
  choiceId?: string;
  /** Esito di un eventuale successCheck su quella scelta. */
  outcome?: 'success' | 'failure';
}

export interface HeirState {
  exists: boolean;
  bornAtParentAge?: number;
}

export interface DynastyState {
  family: string;
  motto: string;
  generation: number;
  yearStart: number;
}

export interface RunStats {
  maxPatrimony: number;
  maxReputation: number;
  generationsReached: number;
}

/**
 * Modalità IMPRESA: si attiva quando il personaggio fonda/guida un'impresa.
 * Mentre è attiva, l'EventCard mostra un bagliore arancione e le carte enterprise
 * pesano di più. Due successCheck falliti consecutivi → exit forzato.
 */
export interface EnterpriseModeState {
  active: boolean;
  sinceAge: number | null;
  stage: 'idea' | 'mvp' | 'first_users' | 'growth' | 'scaling' | 'exit' | null;
  failedChecks: number;
}

export interface GameState {
  dynasty: DynastyState;
  generation: number;
  age: number;
  mentalHealth: number;
  patrimony: number;
  reputation: number;
  skills: number;
  status: CharacterStatus;
  flags: string[];
  trajectoryScores: Record<TrajectoryKey, number>;
  heir: HeirState;
  cardHistory: CardHistoryEntry[];
  currentCardId?: string;
  lastEducationalFeedback?: string | null;
  /** Risultato dell'ultimo successCheck — utile per UI/log. */
  lastOutcome?: 'success' | 'failure' | null;
  gameStatus: GameStatus;
  exitReason?: ExitReason | null;
  runStats: RunStats;

  // ── Nuovi sistemi ─────────────────────────────────────────
  /** Capitale dovuto. Decade patrimonio finché > 0. */
  debt: number;
  /** Età in cui è apparsa l'ultima carta "Estingui debito" — per cooldown 5y. */
  lastDebtRepayAge: number | null;
  /** Modalità IMPRESA. */
  enterpriseMode: EnterpriseModeState;
}

export interface EventLogEntry {
  id: string;
  generation: number;
  age: number;
  cardId: string;
  cardTitle: string;
  choiceId?: string;
  choiceLabel?: string;
  kind?: 'choice' | 'birth' | 'class' | 'death' | 'victory' | 'succession';
}
