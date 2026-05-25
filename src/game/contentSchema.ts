// Zod schema per il bundle canonical-1.0.0 (cards 01-10).
// Espone il parser canonico + la conversione canonical → internal Card.
import { z } from 'zod';
import type {
  Card, Choice, RequirementBlock, WeightModifier, StatusTransition, BranchEffects, SuccessCheck,
} from './gameTypes';

const operatorSchema = z.enum(['>', '>=', '<', '<=', '==', '!=']);
const statKeySchema = z.enum(['mentalHealth', 'patrimony', 'reputation', 'skills']);
const characterStatusSchema = z.enum([
  'child', 'student', 'unemployed', 'employee', 'manager', 'executive',
  'founder', 'ceo', 'investor', 'public_figure', 'retired',
]);
const lifePhaseSchema = z.enum([
  'dynastic_childhood', 'adolescence', 'formation', 'building', 'consolidation', 'legacy', 'decline',
]);

// ─── Requirements ricorsivi ───────────────────────────────────

export type RequirementBlockZ = {
  minAge?: number; maxAge?: number;
  minPatrimony?: number; maxPatrimony?: number;
  minReputation?: number; maxReputation?: number;
  minSkills?: number; maxSkills?: number;
  minMentalHealth?: number; maxMentalHealth?: number;
  hasHeir?: boolean;
  flagsAll?: string[]; flagsAny?: string[]; flagsNone?: string[];
  flags?: string[]; flagsNot?: string[];
  any?: RequirementBlockZ[];
  anyOf?: RequirementBlockZ[];
};

export const requirementBlockSchema: z.ZodType<RequirementBlockZ> = z.lazy(() => z.object({
  minAge: z.number().optional(),
  maxAge: z.number().optional(),
  minPatrimony: z.number().optional(),
  maxPatrimony: z.number().optional(),
  minReputation: z.number().optional(),
  maxReputation: z.number().optional(),
  minSkills: z.number().optional(),
  maxSkills: z.number().optional(),
  minMentalHealth: z.number().optional(),
  maxMentalHealth: z.number().optional(),
  hasHeir: z.boolean().optional(),
  // I bundle accettano vari sinonimi
  flagsAll: z.array(z.string()).optional(),
  flagsAny: z.array(z.string()).optional(),
  flagsNone: z.array(z.string()).optional(),
  flags: z.array(z.string()).optional(),
  flagsNot: z.array(z.string()).optional(),
  any: z.array(requirementBlockSchema).optional(),
  anyOf: z.array(requirementBlockSchema).optional(),
}).passthrough());

function normalizeRequirements(req: RequirementBlockZ | undefined): RequirementBlock | undefined {
  if (!req) return undefined;
  const flagsAll = mergeUnique(req.flagsAll, req.flags);
  const flagsNone = mergeUnique(req.flagsNone, req.flagsNot);
  const any = (req.anyOf ?? req.any)?.map(normalizeRequirements).filter(Boolean) as RequirementBlock[] | undefined;
  return {
    minAge: req.minAge, maxAge: req.maxAge,
    minPatrimony: req.minPatrimony, maxPatrimony: req.maxPatrimony,
    minReputation: req.minReputation, maxReputation: req.maxReputation,
    minSkills: req.minSkills, maxSkills: req.maxSkills,
    minMentalHealth: req.minMentalHealth, maxMentalHealth: req.maxMentalHealth,
    hasHeir: req.hasHeir,
    flagsAll: flagsAll?.length ? flagsAll : undefined,
    flagsAny: req.flagsAny?.length ? req.flagsAny : undefined,
    flagsNone: flagsNone?.length ? flagsNone : undefined,
    any: any?.length ? any : undefined,
  };
}

function mergeUnique(a?: string[], b?: string[]): string[] | undefined {
  if (!a && !b) return undefined;
  return Array.from(new Set([...(a ?? []), ...(b ?? [])]));
}

// ─── Weight modifiers ─────────────────────────────────────────
// Canonical: { type, add, condition: {...} }
// Anche legacy: { type, flag, add } (block_01 standalone)
const weightModifierCanonicalSchema = z.object({
  type: z.string(),
  add: z.number(),
  condition: z.record(z.string(), z.any()).optional(),
  // legacy flat
  flag: z.string().optional(),
  stat: statKeySchema.optional(),
  operator: operatorSchema.optional(),
  value: z.number().optional(),
}).passthrough();

function normalizeWeightModifier(raw: z.infer<typeof weightModifierCanonicalSchema>): WeightModifier | null {
  const c = (raw.condition ?? {}) as Record<string, unknown>;
  switch (raw.type) {
    case 'flag': {
      const flag = (c.flag ?? raw.flag) as string | undefined;
      if (!flag) return null;
      return { type: 'flag', flag, add: raw.add };
    }
    case 'notFlag': {
      const flag = (c.flag ?? raw.flag) as string | undefined;
      if (!flag) return null;
      return { type: 'notFlag', flag, add: raw.add };
    }
    case 'stat': {
      const stat = (c.stat ?? raw.stat) as WeightModifier['type'] extends 'stat' ? string : string;
      const operator = (c.operator ?? raw.operator) as RequirementBlock extends Record<string, unknown> ? string : string;
      const value = (c.value ?? raw.value) as number | undefined;
      if (!stat || !operator || value === undefined) return null;
      return { type: 'stat', stat: stat as 'patrimony', operator: operator as '>=', value, add: raw.add };
    }
    case 'lifePhase': {
      const lifePhase = c.lifePhase as string | undefined;
      if (!lifePhase) return null;
      return { type: 'lifePhase', lifePhase: lifePhase as 'building', add: raw.add };
    }
    case 'status': {
      const status = c.status as string | undefined;
      if (!status) return null;
      return { type: 'status', status: status as 'employee', add: raw.add };
    }
    case 'trajectory': {
      const trajectory = c.trajectory as string | undefined;
      if (!trajectory) return null;
      const operator = c.operator as string | undefined;
      const value = c.value as number | undefined;
      return {
        type: 'trajectory',
        trajectory: trajectory as 'founder',
        operator: operator as '>=' | undefined,
        value,
        add: raw.add,
      };
    }
    default:
      return null;
  }
}

// ─── Effects + branches ───────────────────────────────────────

const effectsSchema = z.object({
  mentalHealth: z.number().optional(),
  patrimony: z.number().optional(),
  reputation: z.number().optional(),
  skills: z.number().optional(),
  timeYears: z.number().min(0),
}).passthrough();

const branchEffectsSchema = z.object({
  mentalHealth: z.number().optional(),
  patrimony: z.number().optional(),
  reputation: z.number().optional(),
  skills: z.number().optional(),
  flagsAdd: z.array(z.string()).optional(),
  flagsRemove: z.array(z.string()).optional(),
}).passthrough();

// ─── successCheck ─────────────────────────────────────────────

const successCheckSchema = z.object({
  type: z.literal('weighted').optional(),
  baseChance: z.number(),
  difficulty: z.number(),
  statModifiers: z.object({
    skills: z.number().optional(),
    reputation: z.number().optional(),
    socialClass: z.number().optional(),
    mentalHealth: z.number().optional(),
    patrimony: z.number().optional(),
  }).optional(),
  flagModifiers: z.array(z.object({ flag: z.string(), add: z.number() })).optional(),
  minChance: z.number().optional(),
  maxChance: z.number().optional(),
}).passthrough();

// ─── Preview ─────────────────────────────────────────────────
const previewSchema = z.record(z.string(), z.union([z.string(), z.number()]));

// ─── Status transition ───────────────────────────────────────
const statusTransitionRuleSchema = z.union([
  z.object({ if: requirementBlockSchema, to: characterStatusSchema }),
  z.object({ elseTo: characterStatusSchema }),
]);

const statusTransitionSchema = z.union([
  z.object({ to: characterStatusSchema }),
  z.object({ type: z.literal('conditional'), rules: z.array(statusTransitionRuleSchema) }),
]);

// ─── Choice canonico ─────────────────────────────────────────
// Schema tollerante: i pack reali contengono dati sporchi (educationalFeedback null,
// flags.remove oggetto invece di array, trajectoryEffects come stringa, ecc).
// Tipiamo i campi sospetti come z.unknown() e li ripuliamo in normalizeChoice.
const choiceCanonicalSchema = z.object({
  id: z.string(),
  label: z.string(),
  effects: effectsSchema,
  preview: previewSchema.optional(),
  flags: z.unknown().optional(),
  flagsAdd: z.unknown().optional(),
  flagsRemove: z.unknown().optional(),
  trajectoryEffects: z.unknown().optional(),
  statusTransition: statusTransitionSchema.optional(),
  statusSet: characterStatusSchema.optional(),
  spawnHeir: z.boolean().optional(),
  successCheck: successCheckSchema.optional(),
  successEffects: branchEffectsSchema.optional(),
  failureEffects: branchEffectsSchema.optional(),
  educationalFeedback: z.union([z.string(), z.null()]).optional(),
}).passthrough();

function asStringArray(v: unknown): string[] | undefined {
  if (Array.isArray(v) && v.every((x) => typeof x === 'string')) return v as string[];
  return undefined;
}

function asTrajectoryEffects(v: unknown): Choice['trajectoryEffects'] | undefined {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return undefined;
  const valid = ['founder', 'corporate', 'leverage', 'reputation', 'ethical', 'heir'];
  const out: Record<string, number> = {};
  for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
    if (valid.includes(k) && typeof val === 'number') out[k] = val;
  }
  return Object.keys(out).length ? (out as Choice['trajectoryEffects']) : undefined;
}

function normalizeChoice(raw: z.infer<typeof choiceCanonicalSchema>): Choice {
  // flags può essere { add: [...], remove: [...] } oppure null/oggetto sporco
  const flagsObj = (raw.flags && typeof raw.flags === 'object' && !Array.isArray(raw.flags))
    ? raw.flags as Record<string, unknown>
    : {};
  const add = asStringArray(flagsObj.add) ?? asStringArray(raw.flagsAdd);
  const remove = asStringArray(flagsObj.remove) ?? asStringArray(raw.flagsRemove);
  const effects = raw.effects as Choice['effects'];
  return {
    id: raw.id,
    label: raw.label,
    effects,
    preview: raw.preview as Choice['preview'] | undefined,
    flagsAdd: add?.length ? add : undefined,
    flagsRemove: remove?.length ? remove : undefined,
    trajectoryEffects: asTrajectoryEffects(raw.trajectoryEffects),
    statusTransition: raw.statusTransition as StatusTransition | undefined,
    statusSet: raw.statusSet,
    spawnHeir: raw.spawnHeir,
    successCheck: raw.successCheck as SuccessCheck | undefined,
    successEffects: raw.successEffects as BranchEffects | undefined,
    failureEffects: raw.failureEffects as BranchEffects | undefined,
    educationalFeedback: raw.educationalFeedback ?? undefined,
  };
}

// ─── Card canonica ───────────────────────────────────────────
// Accetta sia il formato canonico (weight:{base,modifiers}, limits:{...}) sia il flat
const prioritySchema = z.enum(['A', 'B', 'C']);

const cardCanonicalSchema = z.object({
  id: z.string(),
  title: z.string(),
  text: z.string(),
  pool: z.array(z.string()).optional(),
  storyline: z.string().optional(),
  beat: z.string().optional(),
  tags: z.array(z.string()).optional(),
  lifePhases: z.array(lifePhaseSchema).optional(),
  statusRequired: z.array(characterStatusSchema).optional(),
  requirements: requirementBlockSchema.optional(),
  // canonico
  weight: z.object({
    base: z.number(),
    modifiers: z.array(weightModifierCanonicalSchema).optional(),
  }).optional(),
  limits: z.object({
    cooldownYears: z.number().min(0).nullable().optional(),
    maxOccurrences: z.number().int().min(1).nullable().optional(),
    priority: prioritySchema.optional(),
  }).optional(),
  // legacy flat
  weightBase: z.number().optional(),
  weightModifiers: z.array(weightModifierCanonicalSchema).optional(),
  cooldownYears: z.number().min(0).nullable().optional(),
  maxOccurrences: z.number().int().min(1).nullable().optional(),
  priority: prioritySchema.optional(),
  choices: z.array(choiceCanonicalSchema).min(2).max(4),
  educationalConcepts: z.array(z.string()).optional(),
  source: z.object({
    contentPackId: z.string().optional(),
    block: z.number().optional(),
  }).optional(),
  speaker: z.string().optional(),
  role: z.string().optional(),
  palette: z.enum(['burgundy', 'forest', 'ink', 'amber', 'ash', 'rust']).optional(),
}).passthrough();

function normalizeCard(raw: z.infer<typeof cardCanonicalSchema>): Card {
  const rawMods = raw.weight?.modifiers ?? raw.weightModifiers ?? [];
  const modifiers = rawMods
    .map(normalizeWeightModifier)
    .filter((m): m is WeightModifier => m !== null);
  return {
    id: raw.id,
    title: raw.title,
    text: raw.text,
    pool: raw.pool,
    storyline: raw.storyline,
    beat: raw.beat,
    tags: raw.tags,
    lifePhases: raw.lifePhases,
    statusRequired: raw.statusRequired,
    requirements: normalizeRequirements(raw.requirements),
    weightBase: raw.weight?.base ?? raw.weightBase ?? 1,
    weightModifiers: modifiers.length ? modifiers : undefined,
    cooldownYears: raw.limits?.cooldownYears ?? raw.cooldownYears ?? null,
    maxOccurrences: raw.limits?.maxOccurrences ?? raw.maxOccurrences ?? null,
    priority: raw.limits?.priority ?? raw.priority,
    choices: raw.choices.map(normalizeChoice),
    educationalConcepts: raw.educationalConcepts,
    sourcePackId: raw.source?.contentPackId,
    sourceBlock: raw.source?.block,
    speaker: raw.speaker,
    role: raw.role,
    palette: raw.palette,
  };
}

// ─── Bundle / Pack ───────────────────────────────────────────
// Il bundle "normalized" ha forma: { contentBundleId, schemaVersion, language, cards: [...], packs?, taxonomies? }
// I singoli pack hanno: { contentPackId, schemaVersion, language, cards: [...], taxonomies? }
export const contentBundleSchema = z.object({
  contentBundleId: z.string().optional(),
  contentPackId: z.string().optional(),
  schemaVersion: z.string(),
  language: z.string(),
  title: z.string().optional(),
  description: z.string().optional(),
  taxonomies: z.record(z.string(), z.any()).optional(),
  cards: z.array(cardCanonicalSchema),
}).passthrough();

export type ContentBundleParsed = z.infer<typeof contentBundleSchema>;

/** Parsa + normalizza un bundle/pack a internal Card[]. Lancia ZodError se invalido. */
export function parseBundle(raw: unknown): { cards: Card[]; bundleId: string } {
  const parsed = contentBundleSchema.parse(raw);
  return {
    cards: parsed.cards.map(normalizeCard),
    bundleId: parsed.contentBundleId ?? parsed.contentPackId ?? 'unknown',
  };
}

// Esposto per compatibilità con vecchi import
export const cardSchema = cardCanonicalSchema;
export const contentPackSchema = contentBundleSchema;
export type CardParsed = z.infer<typeof cardCanonicalSchema>;
