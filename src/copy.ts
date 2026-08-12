import type { CrisisDurationBand } from "./crisisDuration";
import type { AmountLabel, CardRarity, CrisisReason, DefenseItem } from "./types";

export const APP_TITLE = "Kendi Dükkanın";
export const CORE_LINE = "Onların kuryesi hiç gelmedi. Senin restoranın inşa edildi.";

const MONSTER_SUFFIXES = [
  "Canavarı",
  "Hayaleti",
  "Devi",
  "İblisi",
  "Perisi",
  "Kurdu",
  "Şeytanı",
  "Cini",
];

export function getMonsterName(itemName: string, index: number): string {
  const suffix = MONSTER_SUFFIXES[index % MONSTER_SUFFIXES.length];
  return `${itemName} ${suffix}`;
}

export function getBossIntro(itemNames: string[], totalTL: number): string {
  if (itemNames.length <= 1) {
    const name = itemNames.length === 1 ? getMonsterName(itemNames[0], 0) : "Sepet Canavarı";
    return `${name} ortaya çıktı. ${totalTL} TL'lik saldırı başladı.`;
  }
  const monsterNames = itemNames.map((name, index) => getMonsterName(name, index));
  const last = monsterNames[monsterNames.length - 1];
  const rest = monsterNames.slice(0, -1).join(", ");
  return `Sepet Boss'u ortaya çıktı. ${totalTL} TL'lik kriz başladı. ${rest} ve ${last} birlikte saldırıyor.`;
}

export function getDurationIntroLine(band: CrisisDurationBand, minutes: number): string {
  switch (band) {
    case "quick":
      return `${minutes} dakikalık hızlı direnç turu başladı.`;
    case "standard":
      return `${minutes} dakikalık direnç turu başladı.`;
    case "hearty":
      return `${minutes} dakikalık güçlü kriz turu başladı.`;
    case "complex":
      return `${minutes} dakikalık büyük sepet turu başladı.`;
    case "feast":
      return `${minutes} dakikalık ziyafet boss'u başladı. Bunu küçük adımlarla geçeceğiz.`;
    default:
      return `${minutes} dakikalık direnç turu başladı.`;
  }
}

export function getRecommendedDurationLine(minutes: number): string {
  return `Önerilen dayanma süresi: ${minutes} dakika`;
}

export const DURATION_OVERRIDE_REASSURANCE =
  "Bugün küçük bir tur daha iyi geliyorsa sorun değil. Önemli olan siparişle arana mesafe koymak.";

export const REASON_LABELS: Record<CrisisReason, string> = {
  hunger: "Gerçek açlık",
  stress: "Stres",
  boredom: "Can sıkıntısı",
  reward: "Ödül isteği",
  nightHabit: "Gece alışkanlığı",
  unsure: "Emin değilim",
};

export const DEFENSE_ITEM_LABELS: Record<DefenseItem, string> = {
  waterShield: "Su Kalkanı",
  toothbrushSpell: "Diş Fırçası Büyüsü",
  teaBreak: "Çay Molası",
  tomorrowMe: "Yarınki Ben",
  groceryPower: "Market Gücü",
  fiveBreaths: "5 Nefes",
};

export function getDefenseResponse(item: DefenseItem): string {
  const label = DEFENSE_ITEM_LABELS[item];
  return `${label} kullanıldı. Sepet Boss'u biraz zayıfladı.`;
}

export const MICRO_ACTIONS = [
  "Bir bardak su iç ve geri dön.",
  "Pencereyi aç, 5 derin nefes al.",
  "Dişlerini fırçala.",
  "Kendine çay yap.",
  "Telefonu masaya bırakıp 2 dakika yürü.",
];

export const MONEY_MIRROR_LINES = [
  "Bu para bugün sende kalabilir.",
  "Bu sipariş dükkânının bir sonraki aşamasına gerçek ilerleme ekleyecek.",
  "Bu para pişmanlık değil, inşaat malzemesi olabilir.",
];

export const AMOUNT_LABELS: Record<AmountLabel, string> = {
  mini: "Mini Kriz",
  medium: "Orta Kriz",
  large: "Büyük Kriz",
  boss: "Boss Krizi",
};

export const RARITY_LABELS: Record<CardRarity, string> = {
  standard: "Standart Direniş",
  goldNight: "Altın Gece Direnişi",
};

export const TRIGGER_CHECK_QUESTION = "Bu istek en çok neye benziyor?";

export const REASON_OPTIONS: CrisisReason[] = [
  "hunger",
  "stress",
  "boredom",
  "reward",
  "nightHabit",
  "unsure",
];

export const DEFENSE_OPTIONS: DefenseItem[] = [
  "waterShield",
  "toothbrushSpell",
  "teaBreak",
  "tomorrowMe",
  "groceryPower",
  "fiveBreaths",
];

export function getFinalWarningLine(remainingFormatted: string): string {
  return `Son saldırı. Şimdi sipariş uygulamasını açma isteği artabilir. Bu normal. Kalan süre: ${remainingFormatted}.`;
}

export const FINAL_MINUTE_TEMPLATES: ((remainingFormatted: string) => string)[] = [
  (t) => `Son ${t}. Kurye geri dönüyor.`,
  (t) => `Senin dükkânın ışıkları yanıyor. Kalan süre: ${t}.`,
  (t) => `Birazdan bu para sende kalacak. Kalan süre: ${t}.`,
];

export const COMPLETE_READY_LINE = "Kriz süresi bitti. Sipariş vermediysen zaferi kaydet.";

export function getVictoryLine(totalTL: number): string {
  return `Sepet Krizi yenildi. ${totalTL} TL bugün sende kaldı. ${CORE_LINE}`;
}

export function getNewStageUnlockedLine(stageName: string): string {
  return `Yeni aşama açıldı: ${stageName}`;
}

export const ABANDON_LINE = "Bugün zor geçti. Dükkân seni bekliyor. Bir sonraki krizde tekrar deneyebiliriz.";

export const REACTIVATION_LINE = "Dükkân bugün biraz sessiz. Bir sonraki direnişte ışıkları tekrar yakarız.";

export function getNextMilestoneLine(stageName: string, amountRemaining: number): string {
  return `${stageName} aşamasına ${amountRemaining} TL kaldı.`;
}

export function getShopPreviewLine(newTotal: number): string {
  return `Bu krizi geçersen toplam ${newTotal} TL'ye ulaşacaksın.`;
}

export function getStageOpeningLine(stageName: string): string {
  return `${stageName} aşaması açılacak.`;
}

export const DATA_LOCAL_EXPLANATION = "Verilerin bu tarayıcıda saklanır. Hesap veya sunucu yoktur.";

// ---------------------------------------------------------------------------
// Sahte Yemek Pazarı (fake marketplace) copy. Deliberately avoids any
// language that could read as a real ordering flow.
// ---------------------------------------------------------------------------

export const MARKETPLACE_TITLE = "Sahte Yemek Pazarı";

export const MARKETPLACE_DISCLAIMER =
  "Bu pazar gerçek sipariş vermez. Restoranlar ve menüler kurgusaldır. Ama sepet, vermemeyi seçtiğin siparişin sende kalan değerini temsil eder.";

export const MARKETPLACE_SEARCH_PLACEHOLDER = "Restoran, şehir, mutfak ya da lezzet ara...";

export const SURPRISE_ME_LABEL = "Bana rastgele bir mutfak göster";

export const WORLD_TOUR_TITLE = "Bugün dünyanın neresinden kriz geliyor?";

export function getWorldTourLine(labelTR: string): string {
  return `Bugün: ${labelTR}`;
}

export const SHOW_MORE_LABEL = "Daha fazla göster";

export const ADD_TO_CRISIS_BASKET_LABEL = "Kriz Sepetine Ekle";

export const FICTIONAL_RESTAURANT_NOTE = "Kurgusal restoran · Kurgusal menü";
