import { describe, expect, test } from "vitest";

import { content } from "../../../content/index.ts";
import type { Rune, RuneId } from "../content-schema.ts";
import { compose, MAX_BIND_RUNES, stavesOf, toSvg } from "./compose.ts";
import { CHALLENGES, namedEveryRune } from "./quiz.ts";

const runes = (...ids: RuneId[]): Rune[] =>
  ids.map((id) => {
    const found = content.runes.find((rune) => rune.id === id);
    if (!found) throw new Error(`${id} isn't written`);
    return found;
  });
const staves = (id: RuneId) => stavesOf(runes(id)[0]?.strokes ?? []);

describe("staves", () => {
  test("a rune reports its staves from left to right, or none", () => {
    expect(staves("tiwaz")).toEqual([50]);
    expect(staves("hagalaz")).toHaveLength(2);
    expect(staves("gebo")).toEqual([]);
  });
});

describe("compose", () => {
  test("the same runes, order and mode always give the same SVG", () => {
    const once = toSvg(compose(runes("gebo", "ansuz"), "stacked"), "gebo ansuz");
    expect(toSvg(compose(runes("gebo", "ansuz"), "stacked"), "gebo ansuz")).toBe(once);
    expect(toSvg(compose(runes("gebo", "ansuz"), "ligature"), "gebo ansuz")).not.toBe(once);
    expect(toSvg(compose(runes("ansuz", "laguz"), "ligature"), "x")).not.toBe(toSvg(compose(runes("laguz", "ansuz"), "ligature"), "x"));
  });

  test("stacked runes share one stave, and a rune with no stave is centered on it", () => {
    const { strokes } = compose(runes("tiwaz", "gebo"), "stacked");
    const [stave] = stavesOf(strokes);
    expect(stavesOf(strokes)).toHaveLength(1);
    const cross = strokes.slice(2).flat();
    const xs = cross.map(([x]) => x);
    expect((Math.min(...xs) + Math.max(...xs)) / 2).toBe(stave);
  });

  test("a repeated rune moves down the stave, so three tiwaz show three arrows", () => {
    const one = compose(runes("tiwaz"), "stacked");
    const three = compose(runes("tiwaz", "tiwaz", "tiwaz"), "stacked");
    expect(three.height).toBe(one.height + 36);
    expect(three.strokes).toHaveLength(6);
  });

  test("ligature neighbors share a stave, and the doubled line is drawn once", () => {
    const [hagalaz, raidho] = runes("hagalaz", "raidho");
    if (!hagalaz || !raidho) throw new Error("missing");
    const joined = compose([hagalaz, raidho], "ligature");
    expect(stavesOf(joined.strokes)).toHaveLength(2);
    expect(joined.strokes).toHaveLength(hagalaz.strokes.length + raidho.strokes.length - 1);
  });

  test("ligature runes with no stave to share sit side by side", () => {
    const one = compose(runes("gebo"), "ligature");
    const two = compose(runes("gebo", "gebo"), "ligature");
    expect(two.width).toBe(2 * one.width - 20);
    expect(two.height).toBe(one.height);
  });

  test("the shape sits inside an even margin, and extra runes are ignored", () => {
    for (const mode of ["stacked", "ligature"] as const) {
      const { strokes, width, height } = compose(content.runes, mode);
      const points = strokes.flat();
      expect(Math.min(...points.map(([x]) => x))).toBe(10);
      expect(Math.min(...points.map(([, y]) => y))).toBe(10);
      expect(Math.max(...points.map(([x]) => x))).toBe(width - 10);
      expect(Math.max(...points.map(([, y]) => y))).toBe(height - 10);
      expect(compose(content.runes.slice(0, MAX_BIND_RUNES), mode)).toEqual({ strokes, width, height });
    }
    expect(compose([], "stacked")).toEqual({ strokes: [], width: 20, height: 20 });
  });

  test("the SVG is a whole file and its title can't break out of it", () => {
    const svg = toSvg(compose(runes("fehu", "othala"), "stacked"), "a <b> & c");
    expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ')).toBe(true);
    expect(svg).toContain("<title>a &lt;b&gt; &amp; c</title>");
    expect(svg.endsWith("</svg>")).toBe(true);
  });
});

describe("reading a bindrune", () => {
  test("every rune must be named and nothing else; order and repeats don't matter", () => {
    expect(namedEveryRune(["ansuz", "gebo"], ["gebo", "ansuz"])).toBe(true);
    expect(namedEveryRune(["tiwaz"], ["tiwaz", "tiwaz", "tiwaz"])).toBe(true);
    expect(namedEveryRune(["gebo"], ["gebo", "ansuz"])).toBe(false);
    expect(namedEveryRune(["gebo", "ansuz", "uruz"], ["gebo", "ansuz"])).toBe(false);
    expect(namedEveryRune(["gebo", "uruz"], ["gebo", "ansuz"])).toBe(false);
  });

  test("each challenge offers its answers among the choices, in row order, and no isa", () => {
    const row = content.runes.map(({ id }) => id);
    for (const { runeIds, options } of CHALLENGES) {
      for (const id of runeIds) expect(options).toContain(id);
      expect(options).toEqual(row.filter((id) => options.includes(id)));
      // isa is a bare stave, so it can't be seen inside a bindrune.
      expect(options).not.toContain("isa");
    }
  });
});
