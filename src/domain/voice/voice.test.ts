import { expect, test } from "vitest";

import { content } from "../../../content";
import { RUNE_IDS } from "../content-schema";
import { personaPrompt } from "./persona";
import { actualCost, isVoiceModelId, worstCaseCost } from "./pricing";
import { turnsAlternate, voiceRequestSchema } from "./request";

test("every rune has a persona built from its own notes, with labels", () => {
  for (const id of RUNE_IDS) {
    const prompt = personaPrompt(content, id);
    const rune = content.runes.find((entry) => entry.id === id)!;
    expect(prompt).toContain(rune.glyph);
    expect(prompt).toContain(rune.gloss.text);
    expect(prompt).toContain(`[${rune.gloss.label}]`);
    expect(prompt).toContain("rune divination is modern");
    expect(prompt).toContain("an AI plays this rune");
  }
});

test("a persona carries the rune's poem, legend, gods and study notes", () => {
  const prompt = personaPrompt(content, "ansuz");
  expect(prompt).toContain("Os is the source of all speech");
  expect(prompt).toContain("When that poem was written");
  expect(prompt).toContain("Story of");
  expect(prompt).toContain("linked to you [modern]");
  expect(personaPrompt(content, "hagalaz")).toContain("Other shapes");
});

test("a persona for an unknown rune is refused", () => {
  expect(() => personaPrompt({ ...content, runes: [] }, "fehu")).toThrow("No rune called fehu");
});

test("the worst case is never below the real cost of the same text", () => {
  const text = ["a".repeat(4000), "ᚠᚢᚦ"];
  const worst = worstCaseCost("claude-opus-5-6", text, 1500);
  expect(worst).toBe((4000 + 9 + 200) * 5 + 1500 * 20);
  expect(actualCost("claude-opus-5-6", { inputTokens: 1000, cacheWriteTokens: 0, cacheReadTokens: 0, outputTokens: 300 })).toBe(10000);
  expect(actualCost("claude-haiku-5-5", { inputTokens: 10, cacheWriteTokens: 8, cacheReadTokens: 10, outputTokens: 1 })).toBe(4);
  expect(isVoiceModelId("claude-opus-5-6")).toBe(true);
  expect(isVoiceModelId("toString")).toBe(false);
});

test("a request is checked for rune, length and shape", () => {
  const good = { runeId: "fehu", turns: [], message: " hello " };
  expect(voiceRequestSchema.parse(good).message).toBe("hello");
  expect(voiceRequestSchema.safeParse({ ...good, runeId: "nope" }).success).toBe(false);
  expect(voiceRequestSchema.safeParse({ ...good, message: "x".repeat(501) }).success).toBe(false);
  expect(voiceRequestSchema.safeParse({ ...good, extra: 1 }).success).toBe(false);
  expect(voiceRequestSchema.safeParse({ ...good, signature: "zz" }).success).toBe(false);
});

test("earlier turns must alternate, learner first", () => {
  expect(turnsAlternate([])).toBe(true);
  expect(turnsAlternate([{ role: "learner", text: "a" }, { role: "rune", text: "b" }])).toBe(true);
  expect(turnsAlternate([{ role: "rune", text: "b" }, { role: "learner", text: "a" }])).toBe(false);
  expect(turnsAlternate([{ role: "learner", text: "a" }])).toBe(false);
});
