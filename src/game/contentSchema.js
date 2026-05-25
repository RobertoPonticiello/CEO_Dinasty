// Zod schema per il bundle canonical-1.0.0 (cards 01-10).
// Espone il parser canonico + la conversione canonical → internal Card.
import { z } from 'zod';
const operatorSchema = z.enum(['>', '>=', '<', '<=', '==', '!=']);
const statKeySchema = z.enum(['mentalHealth', 'patrimony', 'reputation', 'skills']);
const characterStatusSchema = z.enum([
    'child', 'student', 'unemployed', 'employee', 'manager', 'executive',
    'founder', 'ceo', 'investor', 'public_figure', 'retired',
]);
const lifePhaseSchema = z.enum([
    'dynastic_childhood', 'adolescence', 'formation', 'building', 'consolidation', 'legacy', 'decline',
]);
export const requirementBlockSchema = z.lazy(() => z.object({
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
function normalizeRequirements(req) {
    if (!req)
        return undefined;
    const flagsAll = mergeUnique(req.flagsAll, req.flags);
    const flagsNone = mergeUnique(req.flagsNone, req.flagsNot);
    const any = (req.anyOf ?? req.any)?.map(normalizeRequirements).filter(Boolean);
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
function mergeUnique(a, b) {
    if (!a && !b)
        return undefined;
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
function normalizeWeightModifier(raw) {
    const c = (raw.condition ?? {});
    switch (raw.type) {
        case 'flag': {
            const flag = (c.flag ?? raw.flag);
            if (!flag)
                return null;
            return { type: 'flag', flag, add: raw.add };
        }
        case 'notFlag': {
            const flag = (c.flag ?? raw.flag);
            if (!flag)
                return null;
            return { type: 'notFlag', flag, add: raw.add };
        }
        case 'stat': {
            const stat = (c.stat ?? raw.stat);
            const operator = (c.operator ?? raw.operator);
            const value = (c.value ?? raw.value);
            if (!stat || !operator || value === undefined)
                return null;
            return { type: 'stat', stat: stat, operator: operator, value, add: raw.add };
        }
        case 'lifePhase': {
            const lifePhase = c.lifePhase;
            if (!lifePhase)
                return null;
            return { type: 'lifePhase', lifePhase: lifePhase, add: raw.add };
        }
        case 'status': {
            const status = c.status;
            if (!status)
                return null;
            return { type: 'status', status: status, add: raw.add };
        }
        case 'trajectory': {
            const trajectory = c.trajectory;
            if (!trajectory)
                return null;
            const operator = c.operator;
            const value = c.value;
            return {
                type: 'trajectory',
                trajectory: trajectory,
                operator: operator,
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
function asStringArray(v) {
    if (Array.isArray(v) && v.every((x) => typeof x === 'string'))
        return v;
    return undefined;
}
function asTrajectoryEffects(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v))
        return undefined;
    const valid = ['founder', 'corporate', 'leverage', 'reputation', 'ethical', 'heir'];
    const out = {};
    for (const [k, val] of Object.entries(v)) {
        if (valid.includes(k) && typeof val === 'number')
            out[k] = val;
    }
    return Object.keys(out).length ? out : undefined;
}
function normalizeChoice(raw) {
    // flags può essere { add: [...], remove: [...] } oppure null/oggetto sporco
    const flagsObj = (raw.flags && typeof raw.flags === 'object' && !Array.isArray(raw.flags))
        ? raw.flags
        : {};
    const add = asStringArray(flagsObj.add) ?? asStringArray(raw.flagsAdd);
    const remove = asStringArray(flagsObj.remove) ?? asStringArray(raw.flagsRemove);
    const effects = raw.effects;
    return {
        id: raw.id,
        label: raw.label,
        effects,
        preview: raw.preview,
        flagsAdd: add?.length ? add : undefined,
        flagsRemove: remove?.length ? remove : undefined,
        trajectoryEffects: asTrajectoryEffects(raw.trajectoryEffects),
        statusTransition: raw.statusTransition,
        statusSet: raw.statusSet,
        spawnHeir: raw.spawnHeir,
        successCheck: raw.successCheck,
        successEffects: raw.successEffects,
        failureEffects: raw.failureEffects,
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
function normalizeCard(raw) {
    const rawMods = raw.weight?.modifiers ?? raw.weightModifiers ?? [];
    const modifiers = rawMods
        .map(normalizeWeightModifier)
        .filter((m) => m !== null);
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
/** Parsa + normalizza un bundle/pack a internal Card[]. Lancia ZodError se invalido. */
export function parseBundle(raw) {
    const parsed = contentBundleSchema.parse(raw);
    return {
        cards: parsed.cards.map(normalizeCard),
        bundleId: parsed.contentBundleId ?? parsed.contentPackId ?? 'unknown',
    };
}
// Esposto per compatibilità con vecchi import
export const cardSchema = cardCanonicalSchema;
export const contentPackSchema = contentBundleSchema;
