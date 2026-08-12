import type { AppState } from "../types";
import { getAmountToNextStage, getNextStage, getShopStage, getShopStageIndex, getStageProgressRatio } from "../progression";
import { APP_TITLE, getNextMilestoneLine, REACTIVATION_LINE } from "../copy";
import ShopScene from "./ShopScene";

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

type HomeProps = {
  state: AppState;
  onStartCrisis: () => void;
  onOpenAlbum: () => void;
  onOpenStats: () => void;
};

function isShopDimmed(lastCompletedAt?: string): boolean {
  if (!lastCompletedAt) return false;
  const elapsed = Date.now() - new Date(lastCompletedAt).getTime();
  return elapsed > THREE_DAYS_MS;
}

function formatDateTime(iso?: string): string {
  if (!iso) return "Henüz yok";
  const date = new Date(iso);
  return date.toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Home({ state, onStartCrisis, onOpenAlbum, onOpenStats }: HomeProps) {
  const stage = getShopStage(state.totalSavedTL);
  const stageIndex = getShopStageIndex(state.totalSavedTL);
  const nextStage = getNextStage(state.totalSavedTL);
  const amountToNext = getAmountToNextStage(state.totalSavedTL);
  const progressRatio = getStageProgressRatio(state.totalSavedTL);
  const dimmed = isShopDimmed(state.lastCompletedAt);

  return (
    <div className="screen home-screen">
      <h1 className="app-title">{APP_TITLE}</h1>

      <ShopScene stageIndex={stageIndex} dimmed={dimmed} />

      {dimmed && <p className="reactivation-line">{REACTIVATION_LINE}</p>}

      <div className="stat-card">
        <div className="stat-row">
          <span className="stat-label">Toplam Biriken</span>
          <span className="stat-value">{state.totalSavedTL} TL</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Dükkan Aşaması</span>
          <span className="stat-value">{stage.name}</span>
        </div>

        {nextStage && (
          <>
            <div
              className="progress-bar"
              role="progressbar"
              aria-valuenow={Math.round(progressRatio * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${nextStage.name} aşamasına ilerleme`}
            >
              <div className="progress-bar__fill" style={{ width: `${progressRatio * 100}%` }} />
            </div>
            <p className="milestone-line">{getNextMilestoneLine(nextStage.name, amountToNext)}</p>
          </>
        )}
        {!nextStage && <p className="milestone-line">En üst aşamadasın. Dükkânın zirvede.</p>}

        <div className="stat-row">
          <span className="stat-label">Son Tamamlanan Kriz</span>
          <span className="stat-value stat-value--small">{formatDateTime(state.lastCompletedAt)}</span>
        </div>
      </div>

      <div className="home-actions">
        <button type="button" className="btn btn-primary btn-large" onClick={onStartCrisis}>
          Yeni Sepet Krizi Başlat
        </button>
        <div className="home-actions__row">
          <button type="button" className="btn btn-secondary" onClick={onOpenAlbum}>
            Kart Albümü
          </button>
          <button type="button" className="btn btn-secondary" onClick={onOpenStats}>
            İstatistikler
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
