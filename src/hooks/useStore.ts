/**
 * Hook central : charge la progression depuis localStorage, la sauvegarde a
 * chaque changement, et expose les actions metier (valider une seance, noter
 * une carte, creer une carte "a revoir", faire tourner les menus Mode 2/3).
 */
import { useEffect, useMemo, useState } from "react";
import type { SessionCard, UserState, WorkAction, WorkMode } from "../types";
import { defaultUserState, loadUserState, saveUserState } from "../lib/storage";
import { dayKey, yesterdayKey, todayNum } from "../lib/date";
import { nextBox, dueDate } from "../lib/leitner";
import { m2Pool, m3Pool } from "../content";

const uid = () => Math.random().toString(36).slice(2);

export function useStore() {
  const [loaded, setLoaded] = useState(false);
  const [state, setState] = useState<UserState>(defaultUserState);

  // Chargement initial
  useEffect(() => {
    setState(loadUserState());
    setLoaded(true);
  }, []);

  // Sauvegarde a chaque changement (une fois charge)
  useEffect(() => {
    if (loaded) saveUserState(state);
  }, [state, loaded]);

  const doneToday = state.lastDone === dayKey();

  /** Valide la seance du jour : met a jour le streak (1 seance suffit). */
  function markDone() {
    setState((s) => {
      const today = dayKey();
      if (s.lastDone === today) return s;
      const streak = s.lastDone === yesterdayKey() ? s.streak + 1 : 1;
      return { ...s, streak, lastDone: today };
    });
  }

  /** Note une carte Mode 1 (contenu ou "a revoir") : avance/reset la boite Leitner. */
  function gradeCard(card: SessionCard, known: boolean) {
    const box = nextBox(card.box, known);
    const due = dueDate(box, todayNum());
    setState((s) => {
      if (card.tag === "targeted") {
        return {
          ...s,
          targeted: s.targeted.map((t) =>
            t.id === card.id ? { ...t, box, due } : t,
          ),
        };
      }
      return { ...s, progress: { ...s.progress, [card.id]: { box, due } } };
    });
  }

  /** Cree une carte "a revoir" depuis l'erreur notee en fin de seance. */
  function addTargetedCard(text: string, sourceLabel?: string) {
    const clean = (text || "").trim();
    if (!clean) return;
    setState((s) => ({
      ...s,
      targeted: [
        {
          id: uid(),
          q: sourceLabel ? `À revoir — ${sourceLabel}` : "À revoir",
          a: clean,
          box: 0,
          due: todayNum(),
          kind: "error",
        },
        ...s.targeted,
      ],
    }));
  }

  /** Ajoute une carte personnelle (depuis l'ecran contenu) au pool Mode 1. */
  function addCard(q: string, a: string) {
    const qq = q.trim();
    const aa = a.trim();
    if (!qq || !aa) return;
    setState((s) => ({
      ...s,
      targeted: [{ id: uid(), q: qq, a: aa, box: 0, due: todayNum(), kind: "personal" }, ...s.targeted],
    }));
  }

  /** Fait tourner le menu d'un mode ecrit (on ne choisit jamais : action suivante). */
  function nextAction(mode: WorkMode) {
    setState((s) =>
      mode === "m2"
        ? { ...s, m2Cursor: s.m2Cursor + 1 }
        : { ...s, m3Cursor: s.m3Cursor + 1 },
    );
  }

  /** Action courante servie pour un mode ecrit (rotation sur tout le programme). */
  function currentAction(mode: WorkMode): WorkAction | null {
    const pool = mode === "m2" ? m2Pool : m3Pool;
    if (pool.length === 0) return null;
    const cursor = mode === "m2" ? state.m2Cursor : state.m3Cursor;
    return pool[cursor % pool.length];
  }

  /** Nombre de cartes "a revoir" (erreurs) echues, pour le badge. Exclut le perso. */
  const dueTargeted = useMemo(
    () => state.targeted.filter((t) => t.kind !== "personal" && t.due <= todayNum()).length,
    [state.targeted],
  );

  function resetAll() {
    setState(defaultUserState());
  }

  return {
    loaded,
    state,
    doneToday,
    dueTargeted,
    markDone,
    gradeCard,
    addTargetedCard,
    addCard,
    nextAction,
    currentAction,
    resetAll,
  };
}
