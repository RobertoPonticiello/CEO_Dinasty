import { describe, expect, it } from 'vitest';
import { parseBundle, contentBundleSchema } from '../game/contentSchema';
import bundle from '../content/dynasty_ceo_content_packs_01_10_normalized.json';
describe('contentBundleSchema (canonical 01-10)', () => {
    it('valida il bundle ufficiale 01-10', () => {
        const result = contentBundleSchema.safeParse(bundle);
        if (!result.success)
            console.error(result.error.format());
        expect(result.success).toBe(true);
    });
    it('parseBundle produce >= 350 carte', () => {
        const { cards } = parseBundle(bundle);
        expect(cards.length).toBeGreaterThanOrEqual(350);
    });
    it('parseBundle normalizza weight.base → weightBase', () => {
        const { cards } = parseBundle(bundle);
        const sample = cards.find((c) => c.id === 'foundation_family_budget_01');
        expect(sample?.weightBase).toBe(8);
    });
    it('rifiuta un bundle senza cards', () => {
        const result = contentBundleSchema.safeParse({
            schemaVersion: '0.1.0', language: 'it',
        });
        expect(result.success).toBe(false);
    });
    it('rifiuta una carta con una sola choice', () => {
        const result = contentBundleSchema.safeParse({
            schemaVersion: '0.1.0', language: 'it',
            cards: [{
                    id: 'c', title: 't', text: 't',
                    weight: { base: 1 },
                    choices: [{ id: 'a', label: 'A', effects: { timeYears: 1 } }],
                }],
        });
        expect(result.success).toBe(false);
    });
});
