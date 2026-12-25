import type { Rune, RuneId } from "../content-schema.ts";

export interface RecallQuestion {
  /** "sound": see the rune, pick its sound. "shape": see the sound, pick the rune. */
  ask: "sound" | "shape";
  runeId: RuneId;
  /** Includes the answer. In rune row order, so the answer's place gives nothing away. */
  options: RuneId[];
}

const OPTIONS = 3;

/** One question about `rune`. `row` is every written rune in row order and supplies the wrong answers. */
export function questionFor(ask: RecallQuestion["ask"], rune: Rune, row: readonly Rune[]): RecallQuestion {
  const rest = row.filter(({ id }) => id !== rune.id);
  // Start at a different place for each rune, so the wrong answers aren't always the first two.
  const others = [...rest, ...rest].slice(rune.order % rest.length).slice(0, Math.min(OPTIONS - 1, rest.length));
  const chosen = new Set([rune.id, ...others.map(({ id }) => id)]);
  return { ask, runeId: rune.id, options: row.filter(({ id }) => chosen.has(id)).map(({ id }) => id) };
}

/**
 * Three questions: the new rune both ways, with an earlier rune between them when there is one.
 * `written` supplies the wrong answers, so there are choices even for the first rune.
 */
export function recallQuestions(current: Rune, written: readonly Rune[], known: readonly RuneId[]): RecallQuestion[] {
  const row = written.toSorted((a, b) => a.order - b.order);
  const earlier = row.filter((rune) => rune.id !== current.id && known.includes(rune.id));
  const mixed = earlier.length > 0 ? earlier[current.order % earlier.length] : undefined;

  const question = (ask: RecallQuestion["ask"], rune: Rune) => questionFor(ask, rune, row);

  return [
    question("sound", current),
    ...(mixed === undefined ? [] : [question("shape", mixed)]),
    question("shape", current),
  ];
}
