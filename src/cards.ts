import type { AmountLabel, CardRarity, CollectionCard, CrisisSession } from "./types";
import { createId } from "./storage";

const GOLD_NIGHT_START_HOUR = 22;
const GOLD_NIGHT_END_HOUR = 3;

export function getCardRarity(completedAt: string): CardRarity {
  const hour = new Date(completedAt).getHours();
  const isNight = hour >= GOLD_NIGHT_START_HOUR || hour < GOLD_NIGHT_END_HOUR;
  return isNight ? "goldNight" : "standard";
}

export function getAmountLabel(totalTL: number): AmountLabel {
  if (totalTL < 200) return "mini";
  if (totalTL < 500) return "medium";
  if (totalTL < 1000) return "large";
  return "boss";
}

export function createCardFromSession(session: CrisisSession, completedAt: string): CollectionCard {
  return {
    id: createId(),
    sessionId: session.id,
    title: session.title,
    itemNames: session.items.map((item) => item.name),
    totalTL: session.totalTL,
    completedAt,
    rarity: getCardRarity(completedAt),
    amountLabel: getAmountLabel(session.totalTL),
    reason: session.reason,
    defenseItem: session.defenseItem,
  };
}

// v2 TODO: add more rarity tiers (e.g. legendary/streak-based cards).
