import type { RuneId } from "../content-schema.ts";

export const PASS_PERCENT = 80;

export interface ReadingAnswer {
  /** The runes on the object, in reading order. */
  runeIds: readonly RuneId[];
  /** What the learner read at each position. Null or absent means no answer. */
  answers: readonly (RuneId | null)[];
}

export interface ReadingScore {
  correct: number;
  total: number;
  passed: boolean;
}

/** Counts correct runes across every inscription. Blanks count as wrong. */
export function scoreReading(inscriptions: readonly ReadingAnswer[]): ReadingScore {
  const total = inscriptions.reduce((sum, { runeIds }) => sum + runeIds.length, 0);
  const correct = inscriptions.reduce(
    (sum, { runeIds, answers }) => sum + runeIds.filter((runeId, index) => answers[index] === runeId).length,
    0,
  );
  // Whole numbers, so 80% can't fail on a rounding error.
  return { correct, total, passed: total > 0 && correct * 100 >= total * PASS_PERCENT };
}
