import type { CollectionCard } from "../types";
import { AMOUNT_LABELS, RARITY_LABELS, getNewStageUnlockedLine, getVictoryLine } from "../copy";
import { getShopStage, getShopStageIndex } from "../progression";
import ShopScene from "./ShopScene";

type VictoryProps = {
  card: CollectionCard;
  totalSavedTL: number;
  previousStageName: string;
  onContinue: () => void;
};

function Victory({ card, totalSavedTL, previousStageName, onContinue }: VictoryProps) {
  const stage = getShopStage(totalSavedTL);
  const stageIndex = getShopStageIndex(totalSavedTL);
  const unlockedNewStage = stage.name !== previousStageName;

  return (
    <div className="screen victory-screen">
      <h1 className="screen-title">Sepet Krizi Yenildi</h1>

      <ShopScene stageIndex={stageIndex} />

      <p className="victory-line">{getVictoryLine(card.totalTL)}</p>

      {unlockedNewStage && <p className="victory-unlock">{getNewStageUnlockedLine(stage.name)}</p>}

      <div className="stat-card">
        <div className="stat-row">
          <span className="stat-label">Bugün Sende Kalan</span>
          <span className="stat-value">{card.totalTL} TL</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Yeni Toplam</span>
          <span className="stat-value">{totalSavedTL} TL</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Dükkan Aşaması</span>
          <span className="stat-value">{stage.name}</span>
        </div>
      </div>

      <div className="card-earned">
        <h2 className="event-card__title">Kazanılan Kart</h2>
        <div className={`collection-card rarity-${card.rarity}`}>
          <span className="collection-card__rarity">{RARITY_LABELS[card.rarity]}</span>
          <span className="collection-card__title">{card.title}</span>
          <span className="collection-card__amount">{card.totalTL} TL sende kaldı</span>
          <span className="collection-card__meta">{AMOUNT_LABELS[card.amountLabel]}</span>
        </div>
      </div>

      <button type="button" className="btn btn-primary btn-large" onClick={onContinue}>
        Ana Sayfaya Dön
      </button>
    </div>
  );
}

export default Victory;
