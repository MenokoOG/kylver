import styles from "./SmokeText.module.css";

/**
 * Text that gathers out of smoke, a letter at a time. Screen readers get the plain text once;
 * the drifting letters are decoration. With reduced motion the text is simply there.
 */
export function SmokeText({ text, stepMs = 60, startMs = 0 }: { text: string; stepMs?: number; startMs?: number }) {
  let at = 0;
  return (
    <>
      <span className="hidden">{text}</span>
      <span aria-hidden="true" className={styles.smoke}>
        {text.split(" ").map((word, index) => (
          <span key={index} className={styles.word}>
            {[...word].map((letter) => {
              const delay = startMs + at++ * stepMs;
              return (
                <span key={delay} className={styles.letter} style={{ animationDelay: `${delay}ms` }}>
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
