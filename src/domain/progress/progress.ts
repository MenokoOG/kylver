import { z } from "zod";

import "../zod-setup.ts";

import { runeIdSchema, type RuneId } from "../content-schema.ts";
import { scoreReading, type ReadingAnswer } from "../reading/score.ts";
import { afterAnswer, firstReview, HIGHEST_STEP } from "../review/schedule.ts";

export const PROGRESS_VERSION = 1;
/** Far above any real file. It stops a wrong or hostile import before it's parsed. */
export const MAX_PROGRESS_LENGTH = 100_000;

const count = z.int().min(0);

/** Rune ids that have changed. Progress saved under the old id moves to the new one. */
const RENAMED: Record<string, RuneId> = { kaunan: "kenaz", raido: "raidho", berkanan: "berkano", othalan: "othala" };
const currentId = (id: unknown) => (typeof id === "string" && Object.hasOwn(RENAMED, id) ? RENAMED[id] : id);
const renameCarved = (ids: unknown) => (Array.isArray(ids) ? ids.map(currentId) : ids);
const renameReviews = (reviews: unknown) =>
  typeof reviews === "object" && reviews !== null && !Array.isArray(reviews)
    ? Object.fromEntries(Object.entries(reviews).map(([id, review]) => [currentId(id), review]))
    : reviews;

const progressSchema = z.strictObject({
  version: z.literal(PROGRESS_VERSION),
  carved: z.preprocess(
    renameCarved,
    z.array(runeIdSchema).refine((ids) => new Set(ids).size === ids.length, "has a rune twice"),
  ),
  reviews: z.preprocess(
    renameReviews,
    z.partialRecord(runeIdSchema, z.strictObject({ step: count.max(HIGHEST_STEP), dueAt: count })),
  ),
  readingTests: z.array(
    z
      .strictObject({ takenAt: count, correct: count, total: count, passed: z.boolean() })
      .refine(({ correct, total }) => correct <= total, "has more correct than total"),
  ),
});

export type Progress = z.infer<typeof progressSchema>;

export type ProgressProblem = "too-large" | "not-json" | "newer-version" | "wrong-shape";
export type ParsedProgress = { ok: true; progress: Progress } | { ok: false; problem: ProgressProblem };

export function emptyProgress(): Progress {
  return { version: PROGRESS_VERSION, carved: [], reviews: {}, readingTests: [] };
}

/** Reads saved or imported progress. Both come from outside the app, so neither is trusted. */
export function parseProgress(text: string): ParsedProgress {
  if (text.length > MAX_PROGRESS_LENGTH) return { ok: false, problem: "too-large" };
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, problem: "not-json" };
  }
  const versioned = z.object({ version: z.int() }).safeParse(raw);
  if (versioned.success && versioned.data.version > PROGRESS_VERSION) return { ok: false, problem: "newer-version" };
  const parsed = progressSchema.safeParse(raw);
  return parsed.success ? { ok: true, progress: parsed.data } : { ok: false, problem: "wrong-shape" };
}

export function serializeProgress(progress: Progress): string {
  return JSON.stringify(progress);
}

/** Marks a rune as carved and puts it in review. Carving it again keeps its review state. */
export function recordCarved(progress: Progress, runeId: RuneId, now: number): Progress {
  if (progress.carved.includes(runeId)) return progress;
  return {
    ...progress,
    carved: [...progress.carved, runeId],
    reviews: { ...progress.reviews, [runeId]: progress.reviews[runeId] ?? firstReview(now) },
  };
}

export function recordAnswer(progress: Progress, runeId: RuneId, correct: boolean, now: number): Progress {
  const review = afterAnswer(progress.reviews[runeId] ?? firstReview(now), correct, now);
  return { ...progress, reviews: { ...progress.reviews, [runeId]: review } };
}

export function recordReadingTest(progress: Progress, answers: readonly ReadingAnswer[], now: number): Progress {
  return { ...progress, readingTests: [...progress.readingTests, { takenAt: now, ...scoreReading(answers) }] };
}
