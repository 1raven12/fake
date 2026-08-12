// Deterministic pseudo-random helpers. Same seed string always produces the
// same sequence, so the generated marketplace is stable across reloads
// without needing to persist thousands of generated objects in localStorage.

export function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// mulberry32
export function createRng(seed: string | number): () => number {
  let state = typeof seed === "string" ? hashSeed(seed) : seed >>> 0;
  return function next() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickIndex(rng: () => number, length: number): number {
  return Math.floor(rng() * length) % length;
}

export function pick<T>(rng: () => number, list: readonly T[]): T {
  return list[pickIndex(rng, list.length)];
}

export function pickMany<T>(rng: () => number, list: readonly T[], count: number): T[] {
  const pool = [...list];
  const result: T[] = [];
  const n = Math.min(count, pool.length);
  for (let i = 0; i < n; i += 1) {
    const index = pickIndex(rng, pool.length);
    result.push(pool[index]);
    pool.splice(index, 1);
  }
  return result;
}

export function intBetween(rng: () => number, min: number, max: number): number {
  if (max <= min) return min;
  return Math.floor(rng() * (max - min + 1)) + min;
}

// Rounds to a "menu-looking" price ending in 0, 5, or 9.
export function niceMenuPrice(rng: () => number, min: number, max: number): number {
  const raw = intBetween(rng, min, max);
  const rounded = Math.round(raw / 5) * 5;
  return Math.max(min, Math.min(max, rounded));
}

// Stable seed for "changes once per day" selections (e.g. world tour).
export function todaySeed(date: Date = new Date()): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}
