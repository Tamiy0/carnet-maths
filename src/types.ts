/**
 * Contrat de donnees de l'app, type une bonne fois pour toutes.
 *
 * Deux mondes distincts :
 *  - CONTENU STATIQUE : genere par le pipeline Python (content.json), en lecture
 *    seule. Cartes Mode 1, exercices Mode 2/3, problemes transverses Mode 3.
 *  - PROGRESSION UTILISATEUR : ce que TU produis (streak, boites Leitner, cartes
 *    "a revoir", curseurs de rotation). Persistee dans localStorage.
 */

/* =========================== Contenu statique =========================== */

export type WorkMode = "m2" | "m3";

/** Carte Mode 1 : prompt a reciter de tete. */
export interface ContentCard {
  id: string;
  q: string;
  a: string;
}

/** Exercice (action Mode 2/3) rattache a un chapitre. */
export interface ContentExercise {
  id: string;
  source: string;       // ex. "AR1-1", "Colle 22-24"
  ref: string;          // ex. "exo 4"
  mode: WorkMode;
  difficulty: number;   // 1..3
  favorite: boolean;    // marque ♡ (classique)
  statement: string;    // enonce-etiquette (la math exacte est dans le PDF)
  corrigeRef: string;   // ou trouver le corrige
}

export interface ContentChapter {
  id: string;
  num: number;
  name: string;
  cards: ContentCard[];
  exercises: ContentExercise[];
}

/** Probleme transverse Mode 3 (DS / DM / concours blanc). */
export interface ContentProblem {
  id: string;
  source: string;       // ex. "DS2", "Concours blanc 2025"
  mode: "m3";
  statement: string;
  corrigeRef: string;
}

export interface Content {
  version: number;
  generatedAt: string;
  chapters: ContentChapter[];
  problems: ContentProblem[];
}

/* ========================= Progression utilisateur ========================= */

export type ModeKey = "m1" | "m2" | "m3";
export type View = "home" | ModeKey | "settings";

/** Etat Leitner d'une carte (boite + echeance en numero de jour). */
export interface Leitner {
  box: number;
  due: number;
}

/**
 * Carte ajoutee par l'utilisateur, persistee a part du contenu :
 *  - "error"    : creee depuis une erreur (a revoir, prioritaire, badge).
 *  - "personal" : carte perso saisie dans "contenu" (se comporte comme du
 *    contenu en rotation, ne gonfle pas le badge "a revoir").
 * kind absent (anciennes donnees) => traite comme "error".
 */
export interface TargetedCard {
  id: string;
  q: string;
  a: string;
  box: number;
  due: number;
  kind?: "error" | "personal";
}

/** Tout ce qui est persiste dans localStorage. */
export interface UserState {
  streak: number;
  lastDone: string | null;                 // cle du dernier jour valide
  progress: Record<string, Leitner>;       // etat Leitner des cartes de contenu (par id)
  targeted: TargetedCard[];                // cartes "a revoir" creees par l'utilisateur
  m2Cursor: number;                        // position de rotation dans le pool Mode 2
  m3Cursor: number;                        // position de rotation dans le pool Mode 3
}

/* ===================== Modeles d'execution (en memoire) ===================== */

/** Carte servie pendant une seance Mode 1 (contenu OU "a revoir", unifies). */
export interface SessionCard {
  id: string;
  q: string;
  a: string;
  tag: "targeted" | "content";
  box: number;
  due: number;
}

/** Action servie en Mode 2/3 (exercice de chapitre ou probleme transverse). */
export interface WorkAction {
  id: string;
  source: string;
  ref?: string;
  chapterName?: string;
  difficulty?: number;
  favorite?: boolean;
  statement: string;
  corrigeRef: string;
}
