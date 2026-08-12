import type { CrisisDurationBand } from "./crisisDuration";

export type BasketItem = {
  id: string;
  name: string;
  price: number;
  quantity?: number;
};

export type CrisisReason =
  | "hunger"
  | "stress"
  | "boredom"
  | "reward"
  | "nightHabit"
  | "unsure";

export type DefenseItem =
  | "waterShield"
  | "toothbrushSpell"
  | "teaBreak"
  | "tomorrowMe"
  | "groceryPower"
  | "fiveBreaths";

export type CrisisStatus = "active" | "completed" | "abandoned";

export type CrisisSession = {
  id: string;
  title: string;
  restaurantId?: string;
  restaurantName?: string;
  items: BasketItem[];
  totalTL: number;
  startedAt: string;
  completedAt?: string;
  abandonedAt?: string;
  reason?: CrisisReason;
  defenseItem?: DefenseItem;
  status: CrisisStatus;
  durationSeconds: number;
  durationBand: CrisisDurationBand;
  durationLabelTR: string;
};

export type CardRarity = "standard" | "goldNight";

export type AmountLabel = "mini" | "medium" | "large" | "boss";

export type CollectionCard = {
  id: string;
  sessionId: string;
  title: string;
  itemNames: string[];
  totalTL: number;
  completedAt: string;
  rarity: CardRarity;
  amountLabel: AmountLabel;
  reason?: CrisisReason;
  defenseItem?: DefenseItem;
};

export type ShopStage = {
  threshold: number;
  name: string;
};

export type AppState = {
  totalSavedTL: number;
  sessions: CrisisSession[];
  cards: CollectionCard[];
  activeSessionId?: string;
  lastCompletedAt?: string;
};

// v2 TODO: add a "friends" field for friend league / social comparison state.
// v2 TODO: add a "cosmeticUpgrades" field for purchased cosmetic shop upgrades.
