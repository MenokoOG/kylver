import { expect, test } from "vitest";

import { content } from "../../../content/index.ts";
import { assembles, describeShape, nameOfSegment, pieceChoices, piecesOf } from "./pieces.ts";

const shapes = content.runes.map(({ strokes }) => strokes);
const names = content.runes.map(({ strokes }) => piecesOf(strokes).map(({ name }) => name));

test("a piece is named the same whichever end it starts from", () => {
  expect(nameOfSegment([[35, 95], [35, 5]])).toBe("Upright on the left, top to bottom");
  expect(nameOfSegment([[75, 30], [35, 5]])).toBe("Slant from top left to upper right");
});

test("no rune has two pieces with one name, and no two runes share a name set", () => {
  for (const rune of names) expect(new Set(rune).size).toBe(rune.length);
  expect(new Set(names.map((rune) => rune.toSorted().join("|"))).size).toBe(names.length);
});

test("a variant shape has no two pieces with one name, and no rune's own pieces spell it", () => {
  const own = new Set(names.map((rune) => rune.toSorted().join("|")));
  for (const rune of content.runes) {
    const described = rune.variants.map((variant) => describeShape(variant));
    expect(new Set(described).size, `${rune.id} variants read out alike`).toBe(described.length);
    for (const variant of rune.variants) {
      const variantNames = piecesOf(variant).map(({ name }) => name);
      expect(new Set(variantNames).size, `${rune.id} variant`).toBe(variantNames.length);
      expect(own.has(variantNames.toSorted().join("|")), `${rune.id} variant`).toBe(false);
      const offered = pieceChoices([rune.strokes, ...rune.variants], shapes).map(({ name }) => name);
      expect(new Set(offered).size).toBe(offered.length);
      expect(offered).toEqual(expect.arrayContaining(variantNames));
      expect(assembles(variantNames, [rune.strokes, ...rune.variants])).toBe(true);
    }
  }
});

test("every written rune can be assembled from the choices, and only from its own pieces", () => {
  names.forEach((rune, index) => {
    const shape = shapes[index];
    if (shape === undefined) throw new Error("no shape");
    const offered = pieceChoices([shape], shapes).map(({ name }) => name);
    expect(new Set(offered).size).toBe(offered.length);
    expect(offered.length).toBeLessThanOrEqual(8);
    expect(offered).toEqual(expect.arrayContaining(rune));
    expect(offered.length).toBeGreaterThan(rune.length);
    expect(assembles(rune, [shape])).toBe(true);
    expect(assembles(rune.slice(1), [shape])).toBe(false);
    expect(assembles([...rune, "Upright on the right, top to bottom"], [shape])).toBe(false);
  });
});

test("a shape can be read out", () => {
  expect(describeShape([[[35, 95], [35, 5]]])).toBe("upright on the left, top to bottom");
});
