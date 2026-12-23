import { expect, test } from "vitest";

import { afterAnswer, dueNow, firstReview, HIGHEST_STEP } from "./schedule.ts";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 23);

test("a new rune is due right away", () => {
  expect(dueNow({ uruz: firstReview(NOW) }, NOW)).toEqual(["uruz"]);
});

test("each correct answer on time waits longer, then levels off", () => {
  let review = firstReview(NOW);
  const waits: number[] = [];
  for (let answer = 0; answer < 7; answer += 1) {
    const now = review.dueAt;
    review = afterAnswer(review, true, now);
    waits.push((review.dueAt - now) / DAY);
  }
  expect(waits).toEqual([1, 3, 7, 16, 35, 35, 35]);
  expect(review.step).toBe(HIGHEST_STEP);
});

test("a miss goes back to the start and is due at once", () => {
  const review = afterAnswer({ step: 4, dueAt: NOW + 5 * DAY }, false, NOW);
  expect(review).toEqual({ step: 0, dueAt: NOW });
});

test("a correct answer before the due date changes nothing", () => {
  const review = { step: 2, dueAt: NOW + 1 };
  expect(afterAnswer(review, true, NOW)).toBe(review);
});

test("due runes come back longest overdue first, and later ones wait", () => {
  const reviews = {
    ansuz: { step: 1, dueAt: NOW - DAY },
    laguz: { step: 1, dueAt: NOW + 1 },
    uruz: { step: 3, dueAt: NOW - 2 * DAY },
  };
  expect(dueNow(reviews, NOW)).toEqual(["uruz", "ansuz"]);
});
