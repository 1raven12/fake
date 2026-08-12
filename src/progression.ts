import type { ShopStage } from "./types";

export const SHOP_STAGES: ShopStage[] = [
  { threshold: 0, name: "Boş Arsa" },
  { threshold: 500, name: "Yemek Arabası" },
  { threshold: 1500, name: "Büfe" },
  { threshold: 4000, name: "Küçük Dükkan" },
  { threshold: 8000, name: "Neon Tabela" },
  { threshold: 15000, name: "İkinci Kat" },
  { threshold: 25000, name: "Çatı Terası" },
  { threshold: 40000, name: "Popüler Mekân" },
  { threshold: 60000, name: "Simge Mekân" },
];

export function getShopStage(totalSavedTL: number): ShopStage {
  let current = SHOP_STAGES[0];
  for (const stage of SHOP_STAGES) {
    if (totalSavedTL >= stage.threshold) {
      current = stage;
    }
  }
  return current;
}

export function getShopStageIndex(totalSavedTL: number): number {
  const stage = getShopStage(totalSavedTL);
  return SHOP_STAGES.findIndex((s) => s.name === stage.name);
}

export function getNextStage(totalSavedTL: number): ShopStage | null {
  const currentIndex = getShopStageIndex(totalSavedTL);
  if (currentIndex >= SHOP_STAGES.length - 1) return null;
  return SHOP_STAGES[currentIndex + 1];
}

export function getAmountToNextStage(totalSavedTL: number): number {
  const next = getNextStage(totalSavedTL);
  if (!next) return 0;
  return Math.max(0, next.threshold - totalSavedTL);
}

export function getStageProgressRatio(totalSavedTL: number): number {
  const currentIndex = getShopStageIndex(totalSavedTL);
  const current = SHOP_STAGES[currentIndex];
  const next = SHOP_STAGES[currentIndex + 1];
  if (!next) return 1;
  const span = next.threshold - current.threshold;
  if (span <= 0) return 1;
  const progressed = totalSavedTL - current.threshold;
  return Math.min(1, Math.max(0, progressed / span));
}
