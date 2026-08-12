// Shared, cuisine-agnostic menu filler used to round out every generated
// restaurant's menu alongside its own signature items. Everything here is
// generic/fictional — no real product names or brands.

export type TemplateItem = {
  name: string;
  section: string;
  priceHint: "low" | "mid" | "high";
  tags: string[];
};

export const DRINK_TEMPLATES: TemplateItem[] = [
  { name: "Ayran", section: "İçecekler", priceHint: "low", tags: ["içecek"] },
  { name: "Kola", section: "İçecekler", priceHint: "low", tags: ["içecek"] },
  { name: "Maden Suyu", section: "İçecekler", priceHint: "low", tags: ["içecek"] },
  { name: "Limonata", section: "İçecekler", priceHint: "low", tags: ["içecek"] },
  { name: "Ice Tea", section: "İçecekler", priceHint: "low", tags: ["içecek"] },
  { name: "Türk Kahvesi", section: "İçecekler", priceHint: "low", tags: ["içecek", "kahve"] },
  { name: "Filtre Kahve", section: "İçecekler", priceHint: "low", tags: ["içecek", "kahve"] },
  { name: "Taze Sıkılmış Portakal Suyu", section: "İçecekler", priceHint: "mid", tags: ["içecek"] },
  { name: "Bitki Çayı", section: "İçecekler", priceHint: "low", tags: ["içecek", "çay"] },
  { name: "Smoothie", section: "İçecekler", priceHint: "mid", tags: ["içecek"] },
];

export const DESSERT_TEMPLATES: TemplateItem[] = [
  { name: "Sütlaç", section: "Tatlılar", priceHint: "mid", tags: ["tatlı"] },
  { name: "Cheesecake", section: "Tatlılar", priceHint: "mid", tags: ["tatlı"] },
  { name: "Brownie", section: "Tatlılar", priceHint: "mid", tags: ["tatlı"] },
  { name: "Waffle", section: "Tatlılar", priceHint: "mid", tags: ["tatlı"] },
  { name: "Dondurma", section: "Tatlılar", priceHint: "low", tags: ["tatlı"] },
  { name: "Profiterol", section: "Tatlılar", priceHint: "mid", tags: ["tatlı"] },
  { name: "Kurabiye Tabağı", section: "Tatlılar", priceHint: "low", tags: ["tatlı"] },
];

export const SIDE_TEMPLATES: TemplateItem[] = [
  { name: "Patates Kızartması", section: "Yan Ürünler", priceHint: "low", tags: ["yan ürün"] },
  { name: "Pilav", section: "Yan Ürünler", priceHint: "low", tags: ["yan ürün"] },
  { name: "Mevsim Salata", section: "Yan Ürünler", priceHint: "low", tags: ["yan ürün"] },
  { name: "Közlenmiş Sebze", section: "Yan Ürünler", priceHint: "low", tags: ["yan ürün"] },
  { name: "Ekmek Sepeti", section: "Yan Ürünler", priceHint: "low", tags: ["yan ürün"] },
];

export const SAUCE_EXTRA_TEMPLATES: TemplateItem[] = [
  { name: "Acı Sos", section: "Soslar & Ekstralar", priceHint: "low", tags: ["sos"] },
  { name: "Sarımsak Sosu", section: "Soslar & Ekstralar", priceHint: "low", tags: ["sos"] },
  { name: "Nane-Yoğurt Sosu", section: "Soslar & Ekstralar", priceHint: "low", tags: ["sos"] },
  { name: "Ekstra Peynir", section: "Soslar & Ekstralar", priceHint: "low", tags: ["ekstra"] },
  { name: "Ekstra Porsiyon", section: "Soslar & Ekstralar", priceHint: "mid", tags: ["ekstra"] },
];

// Adjective/format modifiers used to turn a single signature item into
// several distinct-looking menu entries without hand-authoring each one.
export const ITEM_MODIFIERS = ["Klasik", "Büyük Boy", "Baharatlı", "Ekstra Malzemeli", "Mini", "Aile Boyu"];

export const RESTAURANT_NAME_SUFFIXES = [
  "Sofrası",
  "Mutfağı",
  "Durağı",
  "Evi",
  "Köşesi",
  "Bahçesi",
  "Hanesi",
  "Salonu",
  "Fırını",
  "Odası",
  "Tezgahı",
  "Barı",
];

// Absolute bands (not proportional to a restaurant's entrée price range) —
// a Kola or a side salad should cost roughly the same everywhere, with only
// a mild bump for pricier/fancier restaurants.
const ABSOLUTE_HINT_RANGE: Record<TemplateItem["priceHint"], [number, number]> = {
  low: [25, 70],
  mid: [60, 160],
  high: [120, 320],
};

export function priceForHint(hint: TemplateItem["priceHint"], restaurantRange: [number, number]): [number, number] {
  const [min, max] = ABSOLUTE_HINT_RANGE[hint];
  const scale = Math.min(1.8, Math.max(0.75, restaurantRange[1] / 400));
  return [Math.round(min * scale), Math.round(max * scale)];
}
