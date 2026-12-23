import type { Stroke } from "@/domain/strokes/geometry";

export const pointsOf = (stroke: Stroke): string => stroke.map((point) => point.join(",")).join(" ");

/** A rune drawn from its strokes, never from a font. Without a label it's decoration. */
export function Glyph({ strokes, label, className }: { strokes: readonly Stroke[]; label?: string; className?: string }) {
  const named = label === undefined ? { "aria-hidden": true } : { role: "img", "aria-label": label };
  return (
    <svg viewBox="0 0 100 100" className={className ?? "glyph"} {...named}>
      {strokes.map((stroke, index) => (
        <polyline key={index} points={pointsOf(stroke)} />
      ))}
    </svg>
  );
}
