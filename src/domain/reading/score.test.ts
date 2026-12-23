import { expect, test } from "vitest";

import type { RuneId } from "../content-schema.ts";
import { scoreReading } from "./score.ts";

/** One long inscription of `total` runes with `correct` right answers. */
function answered(correct: number, total: number) {
  const runeIds = Array.from({ length: total }, (): RuneId => "uruz");
  return { runeIds, answers: runeIds.map((id, index): RuneId => (index < correct ? id : "laguz")) };
}

test("79% fails and 80% passes", () => {
  expect(scoreReading([answered(79, 100)])).toEqual({ correct: 79, total: 100, passed: false });
  expect(scoreReading([answered(80, 100)])).toEqual({ correct: 80, total: 100, passed: true });
});

test("the smallest test passes at 16 of 20 and fails at 15", () => {
  expect(scoreReading([answered(16, 20)]).passed).toBe(true);
  expect(scoreReading([answered(15, 20)]).passed).toBe(false);
});

test("runes are counted across inscriptions, so a long one weighs more", () => {
  expect(scoreReading([answered(3, 3), answered(5, 7)])).toEqual({ correct: 8, total: 10, passed: true });
});

test("blanks, short answers and the wrong position count as wrong", () => {
  const alu: RuneId[] = ["ansuz", "laguz", "uruz"];
  expect(scoreReading([{ runeIds: alu, answers: ["ansuz", null] }]).correct).toBe(1);
  expect(scoreReading([{ runeIds: alu, answers: alu.toReversed() }]).correct).toBe(1);
});

test("an empty test can't be passed", () => {
  expect(scoreReading([]).passed).toBe(false);
});
