import { boxOf, distance, resample, segmentsOf, type Point, type Segment, type Stroke } from "./geometry.ts";

/*
 * All lengths are in units of the 100 by 100 rune grid.
 * These numbers are starting points. Tune them against real fingers on real phones.
 */
const SPACING = 3;
/** How far from the target a mark can stray and still count. */
const TOLERANCE = 12;
/** How much of each straight piece has to be drawn. */
const PIECE_COVERAGE = 0.75;
/** How much stray line is forgiven. */
const MAX_EXTRA_LENGTH = 20;
/** How far a drawing can be widened or narrowed to fit the target. */
const MAX_STRETCH = 1.6;
/** Narrower than this, a drawing has no useful width to stretch. */
const MIN_WIDTH = 15;
/** Every rune is compared at this size, so a small one isn't forgiven more than a tall one. */
const COMPARE_SIZE = 90;
/** How far a line can lean from the piece it stands for, in radians (40 degrees). */
const MAX_LEAN = (40 * Math.PI) / 180;
/** The same, for deciding that a line belongs to the rune at all. */
const STRAY_LEAN = (58 * Math.PI) / 180;
/** Points to each side used to find which way a drawn line runs. It smooths out a shaky finger. */
const HEADING_SPAN = 3;

/** A point on a line, and the ways the line runs there. A corner has more than one. */
interface Mark {
  at: Point;
  headings: number[];
}

export interface CarvingScore {
  accepted: boolean;
  /** 0 to 1. How closely the drawing and the rune overlap. */
  closeness: number;
  /** Pieces of the rune the learner left out, on the rune's own grid. */
  missing: Segment[];
  /** True when the drawing has a line the rune doesn't. */
  hasExtra: boolean;
}

/**
 * Compares a drawing with a rune and its variants and returns the best match.
 * Size, position, stroke order, stroke direction and the number of strokes don't matter.
 */
export function scoreCarving(drawing: readonly Stroke[], shapes: readonly (readonly Stroke[])[]): CarvingScore {
  const scores = shapes.flatMap((shape) => {
    const box = boxOf(shape);
    const zoom = COMPARE_SIZE / Math.max(box.width, box.height);
    const enlarged = shape.map((stroke) => stroke.map(([x, y]): Point => [x * zoom, y * zoom]));
    return placements(drawing, enlarged).map((placed) => {
      const score = scorePlaced(placed, enlarged);
      // Missing pieces go back to the rune's own grid.
      const shrink = ([x, y]: Point): Point => [Math.round(x / zoom), Math.round(y / zoom)];
      return { ...score, missing: score.missing.map(([a, b]): Segment => [shrink(a), shrink(b)]) };
    });
  });
  return scores.reduce(better, nothingDrawn(shapes[0] ?? []));
}

function nothingDrawn(shape: readonly Stroke[]): CarvingScore {
  return { accepted: false, closeness: 0, missing: shape.flatMap(segmentsOf), hasExtra: false };
}

function better(a: CarvingScore, b: CarvingScore): CarvingScore {
  if (a.accepted !== b.accepted) return a.accepted ? a : b;
  return b.closeness > a.closeness ? b : a;
}

/**
 * The drawing, moved and resized onto the shape in each plausible way. One placement isn't enough:
 * centering a bare stave on a rune with a branch would misplace the part the learner got right.
 */
function placements(drawing: readonly Stroke[], shape: readonly Stroke[]): Stroke[][] {
  const from = boxOf(drawing);
  const to = boxOf(shape);
  const size = Math.max(from.width, from.height);
  if (!Number.isFinite(size) || size <= 0) return [];

  const scale = Math.max(to.width, to.height) / size;
  const scales: Point[] = [[scale, scale]];
  if (from.width * scale >= MIN_WIDTH && to.width >= MIN_WIDTH) {
    const stretch = to.width / (from.width * scale);
    scales.push([scale * Math.min(MAX_STRETCH, Math.max(1 / MAX_STRETCH, stretch)), scale]);
  }

  const alignments = [0, 0.5, 1];
  return scales.flatMap(([scaleX, scaleY]) =>
    alignments.flatMap((alignX) =>
      alignments.map((alignY) => {
        const left = to.left + (to.width - from.width * scaleX) * alignX;
        const top = to.top + (to.height - from.height * scaleY) * alignY;
        return drawing.map((stroke) =>
          stroke.map(([x, y]): Point => [left + (x - from.left) * scaleX, top + (y - from.top) * scaleY]),
        );
      }),
    ),
  );
}

function scorePlaced(drawing: readonly Stroke[], shape: readonly Stroke[]): CarvingScore {
  const drawn = drawing.flatMap(marksOf);
  const pieces = shape.flatMap(segmentsOf).map((segment) => ({ segment, marks: marksOf(segment) }));
  const wanted = pieces.flatMap(({ marks }) => marks);

  const missing = pieces
    .filter(({ marks }) => shareMatched(marks, drawn) < PIECE_COVERAGE)
    .map(({ segment }) => segment);
  const covered = shareMatched(wanted, drawn);
  const onTarget = shareMatched(drawn, wanted);
  // Stray line gets more leeway on direction, so a shaky finger on the right line doesn't count.
  const hasExtra = (1 - shareMatched(drawn, wanted, STRAY_LEAN)) * drawn.length * SPACING > MAX_EXTRA_LENGTH;

  return {
    accepted: missing.length === 0 && !hasExtra,
    closeness: covered + onTarget === 0 ? 0 : (2 * covered * onTarget) / (covered + onTarget),
    missing,
    hasExtra,
  };
}

function marksOf(stroke: Stroke): Mark[] {
  const points = resample(stroke, SPACING);
  return points.map((at, index) => {
    const back = points[Math.max(0, index - HEADING_SPAN)] ?? at;
    const ahead = points[Math.min(points.length - 1, index + HEADING_SPAN)] ?? at;
    const heading = ([ax, ay]: Point, [bx, by]: Point) => Math.atan2(by - ay, bx - ax);
    // Behind, ahead and across, so the point on a corner counts for both of its lines.
    const spans: [Point, Point][] = [[back, at], [at, ahead], [back, ahead]];
    return { at, headings: spans.filter(([a, b]) => distance(a, b) > 0).map(([a, b]) => heading(a, b)) };
  });
}

/** The angle between two lines, whichever end each was drawn from. */
function lean(a: number, b: number): number {
  const turn = Math.abs(a - b) % Math.PI;
  return Math.min(turn, Math.PI - turn);
}

/** The share of `marks` that have one of `others` close by and running the same way. */
function shareMatched(marks: readonly Mark[], others: readonly Mark[], maxLean = MAX_LEAN): number {
  const matched = marks.filter(({ at, headings }) =>
    others.some(
      (other) =>
        distance(at, other.at) <= TOLERANCE &&
        headings.some((mine) => other.headings.some((theirs) => lean(mine, theirs) <= maxLean)),
    ),
  );
  return matched.length / marks.length;
}
