/**
 * Persistance locale de la PROGRESSION (localStorage).
 *
 * On ne persiste QUE l'etat utilisateur (streak, Leitner, cartes a revoir,
 * curseurs). Le contenu (content.json) est statique et bundle avec l'app.
 *
 * Robustesse : si le JSON est corrompu/illisible, on repart sur l'etat par
 * defaut plutot que de planter.
 */
import type { UserState } from "../types";

const STORE_KEY = "mathos:v1";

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
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultUserState();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    if (!parsed || typeof parsed !== "object") return defaultUserState();
    // Fusion avec les valeurs par defaut : tolere les versions partielles.
    return { ...defaultUserState(), ...parsed };
  } catch {
    return defaultUserState();
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* quota plein / mode prive : on continue sans persister */
  }
}
