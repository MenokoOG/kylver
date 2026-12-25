import styles from "./Graphics.module.css";

/** What each of the eight arms carries: crossbars along it, and how it ends. Every arm differs. */
const ARMS: { bars: number[]; end: "fork" | "bar" | "ring" | "cup" }[] = [
  { bars: [45], end: "fork" },
  { bars: [40, 55], end: "ring" },
  { bars: [], end: "cup" },
  { bars: [35, 50, 65], end: "bar" },
  { bars: [55], end: "ring" },
  { bars: [40], end: "cup" },
  { bars: [35, 60], end: "fork" },
  { bars: [50], end: "bar" },
];

const ENDS = {
  fork: <path d="M-12 -96 L0 -80 L12 -96 M0 -80 V-98" />,
  bar: <path d="M-12 -80 H12" />,
  ring: <circle cx="0" cy="-88" r="8" />,
  cup: <path d="M-12 -92 A12 12 0 0 0 12 -92" />,
};

/** The general form of the stave, drawn fresh. It is not a tracing of the manuscript. */
export function VegvisirMark() {
  return (
    <figure className={styles.figure}>
      <svg viewBox="-110 -110 220 220" className={styles.stave} role="img" aria-label="A stave with eight arms from one center, each arm ending differently">
        {ARMS.map(({ bars, end }, at) => (
          <g key={at} transform={`rotate(${at * 45})`}>
            <path d="M0 0 V-80" />
            {bars.map((y) => (
              <path key={y} d={`M-8 ${-y} H8`} />
            ))}
            {ENDS[end]}
          </g>
        ))}
        <circle cx="0" cy="0" r="4" />
      </svg>
      <figcaption>
        A simplified modern drawing of the general form: eight arms from one center, each ending differently. It is not a
        tracing of the manuscript page.
      </figcaption>
    </figure>
  );
}
