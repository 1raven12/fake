import { useEffect, useState } from "react";
import type { AppState, CollectionCard, CrisisReason, DefenseItem } from "./types";
import { INITIAL_STATE, clearState, createId, loadState, saveState } from "./storage";
import { createCardFromSession } from "./cards";
import { getShopStage } from "./progression";
import { APP_TITLE } from "./copy";
import { getBasketTotal } from "./basket";
import Home from "./components/Home";
import NewBasket, { type StartCrisisPayload } from "./components/NewBasket";
import CrisisTimer from "./components/CrisisTimer";
import Victory from "./components/Victory";
import Abandoned from "./components/Abandoned";
import Album from "./components/Album";
import Stats from "./components/Stats";
import Settings from "./components/Settings";
import "./styles.css";

type View = "home" | "newBasket" | "crisis" | "victory" | "abandoned" | "album" | "stats" | "settings";

const TAB_VIEWS: { id: View; label: string }[] = [
  { id: "home", label: "Ana Sayfa" },
  { id: "album", label: "Albüm" },
  { id: "stats", label: "İstatistik" },
  { id: "settings", label: "Ayarlar" },
];

function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [view, setView] = useState<View>("home");
  const [victoryCard, setVictoryCard] = useState<CollectionCard | null>(null);
  const [victoryPreviousStage, setVictoryPreviousStage] = useState<string>("");

  useEffect(() => {
    saveState(state);
  }, [state]);

  const activeSession = state.sessions.find((s) => s.id === state.activeSessionId && s.status === "active");

  function handleStartCrisis(payload: StartCrisisPayload) {
    const totalTL = getBasketTotal(payload.items);
    const session = {
      id: createId(),
      title: payload.title,
      restaurantId: payload.restaurantId,
      restaurantName: payload.restaurantName,
      items: payload.items,
      totalTL,
      startedAt: new Date().toISOString(),
      status: "active" as const,
      durationSeconds: payload.duration.seconds,
      durationBand: payload.duration.band,
      durationLabelTR: payload.duration.labelTR,
    };
    setState((prev) => ({
      ...prev,
      sessions: [...prev.sessions, session],
      activeSessionId: session.id,
    }));
    setView("crisis");
  }

  function handleSelectReason(reason: CrisisReason) {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => (s.id === prev.activeSessionId ? { ...s, reason } : s)),
    }));
  }

  function handleSelectDefenseItem(item: DefenseItem) {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => (s.id === prev.activeSessionId ? { ...s, defenseItem: item } : s)),
    }));
  }

  function handleCompleteCrisis() {
    setState((prev) => {
      const session = prev.sessions.find((s) => s.id === prev.activeSessionId);
      if (!session) return prev;
      const completedAt = new Date().toISOString();
      const card = createCardFromSession(session, completedAt);
      const previousStage = getShopStage(prev.totalSavedTL);
      const newTotal = prev.totalSavedTL + session.totalTL;

      setVictoryCard(card);
      setVictoryPreviousStage(previousStage.name);

      return {
        ...prev,
        totalSavedTL: newTotal,
        sessions: prev.sessions.map((s) => (s.id === session.id ? { ...s, status: "completed" as const, completedAt } : s)),
        cards: [...prev.cards, card],
        activeSessionId: undefined,
        lastCompletedAt: completedAt,
      };
    });
    setView("victory");
  }

  function handleAbandonCrisis() {
    setState((prev) => {
      const session = prev.sessions.find((s) => s.id === prev.activeSessionId);
      if (!session) return prev;
      const abandonedAt = new Date().toISOString();
      return {
        ...prev,
        sessions: prev.sessions.map((s) => (s.id === session.id ? { ...s, status: "abandoned" as const, abandonedAt } : s)),
        activeSessionId: undefined,
      };
    });
    setView("abandoned");
  }

  function handleResetData() {
    clearState();
    setState({ ...INITIAL_STATE });
    setVictoryCard(null);
    setView("home");
  }

  const showTabBar = view === "home" || view === "album" || view === "stats" || view === "settings";

  return (
    <div className="app-shell">
      <main className="app-main">
        {view === "home" && (
          <Home
            state={state}
            onStartCrisis={() => setView("newBasket")}
            onOpenAlbum={() => setView("album")}
            onOpenStats={() => setView("stats")}
          />
        )}

        {view === "newBasket" && <NewBasket onStartCrisis={handleStartCrisis} onCancel={() => setView("home")} />}

        {view === "crisis" && activeSession && (
          <CrisisTimer
            session={activeSession}
            totalSavedTL={state.totalSavedTL}
            onSelectReason={handleSelectReason}
            onSelectDefenseItem={handleSelectDefenseItem}
            onComplete={handleCompleteCrisis}
            onAbandon={handleAbandonCrisis}
          />
        )}

        {view === "crisis" && !activeSession && (
          <Home
            state={state}
            onStartCrisis={() => setView("newBasket")}
            onOpenAlbum={() => setView("album")}
            onOpenStats={() => setView("stats")}
          />
        )}

        {view === "victory" && victoryCard && (
          <Victory
            card={victoryCard}
            totalSavedTL={state.totalSavedTL}
            previousStageName={victoryPreviousStage}
            onContinue={() => setView("home")}
          />
        )}

        {view === "abandoned" && <Abandoned onContinue={() => setView("home")} />}

        {view === "album" && <Album cards={state.cards} onBack={() => setView("home")} />}

        {view === "stats" && <Stats state={state} onBack={() => setView("home")} />}

        {view === "settings" && <Settings onResetData={handleResetData} />}
      </main>

      {showTabBar && (
        <nav className="tab-bar" aria-label={`${APP_TITLE} gezinme`}>
          {TAB_VIEWS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-bar__btn ${view === tab.id ? "active" : ""}`}
              onClick={() => setView(tab.id)}
              aria-current={view === tab.id ? "page" : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

export default App;
