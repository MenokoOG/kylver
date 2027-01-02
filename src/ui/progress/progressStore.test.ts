import { expect, test, vi } from "vitest";

import { emptyProgress, recordCarved, serializeProgress } from "@/domain/progress/progress";

import { createProgressStore, progressOf } from "./progressStore";

function memory(initial?: string) {
  const data = new Map(initial === undefined ? [] : [["kylver.progress", initial]]);
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

test("a change is saved and listeners hear about it", () => {
  const storage = memory();
  const store = createProgressStore(() => storage);
  const listener = vi.fn();
  const unsubscribe = store.subscribe(listener);

  store.update((progress) => recordCarved(progress, "uruz", 1));
  unsubscribe();
  store.update((progress) => recordCarved(progress, "ansuz", 2));

  expect(listener).toHaveBeenCalledTimes(1);
  expect(progressOf(store.getSnapshot()).carved).toEqual(["uruz", "ansuz"]);
  expect(storage.data.get("kylver.progress")).toContain("ansuz");
});

test("damaged data isn't written over until the learner starts fresh", () => {
  const storage = memory("not json");
  const store = createProgressStore(() => storage);

  store.update((progress) => recordCarved(progress, "uruz", 1));
  expect(storage.data.get("kylver.progress")).toBe("not json");
  expect(progressOf(store.getSnapshot())).toEqual(emptyProgress());

  store.startFresh();
  expect(storage.data.get("kylver.progress")).toBe(serializeProgress(emptyProgress()));
});

test("blocked storage keeps progress for the visit and says so", () => {
  const store = createProgressStore(() => {
    throw new Error("blocked");
  });

  store.update((progress) => recordCarved(progress, "uruz", 1));

  expect(store.getSnapshot()).toMatchObject({ status: "unavailable", progress: { carved: ["uruz"] } });
});

test("reload reads what another tab saved", () => {
  const storage = memory();
  const store = createProgressStore(() => storage);
  store.getSnapshot();
  storage.setItem("kylver.progress", serializeProgress(recordCarved(emptyProgress(), "laguz", 1)));

  store.reload();

  expect(progressOf(store.getSnapshot()).carved).toEqual(["laguz"]);
});

test("a change is added to what another tab saved, not to an old copy", () => {
  const storage = memory();
  const store = createProgressStore(() => storage);
  store.getSnapshot();
  storage.setItem("kylver.progress", serializeProgress(recordCarved(emptyProgress(), "laguz", 1)));

  store.update((progress) => recordCarved(progress, "uruz", 2));

  expect(progressOf(store.getSnapshot()).carved).toEqual(["laguz", "uruz"]);
  expect(storage.data.get("kylver.progress")).toContain("laguz");
});

test("data another tab damaged isn't written over, and listeners hear about it", () => {
  const storage = memory();
  const store = createProgressStore(() => storage);
  const listener = vi.fn();
  store.subscribe(listener);
  store.getSnapshot();
  storage.setItem("kylver.progress", "not json");

  store.update((progress) => recordCarved(progress, "uruz", 1));

  expect(storage.data.get("kylver.progress")).toBe("not json");
  expect(store.getSnapshot().status).toBe("damaged");
  expect(listener).toHaveBeenCalledTimes(1);
});

test("storage that stops working keeps the progress of this visit", () => {
  const storage = memory();
  let blocked = false;
  const store = createProgressStore(() => {
    if (blocked) throw new Error("blocked");
    return storage;
  });
  store.update((progress) => recordCarved(progress, "uruz", 1));
  blocked = true;

  store.update((progress) => recordCarved(progress, "laguz", 2));

  expect(store.getSnapshot()).toMatchObject({ status: "unavailable", progress: { carved: ["uruz", "laguz"] } });
});
