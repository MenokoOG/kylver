/** Days until the next review after each correct answer in a row. */
const INTERVALS_IN_DAYS = [1, 3, 7, 16, 35] as const;
const DAY = 24 * 60 * 60 * 1000;

export const HIGHEST_STEP = INTERVALS_IN_DAYS.length;

export interface Review {
  /** Correct answers in a row, up to HIGHEST_STEP. */
  step: number;
  /** Milliseconds since 1970. */
  dueAt: number;
}

export function firstReview(now: number): Review {
  return { step: 0, dueAt: now };
}

/**
 * A miss sends the rune back to the start and makes it due at once. A correct answer before the due
 * date changes nothing, so cramming doesn't push a rune weeks away.
 */
export function afterAnswer(review: Review, correct: boolean, now: number): Review {
  if (!correct) return firstReview(now);
  if (now < review.dueAt) return review;
  const step = Math.min(review.step + 1, HIGHEST_STEP);
  return { step, dueAt: now + (INTERVALS_IN_DAYS[step - 1] ?? 1) * DAY };
}

/** Ids that are due, longest overdue first. */
export function dueNow<Id extends string>(reviews: Partial<Record<Id, Review>>, now: number): Id[] {
  return (Object.entries(reviews) as [Id, Review][])
    .filter(([, { dueAt }]) => dueAt <= now)
    .toSorted(([, a], [, b]) => a.dueAt - b.dueAt)
    .map(([id]) => id);
}
