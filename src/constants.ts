/** Metadonnees fixes des modes + durees des timers. Non editable. */
import type { ModeKey, WorkMode } from "./types";

interface ModeMeta {
  num: string;     // chiffre romain affiche
  name: string;    // nom du mode
  state: string;   // etat ressenti (c'est par la qu'on choisit, pas par le contenu)
  dur: string;     // duree indicative
  glyph: string;   // glyphe mathematique decoratif
}

export const MODES: Record<ModeKey, ModeMeta> = {
  m1: {
    num: "I",
    name: "Réactivation",
    state: "Crevé · dans les transports",
    dur: "10 min",
    glyph: "≈",
  },
  m2: {
    num: "II",
    name: "Consolidation",
    state: "Posé · énergie moyenne",
    dur: "15–30 min",
    glyph: "∫",
  },
  m3: {
    num: "III",
    name: "Approfondissement",
    state: "En forme · au calme",
    dur: "1–4 h",
    glyph: "∂",
  },
};

/** Duree (secondes) du timer anti-corrige, par mode ecrit. */
export const TIMERS: Record<WorkMode, number> = {
  m2: 7 * 60, // 7 min  (spec : 5–10 min)
  m3: 35 * 60, // 35 min (spec : 30–45 min)
};
