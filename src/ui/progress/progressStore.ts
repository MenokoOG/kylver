import { emptyProgress, type Progress } from "@/domain/progress/progress";
import { loadProgress, saveProgress, type KeyValueStore, type LoadedProgress } from "@/domain/progress/store";

/** "loading" is what the prebuilt page shows before the browser has read anything. */
export type ProgressState = LoadedProgress | { status: "loading"; progress: Progress };

export const LOADING: ProgressState = { status: "loading", progress: emptyProgress() };

/** Damaged data has no progress to show until the learner starts fresh. */
export function progressOf(state: ProgressState): Progress {
  return state.status === "damaged" ? emptyProgress() : state.progress;
}

export interface ProgressStore {
  subscribe(listener: () => void): () => void;
  getSnapshot(): ProgressState;
  update(change: (progress: Progress) => Progress): void;
  /** Gives up on damaged data and starts again. Only called when the learner asks. */
  startFresh(): void;
  /** Forgets the cached copy, so the next read sees what another tab saved. */
  reload(): void;
}

export function createProgressStore(storage: () => KeyValueStore): ProgressStore {
  let state: ProgressState | undefined;
  const listeners = new Set<() => void>();

  // Some browsers throw on the storage object itself, so every use goes through here.
  const safe: KeyValueStore = {
    getItem: (key) => storage().getItem(key),
    setItem: (key, value) => storage().setItem(key, value),
  };

  function set(next: ProgressState | undefined): void {
    state = next;
    listeners.forEach((listener) => listener());
  }

  function save(progress: Progress): void {
    // A failed save still keeps the progress for this visit, and the banner says it won't last.
    set({ status: saveProgress(safe, progress) ? "ready" : "unavailable", progress });
  }

  const getSnapshot = (): ProgressState => (state ??= loadProgress(safe));

  /** What a change starts from: the stored progress, because another tab may have saved since the last read. */
  function latest(): ProgressState {
    const cached = getSnapshot();
    if (cached.status !== "ready") return cached;
    const stored = loadProgress(safe);
    return stored.status === "unavailable" ? cached : stored;
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot,
    update(change) {
      const current = latest();
      // Nothing is written over damaged data.
      if (current.status === "ready" || current.status === "unavailable") save(change(current.progress));
      else if (current !== state) set(current);
    },
    startFresh: () => save(emptyProgress()),
    reload: () => set(undefined),
  };
}
