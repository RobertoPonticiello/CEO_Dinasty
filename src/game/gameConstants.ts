import type { GameState, SocialClass, StatKey, TrajectoryKey, CharacterStatus } from './gameTypes';

export const STAT_RANGES: Record<StatKey, { min: number; max: number }> = {
  mentalHealth: { min: 0, max: 10 },
  patrimony: { min: 0, max: 100 },
  reputation: { min: 0, max: 10 },
  skills: { min: 0, max: 10 },
};

export const INITIAL_STATS = {
  age: 0,
  mentalHealth: 5,
  patrimony: 10,
  reputation: 5,
  skills: 0,
};

export const VICTORY_THRESHOLDS = {
  patrimony: 100,
  reputation: 8,
};

/** Flag esplicito che chiude la run in vittoria (Blocco 10). */
export const VICTORY_FLAG = 'victory_dynasty_dominant';

// ─── Debito ──────────────────────────────────────────────────

/**
 * Quando una scelta aggiunge uno di questi flag, viene contratto un debito
 * dell'importo associato. Il debito decade il patrimonio ogni anno.
 */
export const DEBT_FLAG_AMOUNTS: Record<string, number> = {
  education_debt: 15,
  leverage_debt: 25,
  leverage_taken: 20,
  family_funded_loss: 10,
  debt_backed_growth: 20,
  missed_payment: 10,
  margin_call_pledged: 15,
  default_history: 30,
};

/** Tasso di interesse implicito (frazione di debito che erode il patrimonio per anno). */
export const DEBT_ANNUAL_INTEREST_RATE = 0.08;

/** Cooldown della carta "Estingui il debito". */
export const DEBT_REPAY_COOLDOWN_YEARS = 5;

/** Flag emesso da repay parziale/totale per evitare doppia esecuzione. */
export const DEBT_REPAID_FLAG = 'debt_repaid_marker';

/** Emblema visivo: la flag virtuale di stato debito. Aggiunta/rimossa dal motore. */
export const EMBLEM_DEBT = 'emblem_indebted';
/** Emblema Modalità IMPRESA. */
export const EMBLEM_ENTERPRISE = 'emblem_enterprise_mode';
/** Emblema Maturità/Consapevolezza: sblocca la lettura dei numeri sulle stat. */
export const EMBLEM_MATURITY = 'emblem_maturity';

/** Soglie per sbloccare l'emblema Maturità: skills > 7 OR age >= 50. */
export const MATURITY_SKILLS_THRESHOLD = 7;
export const MATURITY_AGE_THRESHOLD = 50;

/** Helper che dice se il personaggio ha raggiunto la maturità. */
export function hasMaturity(skills: number, age: number): boolean {
  return skills > MATURITY_SKILLS_THRESHOLD || age >= MATURITY_AGE_THRESHOLD;
}

// ─── Modalità IMPRESA ────────────────────────────────────────

/** Status che attivano automaticamente la Modalità IMPRESA. */
export const ENTERPRISE_STATUSES: readonly string[] = ['founder', 'ceo'];

/** Se accumuli questo numero di fallimenti consecutivi mentre sei in IMPRESA, esci. */
export const ENTERPRISE_MAX_FAILED_CHECKS = 2;

/** Tag che identificano carte di test impresa (dove un fallimento è grave). */
export const ENTERPRISE_TEST_TAGS: readonly string[] = ['startup', 'founder', 'ceo', 'scaling', 'growth'];

/** Tag dei buff impresa (peso boostato mentre in modalità). */
export const ENTERPRISE_BUFF_TAGS: readonly string[] = ['startup_buff', 'founder_perk', 'enterprise_bonus'];

export const TRAJECTORY_KEYS: TrajectoryKey[] = [
  'founder', 'corporate', 'leverage', 'reputation', 'ethical', 'heir',
];

export const SOCIAL_CLASSES: Record<SocialClass, string> = {
  0: 'Sopravvivenza critica',
  1: 'Classe bassa',
  2: 'Stabilità modesta',
  3: 'Piccola borghesia',
  4: 'Borghesia',
  5: 'Alta borghesia',
  6: 'Elite professionale',
  7: 'Capitale imprenditoriale',
  8: 'Grande capitale',
  9: 'Oligarchia',
  10: 'Dinastia dominante',
};

export const SUCCESSION_COSTS: Record<number, number> = {
  0: 0, 1: 0, 2: 0, 3: 0,
  4: 5, 5: 5, 6: 5,
  7: 10, 8: 10,
  9: 15, 10: 15,
};

export const CRISIS_THRESHOLDS = {
  mentalHealth: 1,
  patrimony: 5,
  reputation: 1,
};

export const NATURAL_DEATH_CHANCES = [
  { from: 70, to: 79, chance: 0.05 },
  { from: 80, to: 89, chance: 0.12 },
  { from: 90, to: 99, chance: 0.25 },
];

// Quando un personaggio supera questa età senza status coerente, viene promosso a student.
export const STUDENT_TRANSITION_AGE = 14;

// Età alla quale un personaggio child viene considerato non-più-child se ancora privo di status.
export const ADULT_DEFAULT_AGE = 19;

export const DEFAULT_TRAJECTORY_SCORES = (): Record<TrajectoryKey, number> =>
  TRAJECTORY_KEYS.reduce((acc, k) => ({ ...acc, [k]: 0 }), {} as Record<TrajectoryKey, number>);

export const FAMILY_NAMES = [
  'Marchetti', 'Veronese', 'Castelnuovo', 'Tassinari', 'Ardenti',
  'Solari', 'Mancuso', 'Volpi', 'Aldobrandi', 'Pasolini',
  'Rovetta', 'Saraceni', 'Castigliano', 'Brandolini', 'Della Valle',
];

export const FAMILY_MOTTOS = [
  'Tempus pecunia est',
  'Non sine sanguine',
  'Per aspera ad lucrum',
  'Sub auro silentium',
  'In perpetuum',
  'Sola virtus invicta',
];

export const INITIAL_STATUS: CharacterStatus = 'child';

export function DEFAULT_INITIAL_STATE(family: string, motto: string, year: number): GameState {
  return {
    dynasty: { family, motto, generation: 1, yearStart: year },
    generation: 1,
    age: INITIAL_STATS.age,
    mentalHealth: INITIAL_STATS.mentalHealth,
    patrimony: INITIAL_STATS.patrimony,
    reputation: INITIAL_STATS.reputation,
    skills: INITIAL_STATS.skills,
    status: INITIAL_STATUS,
    flags: [],
    trajectoryScores: DEFAULT_TRAJECTORY_SCORES(),
    heir: { exists: false },
    cardHistory: [],
    currentCardId: undefined,
    lastEducationalFeedback: null,
    gameStatus: 'playing',
    exitReason: null,
    runStats: {
      maxPatrimony: INITIAL_STATS.patrimony,
      maxReputation: INITIAL_STATS.reputation,
      generationsReached: 1,
    },
    debt: 0,
    lastDebtRepayAge: null,
    enterpriseMode: { active: false, sinceAge: null, stage: null, failedChecks: 0 },
  };
}
