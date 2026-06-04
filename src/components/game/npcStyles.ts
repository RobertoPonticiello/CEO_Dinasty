// Mappa storyline NPC → colore del bagliore della carta.
// Usata da EventCard per dipingere il bagliore di un colore caratteristico
// del personaggio incontrato.
import type { Card } from '../../game/gameTypes';

export interface NpcGlowSpec {
  /** Tinta principale in formato hex per bordi e text-shadow. */
  color: string;
  /** Tinta R,G,B in formato CSV per glow box-shadow con alpha dinamica. */
  rgb: string;
}

/**
 * Per ogni storyline NPC del pack 12 (e estensibili in futuro), il colore
 * del bagliore della carta.
 */
const STORYLINE_NPC_GLOW: Record<string, NpcGlowSpec> = {
  duchess:       { color: '#9B3850', rgb: '155,56,80' },     // burgundy intenso
  uni_friend:    { color: '#4A8C5A', rgb: '74,140,90' },     // verde compagno
  rival:         { color: '#4A6A9C', rgb: '74,106,156' },    // blu corporate
  first_love:    { color: '#D88060', rgb: '216,128,96' },    // rust caldo
  swiss_mentor:  { color: '#A99878', rgb: '169,152,120' },   // oro spento mentore
  lover:         { color: '#B0395A', rgb: '176,57,90' },     // rosa scandalo
  pragmatic:     { color: '#C9A86A', rgb: '201,168,106' },   // oro classico
};

/**
 * Estrae il glow per una carta, se è una carta NPC riconosciuta.
 * Altrimenti ritorna null (nessun bagliore).
 */
export function getNpcGlow(card: Card | null | undefined): NpcGlowSpec | null {
  if (!card) return null;
  const storyline = card.storyline;
  if (!storyline) return null;
  return STORYLINE_NPC_GLOW[storyline] ?? null;
}
