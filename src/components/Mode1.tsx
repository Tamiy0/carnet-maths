/** Mode 1 — Reactivation : flashcards Leitner, rotation sur tout le programme. */
import { useState } from "react";
import type { SessionCard, UserState } from "../types";
import { mode1Pool } from "../lib/session";
import { buildDeck } from "../lib/leitner";
import { todayNum } from "../lib/date";
import { t } from "../theme";
import { cardFace, eyebrow, primaryBtn, revealBtn, gradeBtn } from "./ui/styles";
import { Shell, Empty } from "./ui/Shell";

export function Mode1({
  state,
  onGrade,
  onFinish,
  onBack,
}: {
  state: UserState;
  onGrade: (card: SessionCard, known: boolean) => void;
  onFinish: () => void;
  onBack: () => void;
}) {
  // Le deck est fige au montage via l'initialiseur useState (execute une seule
  // fois, hors du corps de render : pas de Math.random impur pendant le rendu).
  const [deck] = useState<SessionCard[]>(() => buildDeck(mode1Pool(state), todayNum()));

  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);

  if (deck.length === 0) {
    return (
      <Shell title="Réactivation" onBack={onBack}>
        <Empty msg="Aucune carte disponible." />
      </Shell>
    );
  }

  if (i >= deck.length) {
    return (
      <Shell title="Réactivation" onBack={onBack} progress={`${deck.length} / ${deck.length}`}>
        <div style={{ ...cardFace, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div style={{ fontFamily: t.serif, fontSize: 22, color: t.ink }}>Séance bouclée.</div>
          <div style={{ fontFamily: t.sans, fontSize: 14, color: t.sub, marginTop: 8 }}>
            {deck.length} cartes réactivées.
          </div>
        </div>
        <button style={primaryBtn} onClick={onFinish}>Valider la séance →</button>
      </Shell>
    );
  }

  const c = deck[i];

  function grade(known: boolean) {
    onGrade(c, known);
    setRevealed(false);
    setI((n) => n + 1);
  }

  return (
    <Shell title="Réactivation" onBack={onBack} progress={`${i + 1} / ${deck.length}`}>
      <div style={cardFace}>
        {c.tag === "targeted" && <span style={{ ...eyebrow, color: t.clay }}>à revoir</span>}
        <div style={{ fontFamily: t.serif, fontSize: 20, color: t.ink, lineHeight: 1.35, marginTop: 6 }}>{c.q}</div>
        {revealed ? (
          <div style={{ marginTop: 18, paddingTop: 16, borderTop: `1px solid ${t.line}` }}>
            <div style={{ fontFamily: t.sans, fontSize: 15.5, color: t.ink, lineHeight: 1.55 }}>{c.a}</div>
          </div>
        ) : (
          <button style={revealBtn} onClick={() => setRevealed(true)}>révéler — récite de tête d'abord</button>
        )}
      </div>

      {revealed && (
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ ...gradeBtn, borderColor: t.clay, color: t.clay }} onClick={() => grade(false)}>
            Pas su
          </button>
          <button style={{ ...gradeBtn, borderColor: t.sage, color: t.sage }} onClick={() => grade(true)}>
            Su
          </button>
        </div>
      )}
    </Shell>
  );
}
