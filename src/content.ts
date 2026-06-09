/**
 * Chargement du contenu statique (content.json, genere par le pipeline) et
 * construction des "pools" de rotation sur tout le programme.
 *
 * - Mode 1 : toutes les cartes de tous les chapitres (cf. lib/session.ts qui y
 *   ajoute la progression Leitner + les cartes "a revoir").
 * - Mode 2 : tous les exercices m2 de tous les chapitres.
 * - Mode 3 : exercices m3 des chapitres + problemes transverses (DS/DM/CB).
 */
import data from "./data/content.json";
import type { Content, ContentCard, WorkAction } from "./types";

// content.json est valide par construction (pipeline) ; on type fermement ici.
export const content = data as unknown as Content;

export const chapters = content.chapters;

/** Toutes les cartes Mode 1 du programme (sans progression : ajoutee a l'usage). */
export const allContentCards: ContentCard[] = chapters.flatMap((ch) => ch.cards);

function toAction(
  e: { id: string; source: string; ref: string; difficulty: number; favorite: boolean; statement: string; corrigeRef: string },
  chapterName: string,
): WorkAction {
  return {
    id: e.id,
    source: e.source,
    ref: e.ref,
    chapterName,
    difficulty: e.difficulty,
    favorite: e.favorite,
    statement: e.statement,
    corrigeRef: e.corrigeRef,
  };
}

/** Pool Mode 2 : exercices "consolidation" de tout le programme. */
export const m2Pool: WorkAction[] = chapters.flatMap((ch) =>
  ch.exercises.filter((e) => e.mode === "m2").map((e) => toAction(e, ch.name)),
);

/** Pool Mode 3 : exercices durs des chapitres + problemes transverses. */
export const m3Pool: WorkAction[] = [
  ...chapters.flatMap((ch) =>
    ch.exercises.filter((e) => e.mode === "m3").map((e) => toAction(e, ch.name)),
  ),
  ...content.problems.map((p) => ({
    id: p.id,
    source: p.source,
    statement: p.statement,
    corrigeRef: p.corrigeRef,
  })),
];
