/** Styles partages (objets CSSProperties), derives des tokens. */
import type { CSSProperties } from "react";
import { t } from "../../theme";

export const wrap: CSSProperties = {
  fontFamily: t.sans,
  background: t.bg,
  color: t.ink,
  maxWidth: 460,
  margin: "0 auto",
  // Marges de securite : on respecte l'encoche / la barre systeme (Android).
  paddingTop: "max(26px, env(safe-area-inset-top))",
  paddingBottom: "max(30px, env(safe-area-inset-bottom))",
  paddingLeft: "max(20px, env(safe-area-inset-left))",
  paddingRight: "max(20px, env(safe-area-inset-right))",
  minHeight: "100dvh",
  display: "flex",
  flexDirection: "column",
  boxSizing: "border-box",
};

export const eyebrow: CSSProperties = {
  fontFamily: t.mono,
  fontSize: 10.5,
  color: t.faint,
  letterSpacing: 1.5,
  textTransform: "uppercase",
};

export const streakChip: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  background: t.surface,
  border: `1px solid ${t.line}`,
  borderRadius: 999,
  padding: "6px 13px",
};

export const modeCard: CSSProperties = {
  position: "relative",
  overflow: "hidden",
  width: "100%",
  border: "1px solid",
  borderRadius: 14,
  padding: "16px 16px",
  marginBottom: 11,
  cursor: "pointer",
  transition: "background .15s, border-color .15s",
  display: "block",
  WebkitTapHighlightColor: "transparent",
};

export const badgePill: CSSProperties = {
  fontFamily: t.mono,
  fontSize: 10,
  color: t.clay,
  border: `1px solid ${t.clay}`,
  borderRadius: 999,
  padding: "1px 7px",
  fontWeight: 400,
};

export const cardFace: CSSProperties = {
  background: t.surface,
  border: `1px solid ${t.line}`,
  borderRadius: 14,
  padding: "22px 20px",
  marginBottom: 14,
  display: "flex",
  flexDirection: "column",
  minHeight: 150,
};

export const panel: CSSProperties = {
  background: t.surface,
  border: `1px solid ${t.line}`,
  borderRadius: 14,
  padding: "18px 18px",
  marginBottom: 14,
  display: "flex",
  flexDirection: "column",
};

export const fieldInput: CSSProperties = {
  marginTop: 10,
  background: t.bg,
  border: `1px solid ${t.line}`,
  borderRadius: 9,
  color: t.ink,
  fontFamily: t.sans,
  fontSize: 16, // >=16px : evite le zoom auto sur focus mobile
  padding: "10px 12px",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
};

const baseBtn: CSSProperties = {
  fontFamily: t.sans,
  fontSize: 15,
  fontWeight: 600,
  borderRadius: 10,
  padding: "14px 16px",
  cursor: "pointer",
  border: "1px solid transparent",
  width: "100%",
  WebkitAppearance: "none",
  WebkitTapHighlightColor: "transparent",
};

export const primaryBtn: CSSProperties = { ...baseBtn, background: t.brass, color: "#1A1206", marginTop: 6 };
export const secondaryBtn: CSSProperties = { ...baseBtn, background: "transparent", color: t.ink, borderColor: t.line, marginTop: 10 };
export const lockedBtn: CSSProperties = { ...baseBtn, background: "transparent", color: t.sub, borderColor: t.line };
export const gradeBtn: CSSProperties = { ...baseBtn, background: "transparent", flex: 1 };
export const revealBtn: CSSProperties = { ...baseBtn, background: "transparent", color: t.sub, borderColor: t.line, marginTop: 18, fontWeight: 400, fontSize: 14 };
export const ghostBtn: CSSProperties = {
  background: "none",
  border: "none",
  color: t.sub,
  fontFamily: t.mono,
  fontSize: 12.5,
  cursor: "pointer",
  padding: 0,
  textDecoration: "underline",
  textUnderlineOffset: 3,
};
