/**
 * Spaced repetition leger (systeme de Leitner) pour le Mode 1.
 *
 * Chaque carte vit dans une "boite". Plus la boite est haute, plus l'intervalle
 * avant revision est long. Carte sue => +1 boite. Carte ratee => retour boite 0.
 */
import type { SessionCard } from "../types";

/** Intervalle (en jours) avant re-presentation, selon la boite. */
export const BOX_DAYS = [0, 1, 2, 4, 8, 16];

export function nextBox(box: number, known: boolean): number {
  return known ? Math.min(box + 1, BOX_DAYS.length - 1) : 0;
}

export function dueDate(box: number, today: number): number {
  return today + BOX_DAYS[box];
}

/** Priorite de service : "a revoir" d'abord, contenu ensuite. */
const TAG_ORDER = { targeted: 0, content: 1 } as const;

/**
 * Construit le deck d'une seance Mode 1.
 * - cartes echues (due <= aujourd'hui) d'abord, triees par priorite puis echeance ;
 * - si rien n'est echu, on retombe sur tout le pool (jamais de deck vide) ;
 * - plafonne a `limit` pour garder une seance courte (~10 min).
 *
 * La rotation "tout le programme" est assuree par le melange du pool en amont.
 */
export function buildDeck(pool: SessionCard[], today: number, limit = 8): SessionCard[] {
  const due = pool
    .filter((c) => c.due <= today)
    .sort((a, b) => TAG_ORDER[a.tag] - TAG_ORDER[b.tag] || a.due - b.due);

  const base = due.length
    ? due
    : [...pool].sort((a, b) => TAG_ORDER[a.tag] - TAG_ORDER[b.tag]);

  return base.slice(0, limit);
}
