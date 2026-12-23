import { expect, test } from "vitest";

import { emptyProgress, recordCarved } from "./progress.ts";
import { loadProgress, saveProgress, type KeyValueStore } from "./store.ts";

function memoryStore(saved: string | null = null): KeyValueStore & { saved: string | null } {
  return {
    saved,
    getItem() {
      return this.saved;
    },
    setItem(_, value) {
      this.saved = value;
    },
  };
}

const blocked: KeyValueStore = {
  getItem() {
    throw new Error("SecurityError");
  },
  setItem() {
    throw new Error("QuotaExceededError");
  },
};

test("a first visit starts empty", () => {
  expect(loadProgress(memoryStore())).toEqual({ status: "ready", progress: emptyProgress() });
});

test("saved progress comes back", () => {
  const store = memoryStore();
  const progress = recordCarved(emptyProgress(), "ansuz", 1);

  expect(saveProgress(store, progress)).toBe(true);
  expect(loadProgress(store)).toEqual({ status: "ready", progress });
});

test("blocked or full storage is reported and doesn't crash", () => {
  expect(loadProgress(blocked)).toEqual({ status: "unavailable", progress: emptyProgress() });
  expect(saveProgress(blocked, emptyProgress())).toBe(false);
});

test("damaged data is handed back untouched", () => {
  const store = memoryStore("{half a file");

  expect(loadProgress(store)).toEqual({ status: "damaged", problem: "not-json", raw: "{half a file" });
  expect(store.saved).toBe("{half a file");
});
