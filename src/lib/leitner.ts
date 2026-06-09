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
 * - cartes echues (due <= aujourd'hui) d'abord ; les "a revoir" sont prioritaires
 *   MAIS sans jamais affamer le contenu : si du contenu est echu, on lui reserve
 *   au moins un tiers du deck (sinon un backlog de cartes a revoir masquerait
 *   toute la rotation programme) ;
 * - si rien n'est echu, on retombe sur tout le pool (jamais de deck vide) ;
 * - plafonne a `limit` pour garder une seance courte (~10 min).
 *
 * La rotation "tout le programme" est assuree par le melange du pool en amont.
 */
export function buildDeck(pool: SessionCard[], today: number, limit = 8): SessionCard[] {
  const dueAll = pool.filter((c) => c.due <= today);

  if (dueAll.length === 0) {
    // rien d'echu : on pioche dans tout le pool, "a revoir" en tete
    return [...pool]
      .sort((a, b) => TAG_ORDER[a.tag] - TAG_ORDER[b.tag])
      .slice(0, limit);
  }

  const byDue = (a: SessionCard, b: SessionCard) => a.due - b.due;
  const targeted = dueAll.filter((c) => c.tag === "targeted").sort(byDue);
  const content = dueAll.filter((c) => c.tag === "content").sort(byDue);

  // On reserve ~1/3 du deck au contenu quand il y en a d'echu.
  const reserved = content.length ? Math.ceil(limit / 3) : 0;
  const maxTargeted = Math.max(0, limit - reserved);

  return [...targeted.slice(0, maxTargeted), ...content].slice(0, limit);
}
