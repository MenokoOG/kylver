import type { Rune } from "@/domain/content-schema";
import { spell } from "@/domain/writing/spell";

import { pointsOf } from "../Glyph";
import styles from "./Site.module.css";

const STEP = 100;
const TOP = 10;
const FLOOR = 118;

/** The app's name in its own runes, standing on a mirror. Drawn from the same strokes as every lesson. */
export function RuneHero({ runes }: { runes: readonly Rune[] }) {
  const letters = (spell("kylver").words[0] ?? []).flatMap((id) => runes.find((rune) => rune.id === id) ?? []);
  const width = letters.length * STEP + 40;
  const row = letters.map((rune, at) => (
    <g key={at} transform={`translate(${20 + at * STEP} ${TOP})`}>
      {rune.strokes.map((stroke, index) => (
        <polyline key={index} points={pointsOf(stroke)} />
      ))}
    </g>
  ));
  return (
    <svg viewBox={`0 0 ${width} 215`} className={styles.hero} role="img" aria-label="Kylver, written in runes and mirrored in dark water">
      <defs>
        {/* In the runes' own units. A gradient sized to each line's box would leave upright staves undrawn. */}
        <linearGradient id="hero-metal" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
          <stop offset="0" className={styles.metalTop} />
          <stop offset="1" className={styles.metalBottom} />
        </linearGradient>
        <linearGradient id="hero-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.55" />
          <stop offset="0.85" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="hero-mask">
          <rect x="0" y={FLOOR} width={width} height="100" fill="url(#hero-fade)" />
        </mask>
      </defs>
      <g className={styles.heroRunes}>{row}</g>
      <line x1="10" x2={width - 10} y1={FLOOR} y2={FLOOR} className={styles.heroFloor} />
      <g mask="url(#hero-mask)">
        <g className={styles.heroRunes} transform={`translate(0 ${2 * FLOOR}) scale(1 -1)`}>
          {row}
        </g>
      </g>
    </svg>
  );
}
