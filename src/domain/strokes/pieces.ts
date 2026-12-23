import { segmentsOf, type Point, type Segment, type Stroke } from "./geometry.ts";

/*
 * The other way to carve: pick the straight pieces of a rune from named buttons. It needs no drawing,
 * so it works by keyboard and screen reader, and it counts the same.
 */

export interface Piece {
  /** Unique among pieces, and the only thing compared. */
  name: string;
  segment: Segment;
}

function height(y: number): string {
  if (y < 20) return "top";
  if (y < 45) return "upper";
  if (y < 55) return "middle";
  return y < 80 ? "lower" : "bottom";
}

function side(x: number): string {
  if (x < 45) return "left";
  return x < 55 ? "center" : "right";
}

/** Names a straight piece by where it starts and ends, reading from left to right and top to bottom. */
export function nameOfSegment([a, b]: Segment): string {
  const [from, to]: [Point, Point] = a[0] < b[0] || (a[0] === b[0] && a[1] <= b[1]) ? [a, b] : [b, a];
  if (from[0] === to[0]) return `Upright on the ${side(from[0])}, ${height(from[1])} to ${height(to[1])}`;
  return `Slant from ${height(from[1])} ${side(from[0])} to ${height(to[1])} ${side(to[0])}`;
}

export function piecesOf(strokes: readonly Stroke[]): Piece[] {
  return strokes.flatMap(segmentsOf).map((segment) => ({ name: nameOfSegment(segment), segment }));
}

/** A rune's shape in words, for people who can't see the drawing. */
export function describeShape(strokes: readonly Stroke[]): string {
  return piecesOf(strokes)
    .map(({ name }) => name.toLowerCase())
    .join("; ");
}

const mirrored = (stroke: Stroke): Stroke => stroke.map(([x, y]): Point => [100 - x, y]);

/** How many buttons a learner picks from, unless the rune itself needs more. */
const CHOICES = 8;

/**
 * The rune's own pieces, plus wrong answers from other runes and mirror images, sorted by name. The
 * number stays small however many runes are written, and the same rune always gets the same set.
 */
export function pieceChoices(shapes: readonly (readonly Stroke[])[], runes: readonly (readonly Stroke[])[]): Piece[] {
  const own = shapes.flatMap(piecesOf);
  const all = runes.flatMap((strokes) => [...piecesOf(strokes), ...piecesOf(strokes.map(mirrored))]);
  // Reversed first, so a real piece wins over a mirrored one with the same name.
  const byName = new Map([...all, ...own].toReversed().map((piece) => [piece.name, piece]));
  const wanted = new Set(own.map(({ name }) => name));
  const wrong = [...byName.values()].filter(({ name }) => !wanted.has(name)).toSorted((a, b) => a.name.localeCompare(b.name));
  const count = Math.min(wrong.length, Math.max(CHOICES - wanted.size, 3));
  // Spread across the list, so the wrong answers aren't all uprights or all slants.
  const picked = Array.from({ length: count }, (_, index) => wrong[Math.floor((index * wrong.length) / count)]);
  const real = [...byName.values()].filter(({ name }) => wanted.has(name));
  return [...real, ...picked.filter((piece) => piece !== undefined)].toSorted((a, b) => a.name.localeCompare(b.name));
}

/** True when the picked names are exactly the pieces of one of the shapes. */
export function assembles(picked: readonly string[], shapes: readonly (readonly Stroke[])[]): boolean {
  return shapes.some((shape) => {
    const wanted = new Set(piecesOf(shape).map(({ name }) => name));
    return wanted.size === picked.length && picked.every((name) => wanted.has(name));
  });
}
