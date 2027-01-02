"use client";

import { useSyncExternalStore } from "react";

import { createProgressStore, LOADING, type ProgressStore } from "./progressStore";

export const progressStore: ProgressStore = createProgressStore(() => window.localStorage);

// For as long as the tab is open. The store keeps its copy on pages that don't show progress, so it has to hear
// what another tab saves there too.
if (typeof window !== "undefined") window.addEventListener("storage", progressStore.reload);

export function useProgress() {
  return useSyncExternalStore(progressStore.subscribe, progressStore.getSnapshot, () => LOADING);
}
