import { getNode, nodeHasAncestor } from "./foodAtlas";
import type { GeneratedRestaurant } from "./restaurantGenerator";
import { CATALOG } from "./restaurantGenerator";
import { createRng, todaySeed } from "./seededRandom";

export type UmbrellaSubcategory = {
  id: string;
  labelTR: string;
  match: (r: GeneratedRestaurant) => boolean;
};

export type UmbrellaCategory = {
  id: string;
  labelTR: string;
  subtitleTR?: string;
  match: (r: GeneratedRestaurant) => boolean;
  subcategories: UmbrellaSubcategory[];
};

// Matches a restaurant whose generating node *is* targetId, is a
// city/style/derived child of it ("istanbul-pastane" under "istanbul"), or
// has it as a taxonomy ancestor (e.g. "japonya" under "asya").
function matchNode(targetId: string): (r: GeneratedRestaurant) => boolean {
  return (r) => {
    if (r.nodeId === targetId || r.nodeId.startsWith(`${targetId}-`)) return true;
    const node = getNode(r.nodeId);
    return node ? nodeHasAncestor(node, targetId) : false;
  };
}

function matchAnyTag(tags: string[]): (r: GeneratedRestaurant) => boolean {
  return (r) => r.tags.some((t) => tags.includes(t)) || r.menu.some((item) => item.tags.some((t) => tags.includes(t)));
}

function sub(id: string, labelTR: string, targetId: string): UmbrellaSubcategory {
  return { id, labelTR, match: matchNode(targetId) };
}

const TURKIYE_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("istanbul", "İstanbul", "istanbul"),
  sub("izmir", "İzmir", "izmir-kumru"),
  sub("adana", "Adana", "adana"),
  sub("gaziantep", "Gaziantep", "gaziantep-kebap"),
  sub("hatay", "Hatay", "hatay-kunefe"),
  sub("van", "Van", "van"),
  sub("kayseri", "Kayseri", "kayseri"),
  sub("konya", "Konya", "konya"),
  sub("trabzon", "Trabzon", "trabzon"),
  sub("ege", "Ege", "ege"),
  sub("karadeniz", "Karadeniz", "karadeniz"),
  sub("guneydogu", "Güneydoğu", "guneydogu-anadolu"),
  sub("ic-anadolu", "İç Anadolu", "ic-anadolu"),
  sub("borekciler", "Börekçiler", "borekciler"),
  sub("kumpirciler", "Kumpirciler", "kumpirciler"),
  sub("pideciler", "Pideciler", "pideciler"),
  sub("manticilar", "Mantıcılar", "manticilar"),
  sub("tatlicilar", "Tatlıcılar", "tatlicilar"),
];

const ASYA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("japon", "Japon", "japonya"),
  sub("kore", "Kore", "kore"),
  sub("cin", "Çin", "cin"),
  sub("tayland", "Tayland", "tayland"),
  sub("vietnam", "Vietnam", "vietnam"),
  sub("filipinler", "Filipinler", "filipinler"),
  sub("endonezya", "Endonezya", "endonezya"),
  sub("malezya", "Malezya", "malezya"),
  sub("singapur", "Singapur", "singapur"),
  sub("tibet", "Tibet Esintili", "tibet-esintili"),
  sub("mogolistan", "Moğolistan", "mogolistan"),
  sub("sri-lanka", "Sri Lanka", "sri-lanka"),
  sub("nepal", "Nepal", "nepal"),
];

const AVRUPA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("almanya", "Almanya", "almanya"),
  sub("ingiltere-pub", "İngiliz Pub", "ingiltere"),
  sub("iskocya", "İskoç Pastanesi", "iskocya"),
  sub("irlanda", "İrlanda Kahvaltısı", "irlanda"),
  sub("fransa", "Fransız Bistrosu", "fransa"),
  sub("italya", "İtalyan Bölgesel", "italya"),
  sub("ispanya", "İspanyol Tapas", "ispanya"),
  sub("portekiz", "Portekiz Deniz Ürünleri", "portekiz"),
  sub("polonya", "Polonya Pierogi", "polonya"),
  sub("ukrayna", "Ukrayna", "ukrayna"),
  sub("balkanlar", "Balkan", "balkanlar"),
  sub("yunanistan", "Yunan", "yunanistan"),
  sub("iskandinavya", "Nordic", "iskandinavya"),
  sub("baltik", "Baltık", "baltik"),
  sub("isvicre", "İsviçre", "isvicre"),
  sub("avusturya", "Avusturya", "avusturya"),
];

const AFRIKA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("fas", "Fas", "fas"),
  sub("tunus", "Tunus", "tunus"),
  sub("misir", "Mısır", "misir"),
  sub("etiyopya", "Etiyopya", "etiyopya"),
  sub("eritre", "Eritre", "eritre"),
  sub("nijerya", "Nijerya", "nijerya"),
  sub("gana", "Gana", "gana"),
  sub("senegal", "Senegal", "senegal"),
  sub("guney-afrika", "Güney Afrika", "guney-afrika-cumhuriyeti"),
  sub("kenya", "Kenya", "kenya"),
  sub("somali", "Somali", "somali"),
  sub("sudan", "Sudan", "sudan"),
  sub("kongo", "Kongo Esintili", "kongo"),
  sub("bati-afrika", "Batı Afrika", "bati-afrika"),
  sub("dogu-afrika", "Doğu Afrika", "dogu-afrika"),
];

const AMERIKA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("american-diner", "Amerikan Diner", "american-diner"),
  sub("ny-slice", "New York Slice", "ny-slice"),
  sub("southern-bbq", "Güney BBQ & Soul Food", "southern-bbq"),
  sub("tex-mex", "Tex-Mex", "tex-mex-shops"),
  sub("kanada", "Kanada Poutine", "poutine-shops"),
];

const LATIN_AMERIKA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("meksika", "Meksika", "meksika"),
  sub("peru", "Peru", "peru"),
  sub("brezilya", "Brezilya", "brezilya"),
  sub("kolombiya", "Kolombiya", "kolombiya"),
  sub("arjantin", "Arjantin", "arjantin"),
  sub("sili", "Şili", "sili"),
  sub("venezuela", "Venezuela", "venezuela"),
];

const KARAYIP_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("jamaika", "Jamaika", "jamaika"),
  sub("kuba", "Küba", "kuba"),
  sub("dominik", "Dominik Cumhuriyeti", "dominik-cumhuriyeti"),
  sub("haiti", "Haiti", "haiti"),
];

const OKYANUSYA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("avustralya", "Avustralya Kafe", "avustralya"),
  sub("yeni-zelanda", "Yeni Zelanda Fırını", "yeni-zelanda"),
  sub("pasifik", "Pasifik Adaları Kase", "pasifik-adalari"),
  sub("hawaii", "Hawaii Esintili", "hawaii-esintili"),
  sub("samoa", "Samoa Esintili", "samoa"),
  sub("fiji", "Fiji Esintili", "fiji"),
];

const ORTA_DOGU_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("lubnan", "Lübnan", "lubnan"),
  sub("suriye", "Suriye", "suriye"),
  sub("urdun", "Ürdün", "urdun"),
  sub("korfez", "Körfez", "korfez"),
  sub("iran", "İran", "iran"),
  sub("irak", "Irak", "irak"),
];

const ORTA_ASYA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("kazakistan", "Kazakistan", "kazakistan"),
  sub("ozbekistan", "Özbekistan", "ozbekistan"),
  sub("kirgizistan", "Kırgızistan", "kirgizistan"),
];

const GUNEY_ASYA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("hindistan", "Hindistan", "hindistan"),
  sub("pakistan", "Pakistan", "pakistan"),
  sub("banglades", "Bangladeş", "banglades"),
  sub("sri-lanka-2", "Sri Lanka", "sri-lanka"),
  sub("nepal-2", "Nepal", "nepal"),
];

const DOGU_ASYA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("japonya-2", "Japonya", "japonya"),
  sub("kore-2", "Kore", "kore"),
  sub("cin-2", "Çin", "cin"),
  sub("tayvan", "Tayvan", "tayvan"),
  sub("mogolistan-2", "Moğolistan", "mogolistan"),
];

const GUNEYDOGU_ASYA_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("tayland-2", "Tayland", "tayland"),
  sub("vietnam-2", "Vietnam", "vietnam"),
  sub("endonezya-2", "Endonezya", "endonezya"),
  sub("malezya-2", "Malezya", "malezya"),
  sub("filipinler-2", "Filipinler", "filipinler"),
];

const KUZEY_ARKTIK_SUBCATEGORIES: UmbrellaSubcategory[] = [
  sub("gronland", "Grönland Esintili", "gronland"),
  sub("svalbard", "Svalbard Esintili", "svalbard-esintili"),
  sub("kutup-yerli", "Kuzey Yerli Halkları Esintili", "kuzey-yerli-mutfagi-esintili"),
];

const ANTARKTIKA_SUBCATEGORIES: UmbrellaSubcategory[] = [sub("arastirma-kantini", "Araştırma İstasyonu Kantini", "antarctica-research-canteen")];

export const UMBRELLA_CATEGORIES: UmbrellaCategory[] = [
  {
    id: "yakinimdaki-gibi",
    labelTR: "Yakınımdaki Gibi",
    subtitleTR: "Konum kullanılmaz — bunlar günlük, tanıdık gelen lezzetler.",
    match: matchAnyTag(["ev yemeği", "günlük", "sokak", "kahve", "çay"]),
    subcategories: [],
  },
  {
    id: "populer",
    labelTR: "Popüler",
    match: (r) => r.isPopular,
    subcategories: [],
  },
  { id: "turkiye", labelTR: "Türkiye", match: matchNode("turkiye"), subcategories: TURKIYE_SUBCATEGORIES },
  { id: "avrupa", labelTR: "Avrupa", match: matchNode("avrupa"), subcategories: AVRUPA_SUBCATEGORIES },
  { id: "orta-dogu", labelTR: "Orta Doğu", match: matchNode("orta-dogu"), subcategories: ORTA_DOGU_SUBCATEGORIES },
  { id: "afrika", labelTR: "Afrika", match: matchNode("afrika"), subcategories: AFRIKA_SUBCATEGORIES },
  {
    id: "asya",
    labelTR: "Asya",
    match: matchNode("asya"),
    subcategories: ASYA_SUBCATEGORIES,
  },
  { id: "guneydogu-asya", labelTR: "Güneydoğu Asya", match: matchNode("guneydogu-asya"), subcategories: GUNEYDOGU_ASYA_SUBCATEGORIES },
  { id: "dogu-asya", labelTR: "Doğu Asya", match: matchNode("dogu-asya"), subcategories: DOGU_ASYA_SUBCATEGORIES },
  { id: "guney-asya", labelTR: "Güney Asya", match: matchNode("guney-asya"), subcategories: GUNEY_ASYA_SUBCATEGORIES },
  { id: "orta-asya", labelTR: "Orta Asya", match: matchNode("orta-asya"), subcategories: ORTA_ASYA_SUBCATEGORIES },
  { id: "amerika", labelTR: "Amerika", match: matchNode("amerika"), subcategories: AMERIKA_SUBCATEGORIES },
  { id: "latin-amerika", labelTR: "Latin Amerika", match: matchNode("latin-amerika"), subcategories: LATIN_AMERIKA_SUBCATEGORIES },
  { id: "karayipler", labelTR: "Karayipler", match: matchNode("karayipler"), subcategories: KARAYIP_SUBCATEGORIES },
  { id: "okyanusya", labelTR: "Okyanusya", match: matchNode("okyanusya"), subcategories: OKYANUSYA_SUBCATEGORIES },
  { id: "kuzey-arktik", labelTR: "Kuzey / Arktik", match: matchNode("kuzey-arktik"), subcategories: KUZEY_ARKTIK_SUBCATEGORIES },
  { id: "antarktika", labelTR: "Antarktika", match: matchNode("antarktika"), subcategories: ANTARKTIKA_SUBCATEGORIES },
  {
    id: "tatli-bakery",
    labelTR: "Tatlı & Bakery",
    match: matchAnyTag(["tatlı", "fırın", "ekmek", "dessert", "pastane"]),
    subcategories: [],
  },
  { id: "kahve-icecek", labelTR: "Kahve & İçecek", match: matchAnyTag(["kahve", "çay", "içecek", "smoothie"]), subcategories: [] },
  { id: "vegan-vejetaryen", labelTR: "Vegan & Vejetaryen", match: matchAnyTag(["vegan", "vejetaryen"]), subcategories: [] },
  { id: "sokak-lezzetleri", labelTR: "Sokak Lezzetleri", match: matchAnyTag(["sokak"]), subcategories: [] },
  { id: "ev-yemekleri", labelTR: "Ev Yemekleri", match: matchAnyTag(["ev yemeği"]), subcategories: [] },
  { id: "deniz-urunleri", labelTR: "Deniz Ürünleri", match: matchAnyTag(["deniz ürünleri", "balık"]), subcategories: [] },
  {
    id: "gece-krizleri",
    labelTR: "Gece Krizleri",
    subtitleTR: "Gece kriz anlarında akla gelen tanıdık lezzetler.",
    match: (r) => r.isNightFriendly,
    subcategories: [],
  },
  { id: "fusion", labelTR: "Fusion", match: matchAnyTag(["fusion", "modern"]), subcategories: [] },
];

export function getRestaurantsForUmbrella(umbrellaId: string): GeneratedRestaurant[] {
  const umbrella = UMBRELLA_CATEGORIES.find((u) => u.id === umbrellaId);
  if (!umbrella) return [];
  return CATALOG.filter(umbrella.match);
}

export function getRestaurantsForSubcategory(umbrellaId: string, subcategoryId: string): GeneratedRestaurant[] {
  const umbrella = UMBRELLA_CATEGORIES.find((u) => u.id === umbrellaId);
  const subcategory = umbrella?.subcategories.find((s) => s.id === subcategoryId);
  if (!subcategory) return [];
  return CATALOG.filter(subcategory.match);
}

// ---------------------------------------------------------------------------
// World tour — a small, deterministic-per-day sample of unusual/exciting
// cuisine nodes for the "Bugün dünyanın neresinden kriz geliyor?" section.
// ---------------------------------------------------------------------------

const WORLD_TOUR_NODE_IDS = [
  "van",
  "tayland",
  "peru",
  "gronland",
  "antarctica-research-canteen",
  "etiyopya",
  "gurcistan",
  "vietnam",
  "mogolistan",
  "hawaii-esintili",
  "fas",
  "nijerya",
  "kazakistan",
  "izmir-boyoz",
  "kayseri",
  "kongo",
  "svalbard-esintili",
  "japonya",
  "brezilya",
  "gaziantep-baklava",
];

export type WorldTourPick = {
  nodeId: string;
  labelTR: string;
  restaurant: GeneratedRestaurant | null;
};

export function getWorldTourPicks(count = 5, date: Date = new Date()): WorldTourPick[] {
  const rng = createRng(`world-tour-${todaySeed(date)}`);
  const pool = [...WORLD_TOUR_NODE_IDS];
  const picks: WorldTourPick[] = [];
  const n = Math.min(count, pool.length);
  for (let i = 0; i < n; i += 1) {
    const index = Math.floor(rng() * pool.length);
    const nodeId = pool.splice(index, 1)[0];
    const node = getNode(nodeId);
    const restaurant = CATALOG.find((r) => r.nodeId === nodeId || r.nodeId.startsWith(`${nodeId}-`)) ?? null;
    picks.push({ nodeId, labelTR: node?.labelTR ?? nodeId, restaurant });
  }
  return picks;
}

export function pickSurpriseRestaurant(): GeneratedRestaurant {
  return CATALOG[Math.floor(Math.random() * CATALOG.length)];
}
