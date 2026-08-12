import type { AppState, CrisisReason } from "../types";
import { REASON_LABELS } from "../copy";
import { getAmountToNextStage, getNextStage, getShopStage } from "../progression";

type StatsProps = {
  state: AppState;
  onBack: () => void;
};

function formatDateTime(iso?: string): string {
  if (!iso) return "Henüz yok";
  return new Date(iso).toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getMostCommonReason(reasons: CrisisReason[]): CrisisReason | null {
  if (reasons.length === 0) return null;
  const counts = new Map<CrisisReason, number>();
  for (const reason of reasons) {
    counts.set(reason, (counts.get(reason) ?? 0) + 1);
  }
  let best: CrisisReason | null = null;
  let bestCount = 0;
  for (const [reason, count] of counts) {
    if (count > bestCount) {
      best = reason;
      bestCount = count;
    }
  }
  return best;
}

function Stats({ state, onBack }: StatsProps) {
  const completed = state.sessions.filter((s) => s.status === "completed");
  const abandoned = state.sessions.filter((s) => s.status === "abandoned");
  const biggestBasket = completed.reduce((max, s) => Math.max(max, s.totalTL), 0);
  const nightCards = state.cards.filter((c) => c.rarity === "goldNight").length;
  const stage = getShopStage(state.totalSavedTL);
  const nextStage = getNextStage(state.totalSavedTL);
  const amountToNext = getAmountToNextStage(state.totalSavedTL);
  const reasons = completed.map((s) => s.reason).filter((r): r is CrisisReason => Boolean(r));
  const mostCommonReason = getMostCommonReason(reasons);

  const rows: [string, string][] = [
    ["Toplam Biriken", `${state.totalSavedTL} TL`],
    ["Tamamlanan Kriz", `${completed.length}`],
    ["Bırakılan Kriz", `${abandoned.length}`],
    ["En Büyük Direnilen Sepet", `${biggestBasket} TL`],
    ["Gece Direnişi Sayısı", `${nightCards}`],
    ["Dükkan Aşaması", stage.name],
    ["Sonraki Aşama", nextStage ? `${nextStage.name} (${amountToNext} TL kaldı)` : "Zirvedesin"],
    ["En Sık Görülen Tetikleyici", mostCommonReason ? REASON_LABELS[mostCommonReason] : "Henüz yok"],
    ["Son Tamamlanan Kriz", formatDateTime(state.lastCompletedAt)],
  ];

  return (
    <div className="screen stats-screen">
      <h1 className="screen-title">İstatistikler</h1>

      <div className="stat-card">
        {rows.map(([label, value]) => (
          <div className="stat-row" key={label}>
            <span className="stat-label">{label}</span>
            <span className="stat-value stat-value--small">{value}</span>
          </div>
        ))}
      </div>

      <button type="button" className="btn btn-secondary" onClick={onBack}>
        Ana Sayfaya Dön
      </button>
    </div>
  );
}

export default Stats;
