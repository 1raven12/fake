import type { ComplexityProfile } from "./data/foodAtlas";

export type CrisisDurationBand = "quick" | "standard" | "hearty" | "complex" | "feast";

export type CrisisDurationResult = {
  seconds: number;
  minutes: number;
  band: CrisisDurationBand;
  labelTR: string;
  explanationTR: string;
};

// The single source of truth for how long each band lasts. Change these to
// retune pacing (or shorten everything for local demo/testing) — nothing
// else in the app hardcodes a duration.
export const CRISIS_DURATION_CONFIG: Record<CrisisDurationBand, number> = {
  quick: 12 * 60,
  standard: 15 * 60,
  hearty: 20 * 60,
  complex: 30 * 60,
  feast: 45 * 60,
};

export const DURATION_BAND_ORDER: CrisisDurationBand[] = ["quick", "standard", "hearty", "complex", "feast"];

const BAND_WEIGHT: Record<CrisisDurationBand, number> = {
  quick: 1,
  standard: 2,
  hearty: 3,
  complex: 4,
  feast: 5,
};

const BAND_LABEL_TR: Record<CrisisDurationBand, string> = {
  quick: "Hızlı Kriz",
  standard: "Standart Kriz",
  hearty: "Doyurucu Kriz",
  complex: "Büyük Sepet Krizi",
  feast: "Ziyafet Boss'u",
};

const BAND_EXPLANATION_TR: Record<CrisisDurationBand, string> = {
  quick: "Küçük bir atıştırmalık ya da içecek için hızlı bir tur.",
  standard: "Normal bir öğün için standart bir tur.",
  hearty: "Doyurucu bir menü için biraz daha uzun bir tur.",
  complex: "Çok parçalı, zengin bir sepet için büyük bir tur.",
  feast: "Ziyafet gibi büyük bir sepet için en uzun tur.",
};

function priceScore(totalTL: number): number {
  if (totalTL < 120) return 1;
  if (totalTL < 300) return 2;
  if (totalTL < 600) return 3;
  if (totalTL < 1100) return 4;
  return 5;
}

function itemCountScore(itemCount: number): number {
  if (itemCount <= 1) return 1;
  if (itemCount === 2) return 2;
  if (itemCount === 3) return 3;
  if (itemCount <= 5) return 4;
  return 5;
}

function quantityScore(quantityCount: number): number {
  if (quantityCount <= 1) return 1;
  if (quantityCount === 2) return 2;
  if (quantityCount <= 4) return 3;
  if (quantityCount <= 6) return 4;
  return 5;
}

function isNightStart(date: Date): boolean {
  const hour = date.getHours();
  return hour >= 22 || hour < 3;
}

function scoreToBand(score: number): CrisisDurationBand {
  if (score < 1.8) return "quick";
  if (score < 2.6) return "standard";
  if (score < 3.4) return "hearty";
  if (score < 4.2) return "complex";
  return "feast";
}

export type CrisisDurationInput = {
  totalTL: number;
  itemCount: number;
  quantityCount: number;
  restaurantComplexity?: ComplexityProfile;
  itemComplexities?: ComplexityProfile[];
  startedAt?: Date;
};

export function buildDurationResult(band: CrisisDurationBand): CrisisDurationResult {
  const seconds = CRISIS_DURATION_CONFIG[band];
  return {
    seconds,
    minutes: Math.round(seconds / 60),
    band,
    labelTR: BAND_LABEL_TR[band],
    explanationTR: BAND_EXPLANATION_TR[band],
  };
}

export function calculateCrisisDuration(input: CrisisDurationInput): CrisisDurationResult {
  const restaurantWeight = input.restaurantComplexity ? BAND_WEIGHT[input.restaurantComplexity] : BAND_WEIGHT.standard;
  const itemComplexityWeight =
    input.itemComplexities && input.itemComplexities.length > 0
      ? input.itemComplexities.reduce((sum, c) => sum + BAND_WEIGHT[c], 0) / input.itemComplexities.length
      : BAND_WEIGHT.standard;

  let score =
    priceScore(input.totalTL) * 0.35 +
    itemCountScore(input.itemCount) * 0.2 +
    quantityScore(input.quantityCount) * 0.15 +
    restaurantWeight * 0.2 +
    itemComplexityWeight * 0.1;

  // Night-time crisis waves hit harder — a small boost, not a hard override,
  // so it can nudge a borderline basket up one band near midnight.
  if (isNightStart(input.startedAt ?? new Date())) {
    score += 0.6;
  }

  score = Math.min(5, Math.max(1, score));
  return buildDurationResult(scoreToBand(score));
}

export function bandFromSeconds(seconds: number): CrisisDurationBand {
  const match = DURATION_BAND_ORDER.find((band) => CRISIS_DURATION_CONFIG[band] === seconds);
  return match ?? "standard";
}
