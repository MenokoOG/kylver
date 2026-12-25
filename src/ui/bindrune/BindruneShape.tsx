import type { Composed } from "@/domain/bindrune/compose";

import { pointsOf } from "../Glyph";
import styles from "./Bindrune.module.css";

export function BindruneShape({ shape, label }: { shape: Composed; label: string }) {
  return (
    <svg viewBox={`0 0 ${shape.width} ${shape.height}`} className={`glyph ${styles.shape}`} role="img" aria-label={label}>
      {shape.strokes.map((stroke, index) => (
        <polyline key={index} points={pointsOf(stroke)} />
      ))}
    </svg>
  );
}
