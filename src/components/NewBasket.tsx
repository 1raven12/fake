import { useMemo, useState } from "react";
import type { BasketItem } from "../types";
import { createId } from "../storage";
import { getBasketQuantityCount, getBasketTotal } from "../basket";
import type { CrisisDurationBand, CrisisDurationResult } from "../crisisDuration";
import { CRISIS_DURATION_CONFIG, DURATION_BAND_ORDER, buildDurationResult, calculateCrisisDuration } from "../crisisDuration";
import type { GeneratedMenuItem, GeneratedRestaurant } from "../data/restaurantGenerator";
import { DURATION_OVERRIDE_REASSURANCE, getRecommendedDurationLine } from "../copy";
import Marketplace from "./Marketplace";

export type StartCrisisPayload = {
  title: string;
  items: BasketItem[];
  restaurantId?: string;
  restaurantName?: string;
  duration: CrisisDurationResult;
};

type NewBasketProps = {
  onStartCrisis: (payload: StartCrisisPayload) => void;
  onCancel: () => void;
};

type DraftItem = {
  id: string;
  name: string;
  price: string;
};

function createEmptyDraftItem(): DraftItem {
  return { id: createId(), name: "", price: "" };
}

function DurationPicker({
  recommended,
  override,
  onOverride,
}: {
  recommended: CrisisDurationResult;
  override: CrisisDurationBand | null;
  onOverride: (band: CrisisDurationBand | null) => void;
}) {
  const active = override ?? recommended.band;
  return (
    <div className="duration-picker">
      <p className="duration-picker__recommended">{getRecommendedDurationLine(recommended.minutes)}</p>
      <p className="duration-picker__explanation">{recommended.explanationTR}</p>
      <div className="duration-picker__presets">
        {DURATION_BAND_ORDER.map((band) => (
          <button
            key={band}
            type="button"
            className={`chip chip--duration ${active === band ? "active" : ""}`}
            onClick={() => onOverride(band === recommended.band ? null : band)}
          >
            {Math.round(CRISIS_DURATION_CONFIG[band] / 60)} dk
          </button>
        ))}
      </div>
      <p className="duration-picker__reassurance">{DURATION_OVERRIDE_REASSURANCE}</p>
    </div>
  );
}

function NewBasket({ onStartCrisis, onCancel }: NewBasketProps) {
  const [mode, setMode] = useState<"detailed" | "quick" | "market">("market");
  const [basketName, setBasketName] = useState("");
  const [draftItems, setDraftItems] = useState<DraftItem[]>([createEmptyDraftItem()]);
  const [quickDescription, setQuickDescription] = useState("");
  const [quickTotal, setQuickTotal] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [durationOverride, setDurationOverride] = useState<CrisisDurationBand | null>(null);

  const [marketStep, setMarketStep] = useState<"browsing" | "review">("browsing");
  const [cart, setCart] = useState<BasketItem[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<GeneratedRestaurant | null>(null);

  const detailedTotal = draftItems.reduce((sum, item) => {
    const price = Number.parseFloat(item.price);
    return sum + (Number.isFinite(price) && price > 0 ? price : 0);
  }, 0);

  const cartQuantities = useMemo(() => Object.fromEntries(cart.map((item) => [item.id, item.quantity ?? 1])), [cart]);
  const cartTotal = useMemo(() => getBasketTotal(cart), [cart]);
  const cartQuantityCount = useMemo(() => getBasketQuantityCount(cart), [cart]);

  const recommendedDuration = useMemo(() => {
    if (mode === "market") {
      const itemComplexities = cart
        .map((cartItem) => selectedRestaurant?.menu.find((m) => m.id === cartItem.id)?.complexityHint)
        .filter((c): c is NonNullable<typeof c> => Boolean(c));
      return calculateCrisisDuration({
        totalTL: cartTotal,
        itemCount: cart.length,
        quantityCount: cartQuantityCount,
        restaurantComplexity: selectedRestaurant?.complexityProfile,
        itemComplexities,
      });
    }
    if (mode === "quick") {
      const total = Number.parseFloat(quickTotal);
      return calculateCrisisDuration({
        totalTL: Number.isFinite(total) ? total : 0,
        itemCount: 1,
        quantityCount: 1,
      });
    }
    return calculateCrisisDuration({
      totalTL: detailedTotal,
      itemCount: draftItems.filter((i) => i.name.trim() !== "").length,
      quantityCount: draftItems.filter((i) => i.name.trim() !== "").length,
    });
  }, [mode, cart, cartTotal, cartQuantityCount, selectedRestaurant, quickTotal, detailedTotal, draftItems]);

  const finalDuration = durationOverride ? buildDurationResult(durationOverride) : recommendedDuration;

  function updateDraftItem(id: string, patch: Partial<DraftItem>) {
    setDraftItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function addDraftItem() {
    setDraftItems((prev) => [...prev, createEmptyDraftItem()]);
  }

  function removeDraftItem(id: string) {
    setDraftItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  }

  function handleSetItemQuantity(restaurant: GeneratedRestaurant, item: GeneratedMenuItem, quantity: number) {
    const q = Math.max(0, quantity);
    setCart((prev) => {
      const isNewRestaurant = selectedRestaurant !== null && selectedRestaurant.id !== restaurant.id;
      const base = isNewRestaurant ? [] : prev;
      const existingIndex = base.findIndex((i) => i.id === item.id);
      if (q === 0) {
        return base.filter((i) => i.id !== item.id);
      }
      const updated: BasketItem = { id: item.id, name: item.name, price: item.price, quantity: q };
      if (existingIndex === -1) return [...base, updated];
      const copy = [...base];
      copy[existingIndex] = updated;
      return copy;
    });
    setSelectedRestaurant(restaurant);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (mode === "detailed") {
      const filled = draftItems.filter((item) => item.name.trim() !== "" || item.price.trim() !== "");

      if (filled.length === 0) {
        setError("En az bir ürün ekle ya da başka bir moda geç.");
        return;
      }

      for (const item of filled) {
        if (item.name.trim() === "") {
          setError("Ürün adı boş olamaz.");
          return;
        }
        const price = Number.parseFloat(item.price);
        if (!Number.isFinite(price) || price <= 0) {
          setError(`"${item.name}" için geçerli bir fiyat gir.`);
          return;
        }
      }

      const items: BasketItem[] = filled.map((item) => ({
        id: item.id,
        name: item.name.trim(),
        price: Number.parseFloat(item.price),
      }));

      const total = items.reduce((sum, item) => sum + item.price, 0);
      if (total <= 0) {
        setError("Sepet tutarı sıfırdan büyük olmalı.");
        return;
      }

      const title = basketName.trim() || items.map((item) => item.name).join(" + ");
      onStartCrisis({ title, items, duration: finalDuration });
      return;
    }

    if (mode === "quick") {
      const description = quickDescription.trim();
      const total = Number.parseFloat(quickTotal);

      if (description === "") {
        setError("Sepet açıklaması gir, örneğin 'Hamburger + Lahmacun + Köfte'.");
        return;
      }
      if (!Number.isFinite(total) || total <= 0) {
        setError("Toplam tutar sıfırdan büyük bir sayı olmalı.");
        return;
      }

      const items: BasketItem[] = [{ id: createId(), name: description, price: total }];
      const title = basketName.trim() || description;
      onStartCrisis({ title, items, duration: finalDuration });
      return;
    }

    // market mode
    if (cart.length === 0) {
      setError("Sepete en az bir ürün ekle.");
      return;
    }
    const title = basketName.trim() || selectedRestaurant?.name || "Pazar Sepeti";
    onStartCrisis({
      title,
      items: cart,
      restaurantId: selectedRestaurant?.id,
      restaurantName: selectedRestaurant?.name,
      duration: finalDuration,
    });
  }

  const showDurationPicker = mode === "detailed" || mode === "quick" || (mode === "market" && marketStep === "review");

  return (
    <div className="screen new-basket-screen">
      <h1 className="screen-title">Yeni Sahte Sepet</h1>
      <p className="screen-subtitle">Sipariş vermeden önce, siparişini burada hayal et.</p>

      <div className="mode-toggle" role="tablist" aria-label="Sepet giriş modu">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "market"}
          className={`mode-toggle__btn ${mode === "market" ? "active" : ""}`}
          onClick={() => setMode("market")}
        >
          Pazar
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "detailed"}
          className={`mode-toggle__btn ${mode === "detailed" ? "active" : ""}`}
          onClick={() => setMode("detailed")}
        >
          Detaylı Sepet
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "quick"}
          className={`mode-toggle__btn ${mode === "quick" ? "active" : ""}`}
          onClick={() => setMode("quick")}
        >
          Hızlı Mod
        </button>
      </div>

      {mode === "market" && marketStep === "browsing" && (
        <Marketplace
          cartQuantities={cartQuantities}
          onSetItemQuantity={handleSetItemQuantity}
          cartItemCount={cart.length}
          cartTotalTL={cartTotal}
          onReviewCart={() => setMarketStep("review")}
        />
      )}

      {mode === "market" && marketStep === "review" && (
        <div className="market-review">
          <button type="button" className="btn btn-ghost btn-small" onClick={() => setMarketStep("browsing")}>
            ← Sepete Geri Dön
          </button>
          {selectedRestaurant && <p className="screen-subtitle">{selectedRestaurant.name}</p>}
          <div className="items-list">
            {cart.map((item) => (
              <div className="basket-review-row" key={item.id}>
                <span>
                  {item.name} × {item.quantity ?? 1}
                </span>
                <strong>{item.price * (item.quantity ?? 1)} TL</strong>
              </div>
            ))}
          </div>
          <div className="basket-total">
            <span>Sepet Toplamı</span>
            <strong>{cartTotal} TL</strong>
          </div>
        </div>
      )}

      {(mode === "detailed" || mode === "quick" || marketStep === "review") && (
        <form onSubmit={handleSubmit} className="basket-form">
          <label className="field">
            <span className="field-label">Sepet adı (opsiyonel)</span>
            <input
              type="text"
              value={basketName}
              onChange={(event) => setBasketName(event.target.value)}
              placeholder="Örn. Cuma akşamı krizi"
            />
          </label>

          {mode === "detailed" && (
            <div className="items-list">
              {draftItems.map((item, index) => (
                <div className="item-row" key={item.id}>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(event) => updateDraftItem(item.id, { name: event.target.value })}
                    placeholder="Ürün adı, örn. Hamburger Menü"
                    aria-label={`${index + 1}. ürün adı`}
                  />
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    value={item.price}
                    onChange={(event) => updateDraftItem(item.id, { price: event.target.value })}
                    placeholder="TL"
                    aria-label={`${index + 1}. ürün fiyatı`}
                  />
                  <button
                    type="button"
                    className="item-row__remove"
                    onClick={() => removeDraftItem(item.id)}
                    aria-label="Ürünü sil"
                    disabled={draftItems.length === 1}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button type="button" className="btn btn-secondary" onClick={addDraftItem}>
                + Ürün Ekle
              </button>
              <div className="basket-total">
                <span>Sepet Toplamı</span>
                <strong>{detailedTotal} TL</strong>
              </div>
            </div>
          )}

          {mode === "quick" && (
            <div className="quick-mode">
              <label className="field">
                <span className="field-label">Sepet açıklaması</span>
                <input
                  type="text"
                  value={quickDescription}
                  onChange={(event) => setQuickDescription(event.target.value)}
                  placeholder="Hamburger + Lahmacun + Köfte"
                />
              </label>
              <label className="field">
                <span className="field-label">Toplam tutar (TL)</span>
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={quickTotal}
                  onChange={(event) => setQuickTotal(event.target.value)}
                  placeholder="730"
                />
              </label>
            </div>
          )}

          {showDurationPicker && <DurationPicker recommended={recommendedDuration} override={durationOverride} onOverride={setDurationOverride} />}

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="new-basket-actions">
            <button type="submit" className="btn btn-primary btn-large">
              Sepet Krizini Başlat
            </button>
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Vazgeç
            </button>
          </div>
        </form>
      )}

      {mode === "market" && marketStep === "browsing" && (
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Vazgeç
        </button>
      )}
    </div>
  );
}

export default NewBasket;
