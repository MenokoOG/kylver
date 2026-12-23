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
  const scores = shapes.flatMap((shape) =>
    placements(drawing, shape).map((placed) => scorePlaced(placed, shape)),
  );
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
  const drawn = drawing.flatMap((stroke) => resample(stroke, SPACING));
  const pieces = shape.flatMap(segmentsOf).map((segment) => ({ segment, points: resample(segment, SPACING) }));
  const wanted = pieces.flatMap(({ points }) => points);

  const missing = pieces
    .filter(({ points }) => shareNear(points, drawn) < PIECE_COVERAGE)
    .map(({ segment }) => segment);
  const covered = shareNear(wanted, drawn);
  const onTarget = shareNear(drawn, wanted);
  const hasExtra = (1 - onTarget) * drawn.length * SPACING > MAX_EXTRA_LENGTH;

  return {
    accepted: missing.length === 0 && !hasExtra,
    closeness: covered + onTarget === 0 ? 0 : (2 * covered * onTarget) / (covered + onTarget),
    missing,
    hasExtra,
  };
}

/** The share of `points` that lie within tolerance of any of `others`. */
function shareNear(points: readonly Point[], others: readonly Point[]): number {
  const near = points.filter((point) => others.some((other) => distance(point, other) <= TOLERANCE));
  return near.length / points.length;
}
