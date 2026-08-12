export type CheckpointId =
  | "start"
  | "triggerCheck"
  | "microAction"
  | "moneyMirror"
  | "defenseItem"
  | "shopPreview"
  | "finalWarning"
  | "finalMinute"
  | "complete";

export type Checkpoint = {
  id: CheckpointId;
  atPercent: number;
};

// Percentage-of-duration thresholds, not fixed seconds — this is what lets
// the same event flow work for a 12-minute quick crisis and a 45-minute
// feast crisis alike.
export const CHECKPOINTS: Checkpoint[] = [
  { id: "start", atPercent: 0 },
  { id: "triggerCheck", atPercent: 8 },
  { id: "microAction", atPercent: 20 },
  { id: "moneyMirror", atPercent: 38 },
  { id: "defenseItem", atPercent: 50 },
  { id: "shopPreview", atPercent: 67 },
  { id: "finalWarning", atPercent: 83 },
  { id: "finalMinute", atPercent: 92 },
  { id: "complete", atPercent: 100 },
];

export function getElapsedSeconds(startedAt: string, now: number = Date.now()): number {
  const started = new Date(startedAt).getTime();
  return Math.max(0, Math.floor((now - started) / 1000));
}

export function getRemainingSeconds(startedAt: string, durationSeconds: number, now: number = Date.now()): number {
  const elapsed = getElapsedSeconds(startedAt, now);
  return Math.max(0, durationSeconds - elapsed);
}

export function isCrisisReady(startedAt: string, durationSeconds: number, now: number = Date.now()): boolean {
  return getRemainingSeconds(startedAt, durationSeconds, now) <= 0;
}

export function getBossHealthRatio(startedAt: string, durationSeconds: number, now: number = Date.now()): number {
  const remaining = getRemainingSeconds(startedAt, durationSeconds, now);
  return durationSeconds > 0 ? remaining / durationSeconds : 0;
}

export function getElapsedPercent(startedAt: string, durationSeconds: number, now: number = Date.now()): number {
  if (durationSeconds <= 0) return 100;
  const elapsed = getElapsedSeconds(startedAt, now);
  return Math.min(100, (elapsed / durationSeconds) * 100);
}

export function getActiveCheckpoint(startedAt: string, durationSeconds: number, now: number = Date.now()): CheckpointId {
  const percent = getElapsedPercent(startedAt, durationSeconds, now);
  let active: CheckpointId = "start";
  for (const checkpoint of CHECKPOINTS) {
    if (percent >= checkpoint.atPercent) {
      active = checkpoint.id;
    }
  }
  return active;
}

export function formatSeconds(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
