/** Ecran "contenu" : stats du contenu, ajout de carte perso, reset progression.
 *
 * Le contenu principal (chapitres, exos, cartes) est genere par le pipeline
 * Python (content.json) — on ne l'edite donc pas ici. On peut en revanche
 * ajouter ses propres cartes de reactivation et reinitialiser sa progression. */
import { useState } from "react";
import { content, chapters, m2Pool, m3Pool, allContentCards } from "../content";
import { t } from "../theme";
import { panel, eyebrow, fieldInput, secondaryBtn, ghostBtn } from "./ui/styles";
import { Shell } from "./ui/Shell";

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
      <span style={{ fontFamily: t.sans, fontSize: 14, color: t.sub }}>{label}</span>
      <span style={{ fontFamily: t.mono, fontSize: 14, color: t.ink }}>{value}</span>
    </div>
  );
}

export function Settings({
  onAddCard,
  onResetAll,
  onBack,
}: {
  onAddCard: (q: string, a: string) => void;
  onResetAll: () => void;
  onBack: () => void;
}) {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  const genDate = new Date(content.generatedAt).toLocaleDateString("fr-FR");

  return (
    <Shell title="Contenu" onBack={onBack}>
      <div style={panel}>
        <span style={eyebrow}>Contenu chargé</span>
        <div style={{ marginTop: 8 }}>
          <Stat label="Chapitres" value={chapters.length} />
          <Stat label="Cartes (Réactivation)" value={allContentCards.length} />
          <Stat label="Actions Consolidation (II)" value={m2Pool.length} />
          <Stat label="Actions Approfondissement (III)" value={m3Pool.length} />
          <Stat label="Généré le" value={genDate} />
        </div>
        <div style={{ fontFamily: t.sans, fontSize: 12.5, color: t.faint, marginTop: 10, lineHeight: 1.5 }}>
          Le contenu provient de tes PDF via le pipeline. Pour l'enrichir, relance
          le pipeline puis redéploie.
        </div>
      </div>

      <div style={panel}>
        <span style={eyebrow}>Ajouter une carte (Réactivation)</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Question / énoncé à réciter" style={fieldInput} />
        <input value={a} onChange={(e) => setA(e.target.value)} placeholder="Réponse" style={{ ...fieldInput, marginTop: 8 }} />
        <button
          style={secondaryBtn}
          onClick={() => {
            if (!q.trim() || !a.trim()) return;
            onAddCard(q, a);
            setQ("");
            setA("");
          }}
        >
          Ajouter la carte
        </button>
      </div>

      <button
        style={{ ...ghostBtn, color: t.clay, alignSelf: "flex-start", marginTop: 4 }}
        onClick={() => {
          if (confirm("Réinitialiser ta progression (streak, boîtes, cartes à revoir) ?")) onResetAll();
        }}
      >
        Réinitialiser ma progression
      </button>
    </Shell>
  );
}
