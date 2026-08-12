// Deterministically generates the fictional marketplace catalog from the
// food atlas + shared templates. Runs once at module load and is cached —
// same nodes always produce the same restaurants and menus.

import type { ComplexityProfile, FoodAtlasNode } from "./foodAtlas";
import { GENERATABLE_NODES, getBreadcrumbTR, getRootId } from "./foodAtlas";
import {
  DESSERT_TEMPLATES,
  DRINK_TEMPLATES,
  ITEM_MODIFIERS,
  RESTAURANT_NAME_SUFFIXES,
  SAUCE_EXTRA_TEMPLATES,
  SIDE_TEMPLATES,
  priceForHint,
  type TemplateItem,
} from "./menuTemplates";
import { createRng, niceMenuPrice, pick, pickMany } from "./seededRandom";

export type GeneratedMenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  section: string;
  tags: string[];
  isSignature: boolean;
  isPopular: boolean;
  complexityHint: ComplexityProfile;
};

export type GeneratedRestaurant = {
  id: string;
  name: string;
  nodeId: string;
  nodeLabelTR: string;
  rootId: string;
  breadcrumbTR: string;
  tags: string[];
  menuSections: string[];
  menu: GeneratedMenuItem[];
  complexityProfile: ComplexityProfile;
  priceRangeTL: [number, number];
  isPopular: boolean;
  isNightFriendly: boolean;
};

const NIGHT_FRIENDLY_TAGS = new Set(["tatlı", "kahve", "çay", "sokak", "kebap", "döner", "dessert", "fırın"]);

const FEATURED_NODE_IDS = new Set([
  "istanbul",
  "istanbul-pastane",
  "izmir-kumru",
  "izmir-boyoz",
  "adana",
  "gaziantep-kebap",
  "gaziantep-baklava",
  "hatay-kunefe",
  "van",
  "kayseri",
  "trabzon",
  "bursa",
  "mersin",
  "kumpirciler",
  "borekciler",
  "pideciler",
  "manticilar",
  "ramen-shops",
  "sushi-shops",
  "thai-curry-shops",
  "vietnam-shops",
  "taco-shops",
  "american-diner",
  "southern-bbq",
  "injera-shops",
  "jollof-shops",
  "pierogi-shops",
  "borscht-shops",
  "khachapuri-shops",
  "ceviche-shops",
  "acai-shops",
  "poutine-shops",
  "dessert-only-shops",
  "bakery-only-shops",
  "coffee-tea-houses",
  "antarctica-research-canteen",
  "gronland",
  "hindistan",
  "japonya",
  "italya",
  "meksika",
  "fransa",
  "tayland",
  "misir",
  "fas",
]);

function restaurantCountForNode(node: FoodAtlasNode): number {
  if (FEATURED_NODE_IDS.has(node.id)) return 3;
  const rng = createRng(`count-${node.id}`);
  return rng() < 0.35 ? 2 : 1;
}

function buildRestaurantName(node: FoodAtlasNode, index: number, rng: () => number): string {
  if (index < node.restaurantNameParts.length) {
    return node.restaurantNameParts[index];
  }
  const suffix = pick(rng, RESTAURANT_NAME_SUFFIXES);
  return `${node.labelTR} ${suffix}`;
}

function isNightFriendly(node: FoodAtlasNode): boolean {
  return node.tags.some((tag) => NIGHT_FRIENDLY_TAGS.has(tag));
}

function modifierPriceMultiplier(modifier: string): number {
  switch (modifier) {
    case "Mini":
      return 0.7;
    case "Büyük Boy":
      return 1.3;
    case "Aile Boyu":
      return 2.2;
    case "Ekstra Malzemeli":
      return 1.2;
    case "Baharatlı":
      return 1.05;
    default:
      return 1;
  }
}

function buildSignatureItems(node: FoodAtlasNode, restaurantId: string, rng: () => number): GeneratedMenuItem[] {
  const items: GeneratedMenuItem[] = [];
  const section = node.menuSections.find((s) => s !== "Popüler" && s !== "İçecekler" && s !== "Tatlılar") ?? node.menuSections[0] ?? "Ana Yemekler";

  node.signatureItems.forEach((name, index) => {
    const price = niceMenuPrice(rng, node.typicalPriceRangeTL[0], node.typicalPriceRangeTL[1]);
    items.push({
      id: `${restaurantId}-sig-${index}`,
      name,
      description: `${node.labelTR} esintili, kurgusal bir menü lezzeti.`,
      price,
      section,
      tags: node.tags,
      isSignature: true,
      isPopular: index < 2,
      complexityHint: node.complexityProfile,
    });
  });

  // A couple of modifier variants so restaurants don't feel like a flat list
  // of exactly N signature dishes.
  const modifierTargets = pickMany(rng, node.signatureItems, Math.min(2, node.signatureItems.length));
  modifierTargets.forEach((baseName, index) => {
    const modifier = pick(rng, ITEM_MODIFIERS);
    const basePrice = niceMenuPrice(rng, node.typicalPriceRangeTL[0], node.typicalPriceRangeTL[1]);
    const price = Math.round(basePrice * modifierPriceMultiplier(modifier));
    items.push({
      id: `${restaurantId}-mod-${index}`,
      name: `${modifier} ${baseName}`,
      description: `${baseName} lezzetinin ${modifier.toLocaleLowerCase("tr")} hâli.`,
      price,
      section,
      tags: node.tags,
      isSignature: true,
      isPopular: false,
      complexityHint: node.complexityProfile,
    });
  });

  return items;
}

function buildTemplateItems(
  node: FoodAtlasNode,
  restaurantId: string,
  rng: () => number,
  templates: TemplateItem[],
  count: number,
  idPrefix: string,
): GeneratedMenuItem[] {
  const chosen = pickMany(rng, templates, Math.min(count, templates.length));
  return chosen.map((template, index) => {
    const [min, max] = priceForHint(template.priceHint, node.typicalPriceRangeTL);
    return {
      id: `${restaurantId}-${idPrefix}-${index}`,
      name: template.name,
      description: "Sepete eşlik eden klasik bir seçenek.",
      price: niceMenuPrice(rng, min, Math.max(min, max)),
      section: template.section,
      tags: template.tags,
      isSignature: false,
      isPopular: false,
      complexityHint: "quick" as ComplexityProfile,
    };
  });
}

function buildRestaurant(node: FoodAtlasNode, index: number): GeneratedRestaurant {
  const seed = `${node.id}-restaurant-${index}`;
  const rng = createRng(seed);
  const id = `rest-${seed}`;
  const name = buildRestaurantName(node, index, rng);

  const signature = buildSignatureItems(node, id, rng);
  const drinks = buildTemplateItems(node, id, rng, DRINK_TEMPLATES, 3, "drink");
  const desserts = buildTemplateItems(node, id, rng, DESSERT_TEMPLATES, 2, "dessert");
  const sides = buildTemplateItems(node, id, rng, SIDE_TEMPLATES, 2, "side");
  const extras = buildTemplateItems(node, id, rng, SAUCE_EXTRA_TEMPLATES, 2, "extra");

  const menu = [...signature, ...drinks, ...desserts, ...sides, ...extras];
  const rootId = getRootId(node.id);

  return {
    id,
    name,
    nodeId: node.id,
    nodeLabelTR: node.labelTR,
    rootId,
    breadcrumbTR: getBreadcrumbTR(node.id),
    tags: node.tags,
    menuSections: [...new Set(menu.map((item) => item.section))],
    menu,
    complexityProfile: node.complexityProfile,
    priceRangeTL: node.typicalPriceRangeTL,
    isPopular: FEATURED_NODE_IDS.has(node.id) && index === 0,
    isNightFriendly: isNightFriendly(node),
  };
}

function generateCatalog(): GeneratedRestaurant[] {
  const restaurants: GeneratedRestaurant[] = [];
  for (const node of GENERATABLE_NODES) {
    const count = restaurantCountForNode(node);
    for (let i = 0; i < count; i += 1) {
      restaurants.push(buildRestaurant(node, i));
    }
  }
  return restaurants;
}

// Computed once per session — restaurants/items are pure functions of the
// atlas + templates, so there is no need to regenerate or persist them.
export const CATALOG: GeneratedRestaurant[] = generateCatalog();

export const CATALOG_STATS = {
  restaurantCount: CATALOG.length,
  menuItemCount: CATALOG.reduce((sum, r) => sum + r.menu.length, 0),
};

const RESTAURANT_BY_ID: Map<string, GeneratedRestaurant> = new Map(CATALOG.map((r) => [r.id, r]));

export function getRestaurant(id: string): GeneratedRestaurant | undefined {
  return RESTAURANT_BY_ID.get(id);
}

function normalize(text: string): string {
  return text.toLocaleLowerCase("tr");
}

export function searchCatalog(query: string, limit = 60): GeneratedRestaurant[] {
  const q = normalize(query.trim());
  if (q.length === 0) return [];

  return CATALOG.filter((restaurant) => {
    if (normalize(restaurant.name).includes(q)) return true;
    if (normalize(restaurant.breadcrumbTR).includes(q)) return true;
    if (restaurant.tags.some((tag) => normalize(tag).includes(q))) return true;
    return restaurant.menu.some((item) => normalize(item.name).includes(q) || normalize(item.description).includes(q));
  }).slice(0, limit);
}

export function getRestaurantsByNodeIds(nodeIds: Set<string>): GeneratedRestaurant[] {
  return CATALOG.filter((r) => nodeIds.has(r.nodeId));
}
