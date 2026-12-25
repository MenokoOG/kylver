import { expect, test } from "vitest";

import { RUNE_IDS } from "../content-schema.ts";
import { MAX_WRITING_LENGTH, spell } from "./spell.ts";

test("letters become runes, one word at a time, whatever the case", () => {
  expect(spell("Alu  alu")).toEqual({ words: [["ansuz", "laguz", "uruz"], ["ansuz", "laguz", "uruz"]], skipped: [] });
});

test("th and ng are one rune each, and x is two", () => {
  expect(spell("thing").words).toEqual([["thurisaz", "isa", "ingwaz"]]);
  expect(spell("ax").words).toEqual([["ansuz", "kenaz", "sowilo"]]);
});

test("what has no rune is left out and named once", () => {
  expect(spell("r2-d2!")).toEqual({ words: [["raidho", "dagaz"]], skipped: ["2", "-", "!"] });
  expect(spell("  42 ")).toEqual({ words: [], skipped: ["4", "2"] });
});

test("the whole alphabet is covered with runes that exist, and long text is cut", () => {
  const { words, skipped } = spell("abcdefghijklm nopqrstuvwxyz");
  expect(skipped).toEqual([]);
  for (const id of words.flat()) expect(RUNE_IDS).toContain(id);
  expect(spell("a".repeat(MAX_WRITING_LENGTH + 5)).words[0]).toHaveLength(MAX_WRITING_LENGTH);
});
