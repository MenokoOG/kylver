import type { Rune } from "../content-schema.ts";
import { boxOf, segmentsOf, type Point, type Stroke } from "../strokes/geometry.ts";

export type BindMode = "ligature" | "stacked";
export const MIN_BIND_RUNES = 2;
export const MAX_BIND_RUNES = 4;

/** How far down each repeat of a rune sits in stacked mode, so its branches stay visible. */
const REPEAT_DROP = 18;
const MARGIN = 10;
/** A vertical line at least this long counts as a stave. */
const STAVE_LENGTH = 50;

export interface Composed {
  strokes: Point[][];
  width: number;
  height: number;
}

/** The x of each stave in a rune, left to right. Empty for runes like gebo that have none. */
export function stavesOf(strokes: readonly Stroke[]): number[] {
  const xs = strokes
    .flatMap(segmentsOf)
    .filter(([[ax, ay], [bx, by]]) => ax === bx && Math.abs(by - ay) >= STAVE_LENGTH)
    .map(([[x]]) => x);
  return [...new Set(xs)].toSorted((a, b) => a - b);
}

const shift = (strokes: readonly Stroke[], dx: number, dy: number): Point[][] =>
  strokes.map((stroke) => stroke.map(([x, y]): Point => [x + dx, y + dy]));

const centerOf = (strokes: readonly Stroke[]): number => {
  const { left, width } = boxOf(strokes);
  return Math.round(left + width / 2);
};

/** Every rune on one stave. A repeated rune moves down the stave, so each copy can be counted. */
function stack(runes: readonly Rune[]): Point[][] {
  const seen = new Map<string, number>();
  return runes.flatMap((rune) => {
    const repeat = seen.get(rune.id) ?? 0;
    seen.set(rune.id, repeat + 1);
    const anchor = stavesOf(rune.strokes)[0] ?? centerOf(rune.strokes);
    return shift(rune.strokes, 50 - anchor, repeat * REPEAT_DROP);
  });
}

/** Left to right. Neighbors share a stave when both have one, and touch when either doesn't. */
function ligate(runes: readonly Rune[]): Point[][] {
  const placed: Point[][] = [];
  let previous: Point[][] | undefined;
  for (const rune of runes) {
    let dx = 0;
    if (previous !== undefined) {
      const shared = stavesOf(previous).at(-1);
      const own = stavesOf(rune.strokes)[0];
      const before = boxOf(previous);
      dx = shared !== undefined && own !== undefined ? shared - own : before.left + before.width - boxOf(rune.strokes).left;
    }
    previous = shift(rune.strokes, dx, 0);
    placed.push(...previous);
  }
  return placed;
}

/**
 * Joins runes into one shape. The same runes, order and mode always give the same result, with the
 * shape moved to sit inside an even margin and doubled lines drawn once.
 */
export function compose(runes: readonly Rune[], mode: BindMode): Composed {
  const used = runes.slice(0, MAX_BIND_RUNES);
  if (used.length === 0) return { strokes: [], width: 2 * MARGIN, height: 2 * MARGIN };
  const joined = mode === "stacked" ? stack(used) : ligate(used);
  const box = boxOf(joined);
  const moved = shift(joined, MARGIN - box.left, MARGIN - box.top);
  const once = new Map(moved.map((stroke) => [strokeKey(stroke), stroke]));
  return { strokes: [...once.values()], width: box.width + 2 * MARGIN, height: box.height + 2 * MARGIN };
}

/** A line drawn in either direction is the same line. */
function strokeKey(stroke: Stroke): string {
  const forward = stroke.map((point) => point.join(",")).join(" ");
  const backward = stroke.toReversed().map((point) => point.join(",")).join(" ");
  return forward < backward ? forward : backward;
}

/** A complete SVG file. `title` is plain text and is escaped here. */
export function toSvg({ strokes, width, height }: Composed, title: string): string {
  const safe = title.replace(/[&<>]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[character] ?? "");
  const lines = strokes.map((stroke) => `<polyline points="${stroke.map((point) => point.join(",")).join(" ")}"/>`).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width * 4}" height="${height * 4}" ` +
    `fill="none" stroke="#141419" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">` +
    `<title>${safe}</title>${lines}</svg>`
  );
}
