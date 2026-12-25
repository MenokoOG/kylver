import { describe, expect, test } from "vitest";

import { content } from "../../../content/index.ts";
import { resample, type Point, type Stroke } from "./geometry.ts";
import { scoreCarving } from "./score.ts";

const runes = content.runes.map((rune) => ({ id: rune.id, strokes: rune.strokes as Stroke[] }));
/** Every shape a carving is scored against: each rune's own, then its variants. */
const forms = content.runes.flatMap((rune) =>
  [rune.strokes, ...rune.variants].map((strokes, index) => ({
    id: rune.id,
    form: index === 0 ? rune.id : `${rune.id}, variant ${index}`,
    strokes: strokes as Stroke[],
  })),
);

function strokesOf(id: string): Stroke[] {
  const rune = runes.find((entry) => entry.id === id);
  if (rune === undefined) throw new Error(`${id} isn't written yet`);
  return rune.strokes;
}

function move(strokes: readonly Stroke[], change: (point: Point) => Point): Stroke[] {
  return strokes.map((stroke) => stroke.map(change));
}

/** A hand-drawn version: dense points with a repeatable wobble. */
function handDrawn(strokes: readonly Stroke[], wobble: number): Stroke[] {
  let step = 0;
  return strokes.map((stroke) =>
    resample(stroke, 2).map(([x, y]): Point => {
      step += 1;
      return [x + Math.sin(step * 0.9) * wobble, y + Math.cos(step * 0.7) * wobble];
    }),
  );
}

describe.each(runes)("carving $id", ({ id, strokes }) => {
  test("an exact copy is accepted", () => {
    expect(scoreCarving(strokes, [strokes])).toEqual({ accepted: true, closeness: 1, missing: [], hasExtra: false });
  });

  test("a wobbly copy is accepted", () => {
    expect(scoreCarving(handDrawn(strokes, 4), [strokes]).accepted).toBe(true);
  });

  test("size and position don't matter", () => {
    const moved = move(handDrawn(strokes, 3), ([x, y]) => [x * 3.4 + 210, y * 3.4 - 90]);
    expect(scoreCarving(moved, [strokes]).accepted).toBe(true);
  });

  test("a somewhat narrow or wide copy is accepted", () => {
    expect(scoreCarving(move(strokes, ([x, y]) => [x * 0.7, y]), [strokes]).accepted).toBe(true);
    expect(scoreCarving(move(strokes, ([x, y]) => [x * 1.4, y]), [strokes]).accepted).toBe(true);
  });

  test("stroke order, direction and number don't matter", () => {
    const backwards = strokes.map((stroke) => stroke.toReversed()).toReversed();
    const pieces = strokes.flatMap((stroke) => stroke.slice(1).map((end, i) => [stroke[i] ?? end, end]));
    expect(scoreCarving(backwards, [strokes]).accepted).toBe(true);
    expect(scoreCarving(pieces, [strokes]).accepted).toBe(true);
  });

  test("the other runes are refused", () => {
    for (const other of runes.filter((rune) => rune.id !== id)) {
      expect(scoreCarving(other.strokes, [strokes]).accepted, `${other.id} drawn for ${id}`).toBe(false);
    }
  });
});

describe.each(forms.filter(({ id, form }) => form !== id))("carving $form", ({ id, strokes }) => {
  test("an exact, a wobbly and a moved copy are accepted", () => {
    expect(scoreCarving(strokes, [strokes]).accepted).toBe(true);
    expect(scoreCarving(handDrawn(strokes, 4), [strokes]).accepted).toBe(true);
    const moved = move(handDrawn(strokes, 3), ([x, y]) => [x * 3.4 + 210, y * 3.4 - 90]);
    expect(scoreCarving(moved, [strokes]).accepted).toBe(true);
  });

  test("every form of the other runes is refused, and it is refused for them", () => {
    for (const other of forms.filter((entry) => entry.id !== id)) {
      expect(scoreCarving(other.strokes, [strokes]).accepted, `${other.form} drawn for ${id}`).toBe(false);
      expect(scoreCarving(strokes, [other.strokes]).accepted, `${id} variant drawn for ${other.form}`).toBe(false);
    }
  });
});

describe("feedback", () => {
  test("a missing branch is named", () => {
    const [stave, upper] = strokesOf("ansuz");
    const result = scoreCarving([stave ?? [], upper ?? []], [strokesOf("ansuz")]);
    expect(result).toMatchObject({ accepted: false, hasExtra: false, missing: [[[35, 35], [75, 60]]] });
  });

  test("a bare stave still counts as the part they got right", () => {
    const [stave] = strokesOf("laguz");
    expect(scoreCarving([stave ?? []], [strokesOf("laguz")]).missing).toEqual([[[40, 5], [75, 30]]]);
  });

  test("an extra line is reported", () => {
    const result = scoreCarving(strokesOf("ansuz"), [strokesOf("laguz")]);
    expect(result).toMatchObject({ accepted: false, hasExtra: true, missing: [] });
  });

  test("a mirrored rune is refused", () => {
    const mirrored = move(strokesOf("laguz"), ([x, y]) => [100 - x, y]);
    expect(scoreCarving(mirrored, [strokesOf("laguz")]).accepted).toBe(false);
  });

  test.each([
    ["nothing", []],
    ["one empty stroke", [[]]],
    ["a tap", [[[50, 50]]]],
  ] satisfies [string, Stroke[]][])("%s is refused with every piece missing", (_, drawing) => {
    const result = scoreCarving(drawing, [strokesOf("uruz")]);
    expect(result).toMatchObject({ accepted: false, closeness: 0 });
    expect(result.missing).toHaveLength(3);
  });

  test("a known variant is accepted", () => {
    const mirrored = move(strokesOf("laguz"), ([x, y]) => [100 - x, y]);
    expect(scoreCarving(mirrored, [strokesOf("laguz"), mirrored]).accepted).toBe(true);
  });
});
