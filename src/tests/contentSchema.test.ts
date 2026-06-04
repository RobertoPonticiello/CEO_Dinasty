import { describe, expect, it } from 'vitest';
import { parseBundle, contentBundleSchema } from '../game/contentSchema';
import { getAllCards } from '../game/contentLoader';
import bundle from '../content/dynasty_ceo_content_packs_01_10_normalized.json';

describe('contentBundleSchema (canonical 01-10)', () => {
  it('valida il bundle ufficiale 01-10', () => {
    const result = contentBundleSchema.safeParse(bundle);
    if (!result.success) console.error(result.error.format());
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

  it('TUTTE le carte di TUTTI i pack hanno esattamente 2 scelte (gioco swipe-only)', () => {
    // Il gameplay è swipe sinistra/destra: carte con !=2 scelte bloccano l'app
    // perché l'utente non ha modo di selezionare la terza/quarta opzione.
    const cards = getAllCards();
    const broken = cards.filter((c) => c.choices.length !== 2);
    if (broken.length > 0) {
      console.error('Carte con choices.length !=2:', broken.map((c) => `${c.id} (${c.choices.length})`));
    }
    expect(broken).toEqual([]);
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
