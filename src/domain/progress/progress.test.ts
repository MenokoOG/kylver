import { describe, expect, test } from "vitest";

import {
  emptyProgress,
  MAX_PROGRESS_LENGTH,
  parseProgress,
  recordAnswer,
  recordCarved,
  recordReadingTest,
  serializeProgress,
} from "./progress.ts";

const NOW = Date.UTC(2026, 11, 23);

/** A real version 1 file. Never edit it: later versions have to keep reading it. */
const VERSION_1_FILE =
  '{"version":1,"carved":["uruz","ansuz"],"reviews":{"uruz":{"step":2,"dueAt":1798243200000},"ansuz":{"step":0,"dueAt":1797984000000}},"readingTests":[{"takenAt":1797984000000,"correct":17,"total":20,"passed":true}]}';

describe("parsing", () => {
  test("a version 1 file is read in full", () => {
    const parsed = parseProgress(VERSION_1_FILE);
    if (!parsed.ok) throw new Error(parsed.problem);
    expect(parsed.progress.carved).toEqual(["uruz", "ansuz"]);
    expect(serializeProgress(parsed.progress)).toBe(VERSION_1_FILE);
  });

  test.each([
    ["not JSON", "{oops", "not-json"],
    ["a newer version", '{"version":2,"anything":true}', "newer-version"],
    ["too large", " ".repeat(MAX_PROGRESS_LENGTH + 1), "too-large"],
    ["no version", "{}", "wrong-shape"],
    ["not an object", "null", "wrong-shape"],
    ["an unknown rune", VERSION_1_FILE.replaceAll("uruz", "yr"), "wrong-shape"],
    ["an extra field", VERSION_1_FILE.replace("{", '{"name":"someone",'), "wrong-shape"],
    ["a rune carved twice", VERSION_1_FILE.replace('["uruz","ansuz"]', '["uruz","uruz"]'), "wrong-shape"],
    ["a review step out of range", VERSION_1_FILE.replace('"step":2', '"step":9'), "wrong-shape"],
    ["more correct than total", VERSION_1_FILE.replace('"correct":17', '"correct":21'), "wrong-shape"],
  ])("%s is refused", (_, text, problem) => {
    expect(parseProgress(text)).toEqual({ ok: false, problem });
  });
});

describe("recording", () => {
  test("carving a rune adds it to the stone and to review", () => {
    expect(recordCarved(emptyProgress(), "uruz", NOW)).toMatchObject({
      carved: ["uruz"],
      reviews: { uruz: { step: 0, dueAt: NOW } },
    });
  });

  test("carving it again keeps the review state", () => {
    const learned = recordAnswer(recordCarved(emptyProgress(), "uruz", NOW), "uruz", true, NOW);
    expect(recordCarved(learned, "uruz", NOW + 5)).toBe(learned);
  });

  test("an answer for a rune that isn't carved still starts its review", () => {
    expect(recordAnswer(emptyProgress(), "laguz", false, NOW).reviews).toEqual({ laguz: { step: 0, dueAt: NOW } });
  });

  test("a reading test is stored with its score, and the result can be saved and read back", () => {
    const progress = recordReadingTest(
      recordCarved(emptyProgress(), "uruz", NOW),
      [{ runeIds: ["uruz", "laguz"], answers: ["uruz", null] }],
      NOW,
    );
    expect(progress.readingTests).toEqual([{ takenAt: NOW, correct: 1, total: 2, passed: false }]);
    expect(parseProgress(serializeProgress(progress))).toEqual({ ok: true, progress });
  });
});

describe("renamed runes", () => {
  test("moves progress saved under an old rune id to the new one", () => {
    const review = { step: 1, dueAt: 5 };
    const saved = JSON.stringify({ version: 1, carved: ["kaunan", "raido"], reviews: { kaunan: review }, readingTests: [] });
    const parsed = parseProgress(saved);
    expect(parsed).toEqual({
      ok: true,
      progress: { version: 1, carved: ["kenaz", "raidho"], reviews: { kenaz: review }, readingTests: [] },
    });
  });
});
