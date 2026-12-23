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
  test("the first rune gets two questions, each with choices in row order", () => {
    expect(recallQuestions(rune("uruz"), content.runes, [])).toEqual([
      { ask: "sound", runeId: "uruz", options: ["uruz", "ansuz", "laguz"] },
      { ask: "shape", runeId: "uruz", options: ["uruz", "ansuz", "laguz"] },
    ]);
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
