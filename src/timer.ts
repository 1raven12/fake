// Easy to shorten for local demo/testing, e.g. `2 * 60` for a 2-minute crisis.
export const CRISIS_DURATION_SECONDS = 12 * 60;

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
  atSeconds: number;
};

// Elapsed-seconds thresholds at which each event card first becomes available.
export const CHECKPOINTS: Checkpoint[] = [
  { id: "start", atSeconds: 0 },
  { id: "triggerCheck", atSeconds: 60 },
  { id: "microAction", atSeconds: 150 },
  { id: "moneyMirror", atSeconds: 270 },
  { id: "defenseItem", atSeconds: 360 },
  { id: "shopPreview", atSeconds: 480 },
  { id: "finalWarning", atSeconds: 600 },
  { id: "finalMinute", atSeconds: 660 },
  { id: "complete", atSeconds: CRISIS_DURATION_SECONDS },
];

export function getElapsedSeconds(startedAt: string, now: number = Date.now()): number {
  const started = new Date(startedAt).getTime();
  return Math.max(0, Math.floor((now - started) / 1000));
}

export function getRemainingSeconds(startedAt: string, now: number = Date.now()): number {
  const elapsed = getElapsedSeconds(startedAt, now);
  return Math.max(0, CRISIS_DURATION_SECONDS - elapsed);
}

export function isCrisisReady(startedAt: string, now: number = Date.now()): boolean {
  return getRemainingSeconds(startedAt, now) <= 0;
}

export function getBossHealthRatio(startedAt: string, now: number = Date.now()): number {
  const remaining = getRemainingSeconds(startedAt, now);
  return remaining / CRISIS_DURATION_SECONDS;
}

export function getActiveCheckpoint(startedAt: string, now: number = Date.now()): CheckpointId {
  const elapsed = getElapsedSeconds(startedAt, now);
  let active: CheckpointId = "start";
  for (const checkpoint of CHECKPOINTS) {
    if (elapsed >= checkpoint.atSeconds) {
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
