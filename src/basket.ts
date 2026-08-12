import type { BasketItem } from "./types";

export function getItemTotal(item: BasketItem): number {
  return item.price * (item.quantity ?? 1);
}

export function getBasketTotal(items: BasketItem[]): number {
  return items.reduce((sum, item) => sum + getItemTotal(item), 0);
}

export function getBasketQuantityCount(items: BasketItem[]): number {
  return items.reduce((sum, item) => sum + (item.quantity ?? 1), 0);
}
