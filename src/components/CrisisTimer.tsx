import { useEffect, useMemo, useState } from "react";
import type { CrisisReason, CrisisSession, DefenseItem } from "../types";
import { CHECKPOINTS, formatSeconds, getActiveCheckpoint, getBossHealthRatio, getRemainingSeconds, isCrisisReady } from "../timer";
import {
  DEFENSE_OPTIONS,
  FINAL_MINUTE_TEMPLATES,
  MICRO_ACTIONS,
  MONEY_MIRROR_LINES,
  COMPLETE_READY_LINE,
  DEFENSE_ITEM_LABELS,
  REASON_LABELS,
  REASON_OPTIONS,
  TRIGGER_CHECK_QUESTION,
  getBossIntro,
  getDefenseResponse,
  getDurationIntroLine,
  getFinalWarningLine,
  getShopPreviewLine,
  getStageOpeningLine,
} from "../copy";
import { getShopStage } from "../progression";

type CrisisTimerProps = {
  session: CrisisSession;
  totalSavedTL: number;
  onSelectReason: (reason: CrisisReason) => void;
  onSelectDefenseItem: (item: DefenseItem) => void;
  onComplete: () => void;
  onAbandon: () => void;
};

function pickBySeed<T>(list: T[], seed: string): T {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return list[hash % list.length];
}

function CrisisTimer({ session, totalSavedTL, onSelectReason, onSelectDefenseItem, onComplete, onAbandon }: CrisisTimerProps) {
  const [, setTick] = useState(0);
  const [microActionDone, setMicroActionDone] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const remaining = getRemainingSeconds(session.startedAt, session.durationSeconds);
  const healthRatio = getBossHealthRatio(session.startedAt, session.durationSeconds);
  const checkpoint = getActiveCheckpoint(session.startedAt, session.durationSeconds);
  const ready = isCrisisReady(session.startedAt, session.durationSeconds);

  const microAction = useMemo(() => pickBySeed(MICRO_ACTIONS, session.id), [session.id]);
  const moneyMirrorLine = useMemo(() => pickBySeed(MONEY_MIRROR_LINES, `${session.id}-money`), [session.id]);
  const finalMinuteLine = useMemo(() => {
    const elapsed = session.durationSeconds - remaining;
    const template = FINAL_MINUTE_TEMPLATES[elapsed % FINAL_MINUTE_TEMPLATES.length];
    return template(formatSeconds(remaining));
  }, [remaining, session.durationSeconds]);

  const itemNames = session.items.map((item) => item.name);
  const bossIntro = useMemo(() => getBossIntro(itemNames, session.totalTL), [itemNames, session.totalTL]);
  const durationIntroLine = useMemo(
    () => getDurationIntroLine(session.durationBand, Math.round(session.durationSeconds / 60)),
    [session.durationBand, session.durationSeconds],
  );
  const finalWarningLine = useMemo(() => getFinalWarningLine(formatSeconds(remaining)), [remaining]);

  const newTotal = totalSavedTL + session.totalTL;
  const currentStage = getShopStage(totalSavedTL);
  const newStage = getShopStage(newTotal);
  const willUnlockNewStage = newStage.name !== currentStage.name;

  const checkpointIndex = CHECKPOINTS.findIndex((c) => c.id === checkpoint);

  return (
    <div className="screen crisis-screen">
      <div className="crisis-header">
        <h1 className="screen-title">{session.title}</h1>
        {session.restaurantName && <p className="crisis-restaurant">{session.restaurantName}</p>}
        <p className="crisis-attack">Saldırı Gücü: {session.totalTL} TL</p>
        <p className="crisis-duration-badge">
          {session.durationLabelTR} · {Math.round(session.durationSeconds / 60)} dk
        </p>
      </div>

      <div className="boss-card">
        <div
          className="boss-health"
          role="progressbar"
          aria-valuenow={Math.round(healthRatio * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Boss can barı"
        >
          <div className="boss-health__fill" style={{ width: `${healthRatio * 100}%` }} />
        </div>
        <p className="boss-health__label">Boss Canı: %{Math.round(healthRatio * 100)}</p>
      </div>

      <div className="timer-display">
        <span className="timer-display__time" aria-live="polite">
          {formatSeconds(remaining)}
        </span>
        <span className="timer-display__label">Kalan Süre</span>
      </div>

      <p className="shop-reward-preview">Dükkan Ödülü: +{session.totalTL} TL</p>

      <div className="event-card" aria-live="polite">
        {checkpointIndex <= 0 && (
          <div>
            <h2 className="event-card__title">Kriz Başladı</h2>
            <p>{bossIntro}</p>
            <p>{durationIntroLine}</p>
          </div>
        )}

        {checkpoint === "triggerCheck" && (
          <div>
            <h2 className="event-card__title">{TRIGGER_CHECK_QUESTION}</h2>
            <div className="option-grid">
              {REASON_OPTIONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  className={`option-btn ${session.reason === reason ? "selected" : ""}`}
                  onClick={() => onSelectReason(reason)}
                >
                  {REASON_LABELS[reason]}
                </button>
              ))}
            </div>
          </div>
        )}

        {checkpoint === "microAction" && (
          <div>
            <h2 className="event-card__title">Küçük Bir Görev</h2>
            <p>{microAction}</p>
            <button type="button" className="btn btn-secondary" onClick={() => setMicroActionDone(true)} disabled={microActionDone}>
              {microActionDone ? "Yaptım ✓" : "Yaptım"}
            </button>
          </div>
        )}

        {checkpoint === "moneyMirror" && (
          <div>
            <h2 className="event-card__title">Para Aynası</h2>
            <p>
              Bu sepet {session.totalTL} TL. {moneyMirrorLine}
            </p>
          </div>
        )}

        {checkpoint === "defenseItem" && (
          <div>
            <h2 className="event-card__title">Bir Savunma Eşyası Seç</h2>
            <div className="option-grid">
              {DEFENSE_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`option-btn ${session.defenseItem === item ? "selected" : ""}`}
                  onClick={() => onSelectDefenseItem(item)}
                >
                  {DEFENSE_ITEM_LABELS[item]}
                </button>
              ))}
            </div>
            {session.defenseItem && <p className="defense-response">{getDefenseResponse(session.defenseItem)}</p>}
          </div>
        )}

        {checkpoint === "shopPreview" && (
          <div>
            <h2 className="event-card__title">Dükkan Önizlemesi</h2>
            <p>{getShopPreviewLine(newTotal)}</p>
            {willUnlockNewStage && <p>{getStageOpeningLine(newStage.name)}</p>}
          </div>
        )}

        {checkpoint === "finalWarning" && (
          <div>
            <h2 className="event-card__title">Son Saldırı</h2>
            <p>{finalWarningLine}</p>
            <div className="option-grid">
              <button type="button" className="option-btn">
                Buradayım
              </button>
              <button type="button" className="option-btn">
                Kriz dalgası geçiyor
              </button>
              <button type="button" className="option-btn">
                Uygulamadan çıkmayacağım
              </button>
            </div>
          </div>
        )}

        {checkpoint === "finalMinute" && (
          <div>
            <h2 className="event-card__title">Son Dakika</h2>
            <p>{finalMinuteLine}</p>
          </div>
        )}

        {checkpoint === "complete" && (
          <div>
            <h2 className="event-card__title">Zafer Zamanı</h2>
            <p>{COMPLETE_READY_LINE}</p>
          </div>
        )}
      </div>

      <div className="crisis-actions">
        {ready && (
          <button type="button" className="btn btn-primary btn-large" onClick={onComplete}>
            Dayandım, zaferi kaydet
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={onAbandon}>
          Sipariş verdim
        </button>
        <button type="button" className="btn btn-ghost btn-small" onClick={onAbandon}>
          Krizden çıkmak istiyorum
        </button>
      </div>
    </div>
  );
}

export default CrisisTimer;
