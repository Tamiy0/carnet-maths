/**
 * Construction du pool de cartes Mode 1 pour une seance : on fusionne les cartes
 * de contenu (avec leur progression Leitner) et les cartes "a revoir".
 *
 * Rotation "tout le programme" : on melange les cartes de contenu pour qu'une
 * seance pioche dans des chapitres differents au lieu de toujours servir les
 * premieres. Les cartes "a revoir" et echues restent prioritaires (cf. buildDeck).
 */
import { allContentCards } from "../content";
import type { SessionCard, UserState } from "../types";

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function mode1Pool(state: UserState): SessionCard[] {
  const content: SessionCard[] = shuffled(allContentCards).map((c) => {
    const p = state.progress[c.id];
    return {
      id: c.id,
      q: c.q,
      a: c.a,
      tag: "content",
      box: p?.box ?? 0,
      due: p?.due ?? 0,
    };
  });

  // Cartes perso => tag "content" (rotation, pas "a revoir") ; erreurs => "targeted".
  const fromUser: SessionCard[] = state.targeted.map((t) => ({
    id: t.id,
    q: t.q,
    a: t.a,
    tag: t.kind === "personal" ? "content" : "targeted",
    box: t.box,
    due: t.due,
  }));

  return [...fromUser, ...content];
}
