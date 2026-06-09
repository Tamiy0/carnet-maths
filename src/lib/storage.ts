/**
 * Persistance locale de la PROGRESSION (localStorage).
 *
 * On ne persiste QUE l'etat utilisateur (streak, Leitner, cartes a revoir,
 * curseurs). Le contenu (content.json) est statique et bundle avec l'app.
 *
 * Robustesse : si le JSON est corrompu/illisible, on repart sur l'etat par
 * defaut plutot que de planter.
 */
import type { Leitner, TargetedCard, UserState } from "../types";

const STORE_KEY = "mathos:v1";

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

export function defaultUserState(): UserState {
  return {
    streak: 0,
    lastDone: null,
    progress: {},
    targeted: [],
    m2Cursor: 0,
    m3Cursor: 0,
  };
}

export function loadUserState(): UserState {
  const def = defaultUserState();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return def;
    const p = JSON.parse(raw) as unknown;
    if (!isObject(p)) return def;
    // Validation CHAMP PAR CHAMP : un champ null/mal type ne doit jamais passer
    // (sinon Mode 1 plante sur progress[id] ou targeted.map). On retombe sur le
    // defaut champ par champ plutot que de faire confiance a un spread global.
    return {
      streak: typeof p.streak === "number" ? p.streak : def.streak,
      lastDone: typeof p.lastDone === "string" ? p.lastDone : def.lastDone,
      progress: isObject(p.progress) ? (p.progress as Record<string, Leitner>) : def.progress,
      targeted: Array.isArray(p.targeted) ? (p.targeted as TargetedCard[]) : def.targeted,
      m2Cursor: typeof p.m2Cursor === "number" ? p.m2Cursor : def.m2Cursor,
      m3Cursor: typeof p.m3Cursor === "number" ? p.m3Cursor : def.m3Cursor,
    };
  } catch {
    return def;
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* quota plein / mode prive : on continue sans persister */
  }
}
