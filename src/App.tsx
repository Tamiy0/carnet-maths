/** Racine de l'app : machine a etats simple entre les vues. */
import { useState } from "react";
import type { View } from "./types";
import { useStore } from "./hooks/useStore";
import { wrap } from "./components/ui/styles";
import { t } from "./theme";
import { Home } from "./components/Home";
import { Mode1 } from "./components/Mode1";
import { ModeWork } from "./components/ModeWork";
import { Settings } from "./components/Settings";

export default function App() {
  const store = useStore();
  const [view, setView] = useState<View>("home");

  function finishToHome() {
    store.markDone();
    setView("home");
  }

  if (!store.loaded) {
    return (
      <div style={{ ...wrap, alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: t.mono, color: t.faint, fontSize: 13 }}>chargement…</span>
      </div>
    );
  }

  return (
    <div style={wrap}>
      {view === "home" && (
        <Home
          streak={store.state.streak}
          doneToday={store.doneToday}
          dueTargeted={store.dueTargeted}
          onPick={(m) => setView(m)}
          onSettings={() => setView("settings")}
        />
      )}

      {view === "m1" && (
        <Mode1
          state={store.state}
          onGrade={store.gradeCard}
          onFinish={finishToHome}
          onBack={() => setView("home")}
        />
      )}

      {(view === "m2" || view === "m3") && (
        <ModeWork
          mode={view}
          action={store.currentAction(view)}
          onNext={() => store.nextAction(view)}
          onError={store.addTargetedCard}
          onFinish={finishToHome}
          onBack={() => setView("home")}
        />
      )}

      {view === "settings" && (
        <Settings
          onAddCard={store.addCard}
          onResetAll={store.resetAll}
          onBack={() => setView("home")}
        />
      )}
    </div>
  );
}
