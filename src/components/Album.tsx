import type { CollectionCard } from "../types";
import { AMOUNT_LABELS, RARITY_LABELS } from "../copy";

type AlbumProps = {
  cards: CollectionCard[];
  onBack: () => void;
};

function formatCardTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Album({ cards, onBack }: AlbumProps) {
  const sorted = [...cards].sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());

  return (
    <div className="screen album-screen">
      <h1 className="screen-title">Kart Albümü</h1>

      {sorted.length === 0 && (
        <p className="empty-state">Henüz kart yok. İlk direnişini tamamladığında burada bir kart göreceksin.</p>
      )}

      <div className="album-grid">
        {sorted.map((card) => (
          <div key={card.id} className={`collection-card rarity-${card.rarity}`}>
            <span className="collection-card__rarity">{RARITY_LABELS[card.rarity]}</span>
            <span className="collection-card__title">{card.itemNames.join(" + ") || card.title}</span>
            <span className="collection-card__amount">{card.totalTL} TL sende kaldı</span>
            <div className="collection-card__footer">
              <span className="collection-card__meta">{AMOUNT_LABELS[card.amountLabel]}</span>
              <span className="collection-card__time">{formatCardTime(card.completedAt)}</span>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="btn btn-secondary" onClick={onBack}>
        Ana Sayfaya Dön
      </button>
    </div>
  );
}

export default Album;
