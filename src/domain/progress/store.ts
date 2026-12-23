import { emptyProgress, parseProgress, serializeProgress, type Progress, type ProgressProblem } from "./progress.ts";

const KEY = "kylver.progress";

/** The part of the browser's localStorage this needs. Browsers can throw on either call. */
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export type LoadedProgress =
  | { status: "ready"; progress: Progress }
  | { status: "unavailable"; progress: Progress }
  | { status: "damaged"; problem: ProgressProblem; raw: string };

/**
 * Damaged data comes back as it was, with no empty progress to fall back on. The caller has to offer
 * the raw text as a download before saving anything over it.
 */
export function loadProgress(store: KeyValueStore): LoadedProgress {
  let raw: string | null;
  try {
    raw = store.getItem(KEY);
  } catch {
    return { status: "unavailable", progress: emptyProgress() };
  }
  if (raw === null) return { status: "ready", progress: emptyProgress() };
  const parsed = parseProgress(raw);
  return parsed.ok
    ? { status: "ready", progress: parsed.progress }
    : { status: "damaged", problem: parsed.problem, raw };
}

/** Returns false when the browser refuses, so the app can say progress won't be saved. */
export function saveProgress(store: KeyValueStore, progress: Progress): boolean {
  try {
    store.setItem(KEY, serializeProgress(progress));
    return true;
  } catch {
    return false;
  }
}
