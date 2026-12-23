import { describe, expect, test } from "vitest";

import { content } from "../../../content/index.ts";
import type { Inscription, Rune, RuneId } from "../content-schema.ts";
import { lessonInscription, missingRunes } from "./readable.ts";
import { recallQuestions } from "./recall.ts";

function rune(id: RuneId): Rune {
  const found = content.runes.find((entry) => entry.id === id);
  if (found === undefined) throw new Error(`${id} isn't written`);
  return found;
}

const elgesem = content.inscriptions[0] as Inscription;

describe("recall", () => {
  test("the first rune gets two questions, each with three choices in row order", () => {
    const questions = recallQuestions(rune("uruz"), content.runes, []);

    expect(questions.map(({ ask, runeId }) => [ask, runeId])).toEqual([["sound", "uruz"], ["shape", "uruz"]]);
    for (const { options } of questions) {
      expect(options).toContain("uruz");
      expect(new Set(options).size).toBe(3);
      expect(options).toEqual(content.runes.map(({ id }) => id).filter((id) => options.includes(id)));
    }
  });

  test("the wrong answers differ from rune to rune", () => {
    const sets = content.runes.map((entry) => recallQuestions(entry, content.runes, [])[0]?.options.join());

    expect(new Set(sets).size).toBeGreaterThan(content.runes.length / 2);
  });

  test("an earlier rune is mixed in once one is carved", () => {
    const questions = recallQuestions(rune("laguz"), content.runes, ["uruz", "laguz"]);

    expect(questions.map(({ runeId }) => runeId)).toEqual(["laguz", "uruz", "laguz"]);
  });
});

describe("reading", () => {
  test("lists what's still to carve", () => {
    expect(missingRunes(elgesem, ["laguz"])).toEqual(["ansuz", "uruz"]);
    expect(missingRunes(elgesem, ["ansuz", "laguz", "uruz"])).toEqual([]);
  });

  test("only a lesson inscription appears in a scene", () => {
    expect(lessonInscription([elgesem], "uruz")).toBe(elgesem);
    expect(lessonInscription([{ ...elgesem, use: "test" }], "uruz")).toBeUndefined();
  });
});
