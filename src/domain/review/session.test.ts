import { expect, test } from "vitest";

import { content } from "../../../content/index.ts";
import { RUNE_IDS } from "../content-schema.ts";
import { emptyProgress, recordAnswer, recordCarved } from "../progress/progress.ts";
import { daysUntilNextReview, dueRunes, freePractice, SESSION_LENGTH, sessionQuestions } from "./session.ts";

const DAY = 24 * 60 * 60 * 1000;
const carved = (now: number) => recordCarved(recordCarved(emptyProgress(), "fehu", now), "uruz", now + 1);

test("a carved rune is due at once, longest overdue first", () => {
  expect(dueRunes(carved(1000), 2000)).toEqual(["fehu", "uruz"]);
});

test("a right answer moves a rune a day out, and a review with no carved rune is ignored", () => {
  const answered = recordAnswer(carved(1000), "fehu", true, 2000);
  expect(dueRunes(answered, 3000)).toEqual(["uruz"]);
  expect(daysUntilNextReview(answered, 3000)).toBe(1);
  expect(dueRunes(answered, 2000 + DAY)).toEqual(["uruz", "fehu"]);
  expect(dueRunes({ ...answered, carved: ["fehu"] }, 3000)).toEqual([]);
});

test("there is no next review when nothing is carved or everything is due", () => {
  expect(daysUntilNextReview(emptyProgress(), 5)).toBeUndefined();
  expect(daysUntilNextReview(carved(1000), 5000)).toBeUndefined();
});

test("a session asks each rune once, switches the kind of question, and stops at the limit", () => {
  const questions = sessionQuestions(RUNE_IDS, content.runes);
  expect(questions).toHaveLength(SESSION_LENGTH);
  expect(questions.map(({ runeId }) => runeId)).toEqual(RUNE_IDS.slice(0, SESSION_LENGTH));
  expect(questions.slice(0, 2).map(({ ask }) => ask)).toEqual(["sound", "shape"]);
  expect(sessionQuestions(RUNE_IDS, content.runes, 1)[0]?.ask).toBe("shape");
  for (const { runeId, options } of questions) expect(options).toContain(runeId);
});

test("a rune that isn't written is left out of a session", () => {
  expect(sessionQuestions(["fehu", "uruz"], content.runes.filter(({ id }) => id !== "fehu"))).toHaveLength(1);
});

test("free practice walks through the carved runes round by round", () => {
  expect(freePractice([], 0)).toEqual([]);
  expect(freePractice(["fehu", "uruz", "ansuz"], 0)).toEqual(["fehu", "uruz", "ansuz"]);
  expect(freePractice(["fehu", "uruz", "ansuz"], 1)).toEqual(["uruz", "ansuz", "fehu"]);
  expect(freePractice(RUNE_IDS, 1)).toEqual(RUNE_IDS.slice(10, 20));
});
