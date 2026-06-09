/** Mode 2 / 3 — Consolidation / Approfondissement : action servie, timer qui
 *  verrouille l'acces au corrige (reference seule), capture d'erreur en fin. */
import { useEffect, useState } from "react";
import type { WorkAction, WorkMode } from "../types";
import { MODES, TIMERS } from "../constants";
import { t } from "../theme";
import { cardFace, panel, eyebrow, fieldInput, primaryBtn, secondaryBtn, lockedBtn } from "./ui/styles";
import { Shell, Empty } from "./ui/Shell";

export function ModeWork({
  mode,
  action,
  onNext,
  onError,
  onFinish,
  onBack,
}: {
  mode: WorkMode;
  action: WorkAction | null;
  onNext: () => void;
  onError: (text: string, sourceLabel?: string) => void;
  onFinish: () => void;
  onBack: () => void;
}) {
  const d = MODES[mode];
  const total = TIMERS[mode];

  const [err, setErr] = useState("");
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  // Quand on passe a l'action suivante, on remet le timer a zero.
  useEffect(() => {
    setRemaining(total);
    setRunning(false);
    setUnlocked(false);
    setErr("");
  }, [action?.id, total]);

  // L'intervalle ne fait QUE decrementer (updater pur, pas d'effet de bord).
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // Le deblocage est gere a part : quand le compte atteint 0, on debloque.
  useEffect(() => {
    if (running && remaining === 0) {
      setRunning(false);
      setUnlocked(true);
    }
  }, [running, remaining]);

  if (!action) {
    return (
      <Shell title={d.name} onBack={onBack}>
        <Empty msg="Aucune action disponible pour ce mode." />
      </Shell>
    );
  }

  const mmss = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
  const srcLabel = [action.source, action.ref].filter(Boolean).join(" · ");

  function unlockNow() {
    if (confirm("Tu as vraiment cherché ? Débloquer le corrigé maintenant.")) {
      setRunning(false); // l'intervalle se nettoie tout seul (cleanup sur running=false)
      setUnlocked(true);
    }
  }

  return (
    <Shell title={d.name} onBack={onBack}>
      <div style={cardFace}>
        <span style={eyebrow}>
          Action{action.chapterName ? ` — ${action.chapterName}` : ""}
        </span>
        <div style={{ fontFamily: t.serif, fontSize: 18, color: t.ink, lineHeight: 1.4, marginTop: 8 }}>
          {action.statement}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 14, flexWrap: "wrap" }}>
          <span style={{ fontFamily: t.mono, fontSize: 12, color: t.brass }}>{srcLabel}</span>
          {action.favorite && <span style={{ color: t.clay, fontSize: 13 }}>♡ classique</span>}
          {action.difficulty ? (
            <span style={{ fontFamily: t.mono, fontSize: 12, color: t.faint }}>
              {"★".repeat(action.difficulty)}
            </span>
          ) : null}
        </div>
      </div>

      {/* Timer anti-corrige */}
      <div style={{ ...panel, textAlign: "center" }}>
        <div style={{ fontFamily: t.mono, fontSize: 38, color: unlocked ? t.sage : t.brass, letterSpacing: 1 }}>{mmss}</div>
        <div style={{ fontFamily: t.sans, fontSize: 12.5, color: t.sub, marginTop: 4, marginBottom: 14 }}>
          {unlocked
            ? "Corrigé débloqué"
            : running
              ? "Cherche. Le corrigé se débloque seul."
              : "Recherche minimale avant le corrigé"}
        </div>
        {!unlocked && !running && (
          <button style={primaryBtn} onClick={() => setRunning(true)}>Démarrer la recherche</button>
        )}
        {!unlocked && running && (
          <button style={lockedBtn} onClick={unlockNow}>🔒 J'ai vraiment cherché →</button>
        )}
        {unlocked && (
          <div style={{ fontFamily: t.serif, fontSize: 16, color: t.sage }}>
            → {action.corrigeRef}
          </div>
        )}
      </div>

      {/* Capture d'erreur */}
      <div style={panel}>
        <span style={eyebrow}>Qu'est-ce qui a coincé&nbsp;?</span>
        <textarea
          value={err}
          onChange={(e) => setErr(e.target.value)}
          placeholder="Une ligne. Ça remontera en Réactivation."
          style={{ ...fieldInput, minHeight: 60, resize: "vertical", marginTop: 8 }}
        />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button style={secondaryBtn} onClick={onNext}>Action suivante</button>
        <button
          style={primaryBtn}
          onClick={() => {
            onError(err, action.source);
            onFinish();
          }}
        >
          Valider la séance →
        </button>
      </div>
    </Shell>
  );
}
