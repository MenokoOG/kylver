import styles from "./WrittenText.module.css";

/** The ways text can write itself onto the page. */
export const EFFECTS = ["smoke", "carve", "ember", "tide"] as const;
export type Effect = (typeof EFFECTS)[number];

/** How long the letters of a text take to arrive, so the next line can start after it. */
export const writingMs = (text: string, stepMs: number): number => text.replace(/ /g, "").length * stepMs;

/**
 * Text that writes itself a letter at a time. Screen readers get the plain text once; the moving
 * letters are decoration. With reduced motion the text is simply there.
 */
export function WrittenText({ text, effect = "smoke", stepMs = 60, startMs = 0 }: { text: string; effect?: Effect; stepMs?: number; startMs?: number }) {
  let at = 0;
  return (
    <>
      <span className="hidden">{text}</span>
      <span aria-hidden="true" className={styles.written} data-effect={effect}>
        {text.split(" ").map((word, index) => (
          <span key={index} className={styles.word}>
            {[...word].map((letter) => {
              const delay = startMs + at++ * stepMs;
              return (
                <span key={delay} className={`${styles.letter} ${styles[effect]}`} style={{ animationDelay: `${delay}ms` }}>
                  {letter}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </>
  );
}
