/** Accueil : choix du mode par etat ressenti, streak, rotation programme. */
import type { ModeKey } from "../types";
import { chapters } from "../content";
import { t } from "../theme";
import { eyebrow, streakChip, ghostBtn } from "./ui/styles";
import { ModeCard } from "./ui/ModeCard";

export function Home({
  streak,
  doneToday,
  dueTargeted,
  onPick,
  onSettings,
}: {
  streak: number;
  doneToday: boolean;
  dueTargeted: number;
  onPick: (m: ModeKey) => void;
  onSettings: () => void;
}) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <div style={{ fontFamily: t.serif, fontSize: 19, color: t.ink, letterSpacing: 0.2 }}>Carnet</div>
          <div style={{ fontFamily: t.mono, fontSize: 10.5, color: t.faint, marginTop: 2, letterSpacing: 1.5, textTransform: "uppercase" }}>
            pratique · maths · MPSI
          </div>
        </div>
        <div style={streakChip}>
          <span style={{ color: streak > 0 ? t.brass : t.faint, fontSize: 15 }}>◦</span>
          <span style={{ fontFamily: t.mono, color: t.ink, fontSize: 15, fontWeight: 500 }}>{streak}</span>
          <span style={{ fontFamily: t.mono, color: t.sub, fontSize: 11 }}>j</span>
        </div>
      </div>

      <div style={{ marginBottom: 26 }}>
        <div style={eyebrow}>En rotation</div>
        <div style={{ fontFamily: t.serif, fontSize: 24, color: t.ink, lineHeight: 1.15, marginTop: 6 }}>
          Tout le programme
        </div>
        <div style={{ fontFamily: t.sans, fontSize: 13, color: t.sub, marginTop: 6 }}>
          {chapters.length} chapitre{chapters.length > 1 ? "s" : ""} · le menu choisit, pas toi.
        </div>
      </div>

      <div style={{ fontFamily: t.serif, fontSize: 17, color: t.sub, marginBottom: 14 }}>Tu es comment, là&nbsp;?</div>

      {(["m1", "m2", "m3"] as ModeKey[]).map((m) => (
        <ModeCard key={m} m={m} badge={m === "m1" ? dueTargeted : 0} onClick={() => onPick(m)} />
      ))}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 22 }}>
        <span style={{ fontFamily: t.mono, fontSize: 12, color: doneToday ? t.sage : t.faint }}>
          {doneToday ? "✓ touché aujourd'hui" : "— pas encore touché"}
        </span>
        <button style={ghostBtn} onClick={onSettings}>contenu</button>
      </div>
    </div>
  );
}
