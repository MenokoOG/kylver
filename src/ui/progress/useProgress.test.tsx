// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { emptyProgress, recordCarved, serializeProgress } from "@/domain/progress/progress";

import { progressOf } from "./progressStore";
import { progressStore, useProgress } from "./useProgress";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  progressStore.reload();
});

/** What the browser does here when another tab saves. */
function anotherTabSaves(newValue: string) {
  window.localStorage.setItem("kylver.progress", newValue);
  window.dispatchEvent(new StorageEvent("storage", { key: "kylver.progress", newValue }));
}

test("a page opened after another tab saved shows what it saved", () => {
  const first = renderHook(() => useProgress());
  expect(progressOf(first.result.current).carved).toEqual([]);
  first.unmount(); // the learner goes to a page that doesn't show progress

  act(() => anotherTabSaves(serializeProgress(recordCarved(emptyProgress(), "laguz", 1))));

  const back = renderHook(() => useProgress());
  expect(progressOf(back.result.current).carved).toEqual(["laguz"]);
});
