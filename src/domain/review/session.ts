import type { Rune, RuneId } from "../content-schema.ts";
import type { Progress } from "../progress/progress.ts";
import { questionFor, type RecallQuestion } from "../scene/recall.ts";
import { dueNow } from "./schedule.ts";

export const SESSION_LENGTH = 10;
const DAY = 24 * 60 * 60 * 1000;

/** Carved runes that are due, longest overdue first. A review left behind by a removed rune is ignored. */
export function dueRunes(progress: Progress, now: number): RuneId[] {
  return dueNow(progress.reviews, now).filter((id) => progress.carved.includes(id));
}

/** Whole days until the next carved rune comes due, at least 1. Undefined when nothing is waiting. */
export function daysUntilNextReview(progress: Progress, now: number): number | undefined {
  const waiting = progress.carved.flatMap((id) => {
    const dueAt = progress.reviews[id]?.dueAt;
    return dueAt !== undefined && dueAt > now ? [dueAt] : [];
  });
  return waiting.length === 0 ? undefined : Math.max(1, Math.ceil((Math.min(...waiting) - now) / DAY));
}

/**
 * One question per rune, in the order given, switching between sound and shape. `round` flips which
 * comes first, so the same rune isn't always asked the same way.
 */
export function sessionQuestions(runeIds: readonly RuneId[], written: readonly Rune[], round = 0): RecallQuestion[] {
  const row = written.toSorted((a, b) => a.order - b.order);
  return runeIds.slice(0, SESSION_LENGTH).flatMap((id, index) => {
    const rune = row.find((entry) => entry.id === id);
    return rune === undefined ? [] : [questionFor((index + round) % 2 === 0 ? "sound" : "shape", rune, row)];
  });
}

/** What to ask when nothing is due: the carved runes, starting at a different one each round. */
export function freePractice(carved: readonly RuneId[], round: number): RuneId[] {
  if (carved.length === 0) return [];
  const start = (round * SESSION_LENGTH) % carved.length;
  return [...carved.slice(start), ...carved.slice(0, start)].slice(0, SESSION_LENGTH);
}
