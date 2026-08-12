import type { AppState } from "./types";

export const STORAGE_KEY = "kendi-dukkanin-state-v1";

export const INITIAL_STATE: AppState = {
  totalSavedTL: 0,
  sessions: [],
  cards: [],
  activeSessionId: undefined,
  lastCompletedAt: undefined,
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...INITIAL_STATE };
    const parsed = JSON.parse(raw) as AppState;
    return {
      ...INITIAL_STATE,
      ...parsed,
    };
  } catch {
    return { ...INITIAL_STATE };
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage may be unavailable (private mode, quota) — fail silently,
    // the app still works for the current session in memory.
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
