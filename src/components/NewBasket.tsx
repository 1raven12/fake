import { useState } from "react";
import type { BasketItem } from "../types";
import { createId } from "../storage";

type NewBasketProps = {
  onStartCrisis: (title: string, items: BasketItem[]) => void;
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

function NewBasket({ onStartCrisis, onCancel }: NewBasketProps) {
  const [mode, setMode] = useState<"detailed" | "quick">("detailed");
  const [basketName, setBasketName] = useState("");
  const [draftItems, setDraftItems] = useState<DraftItem[]>([createEmptyDraftItem()]);
  const [quickDescription, setQuickDescription] = useState("");
  const [quickTotal, setQuickTotal] = useState("");
  const [error, setError] = useState<string | null>(null);

  const detailedTotal = draftItems.reduce((sum, item) => {
    const price = Number.parseFloat(item.price);
    return sum + (Number.isFinite(price) && price > 0 ? price : 0);
  }, 0);

  function updateDraftItem(id: string, patch: Partial<DraftItem>) {
    setDraftItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function addDraftItem() {
    setDraftItems((prev) => [...prev, createEmptyDraftItem()]);
  }

  function removeDraftItem(id: string) {
    setDraftItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (mode === "detailed") {
      const filled = draftItems.filter((item) => item.name.trim() !== "" || item.price.trim() !== "");

      if (filled.length === 0) {
        setError("En az bir ürün ekle ya da hızlı moda geç.");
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
      onStartCrisis(title, items);
      return;
    }

    // quick mode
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
    onStartCrisis(title, items);
  }

  return (
    <div className="screen new-basket-screen">
      <h1 className="screen-title">Yeni Sahte Sepet</h1>
      <p className="screen-subtitle">Sipariş vermeden önce, siparişini burada hayal et.</p>

      <div className="mode-toggle" role="tablist" aria-label="Sepet giriş modu">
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
    </div>
  );
}

export default NewBasket;
