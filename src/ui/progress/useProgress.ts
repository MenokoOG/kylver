"use client";

import { useSyncExternalStore } from "react";

import { createProgressStore, LOADING, type ProgressStore } from "./progressStore";

export const progressStore: ProgressStore = createProgressStore(() => window.localStorage);

function subscribe(listener: () => void): () => void {
  const unsubscribe = progressStore.subscribe(listener);
  window.addEventListener("storage", progressStore.reload);
  return () => {
    unsubscribe();
    window.removeEventListener("storage", progressStore.reload);
  };
}

export function useProgress() {
  return useSyncExternalStore(subscribe, progressStore.getSnapshot, () => LOADING);
}
