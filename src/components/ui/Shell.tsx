/** En-tete commun des ecrans de seance (retour, titre, progression). */
import type { ReactNode } from "react";
import { t } from "../../theme";
import { ghostBtn } from "./styles";

export function Shell({
  title,
  onBack,
  progress,
  children,
}: {
  title: string;
  onBack: () => void;
  progress?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <button style={ghostBtn} onClick={onBack}>← retour</button>
        <span style={{ fontFamily: t.serif, fontSize: 17, color: t.ink }}>{title}</span>
        <span style={{ fontFamily: t.mono, fontSize: 12, color: t.faint, minWidth: 44, textAlign: "right" }}>
          {progress || ""}
        </span>
      </div>
      {children}
    </div>
  );
}

export function Empty({ msg }: { msg: string }) {
  return (
    <div style={{
      background: t.surface, border: `1px solid ${t.line}`, borderRadius: 14,
      padding: "22px 20px", textAlign: "center", color: t.sub, fontFamily: t.sans,
    }}>
      {msg}
    </div>
  );
}
