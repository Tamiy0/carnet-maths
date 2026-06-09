/** Carte de choix d'un mode a l'accueil (gros bouton tap-friendly). */
import { useState } from "react";
import type { ModeKey } from "../../types";
import { MODES } from "../../constants";
import { t } from "../../theme";
import { modeCard, badgePill } from "./styles";

export function ModeCard({ m, badge, onClick }: { m: ModeKey; badge: number; onClick: () => void }) {
  const d = MODES[m];
  const [active, setActive] = useState(false);
  return (
    <button
      onClick={onClick}
      onPointerDown={() => setActive(true)}
      onPointerUp={() => setActive(false)}
      onPointerLeave={() => setActive(false)}
      style={{
        ...modeCard,
        borderColor: active ? t.brassDim : t.line,
        background: active ? t.surface2 : t.surface,
      }}
    >
      <span style={{ position: "absolute", right: 14, bottom: 4, fontSize: 52, color: t.line, fontFamily: t.serif, lineHeight: 1, pointerEvents: "none" }}>
        {d.glyph}
      </span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <span style={{ fontFamily: t.serif, fontSize: 22, color: t.brass, width: 30, flexShrink: 0 }}>{d.num}</span>
        <div style={{ textAlign: "left", flex: 1 }}>
          <div style={{ fontFamily: t.sans, fontSize: 16, fontWeight: 600, color: t.ink, display: "flex", alignItems: "center", gap: 8 }}>
            {d.name}
            {badge > 0 && <span style={badgePill}>{badge} à revoir</span>}
          </div>
          <div style={{ fontFamily: t.sans, fontSize: 13, color: t.sub, marginTop: 3 }}>{d.state}</div>
        </div>
        <span style={{ fontFamily: t.mono, fontSize: 11, color: t.faint, flexShrink: 0 }}>{d.dur}</span>
      </div>
    </button>
  );
}
