export type Point = readonly [number, number];
export type Stroke = readonly Point[];
export type Segment = readonly [Point, Point];

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function distance([ax, ay]: Point, [bx, by]: Point): number {
  return Math.hypot(bx - ax, by - ay);
}

/** The straight pieces a stroke is made of. */
export function segmentsOf(stroke: Stroke): Segment[] {
  return stroke.slice(1).flatMap((end, index) => {
    const start = stroke[index];
    return start === undefined ? [] : [[start, end] as const];
  });
}

export function boxOf(strokes: readonly Stroke[]): Box {
  const points = strokes.flat();
  const left = Math.min(...points.map(([x]) => x));
  const top = Math.min(...points.map(([, y]) => y));
  return {
    left,
    top,
    width: Math.max(...points.map(([x]) => x)) - left,
    height: Math.max(...points.map(([, y]) => y)) - top,
  };
}

/** Evenly spaced points along a stroke, so drawing speed doesn't change the result. */
export function resample(stroke: Stroke, spacing: number): Point[] {
  const [first] = stroke;
  if (first === undefined) return [];
  const points: Point[] = [first];
  let sinceLast = 0;
  for (const [start, end] of segmentsOf(stroke)) {
    const length = distance(start, end);
    let along = spacing - sinceLast;
    while (along <= length) {
      const t = along / length;
      points.push([start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t]);
      along += spacing;
    }
    sinceLast = length - (along - spacing);
  }
  return points;
}
