import styles from "./Graphics.module.css";

/** Where the nine lights sit. The arrangement is ours: the texts give no map. */
const LIGHTS: [number, number][] = [[150, 40], [95, 70], [205, 70], [60, 115], [150, 105], [240, 115], [85, 255], [150, 275], [215, 255]];

/** A tree with nine lights: three roots below, branches above. Decoration with a caption, not a map. */
export function WorldTree() {
  return (
    <figure className={styles.figure}>
      <svg viewBox="0 0 300 300" className={styles.tree} role="img" aria-label="A tree with nine lights among its branches and roots">
        <path d="M150 230 V105 M150 190 L95 120 L60 115 M95 120 L95 70 M150 170 L205 120 L240 115 M205 120 L205 70 M150 135 L120 80 M150 135 L180 80 M150 105 V40" />
        <path d="M150 230 L85 255 M150 230 V275 M150 230 L215 255" />
        <path className={styles.ground} d="M30 230 H270" />
        {LIGHTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />
        ))}
      </svg>
      <figcaption>A modern drawing. The old texts give no map of where each world sits.</figcaption>
    </figure>
  );
}
