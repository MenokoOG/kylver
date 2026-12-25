import type { Rune } from "@/domain/content-schema";

import { pointsOf } from "../Glyph";
import styles from "./FloatingRunes.module.css";

/** Where one rune drifts. Worked out from its place in the row, so the server and the browser agree. */
export function driftOf(index: number, count: number): { left: number; size: number; seconds: number; delay: number } {
  // 7 and 5 share no factor with 24, so neighbours in the row land far apart on screen and in time.
  const slot = (index * 7) % count;
  return {
    left: Math.round(((slot + 0.5) / count) * 100),
    size: 2.25 + ((index * 5) % 4) * 0.75,
    seconds: 26 + ((index * 5) % 9) * 3,
    delay: -((index * 11) % 40),
  };
}

/**
 * All the runes, rising slowly behind the landing page. Decoration only: hidden from screen
 * readers, never in the way of a click, and still for anyone who asks for less motion.
 */
export function FloatingRunes({ runes }: { runes: readonly Rune[] }) {
  return (
    <div className={styles.field} aria-hidden="true" data-floating-runes>
      {runes.map((rune, index) => {
        const { left, size, seconds, delay } = driftOf(index, runes.length);
        return (
          <svg
            key={rune.id}
            viewBox="-10 -10 120 120"
            className={styles.rune}
            style={{ left: `${left}%`, width: `${size}rem`, animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
          >
            {rune.strokes.map((stroke, at) => (
              <polyline key={at} points={pointsOf(stroke)} />
            ))}
          </svg>
        );
      })}
    </div>
  );
}
