import styles from "../site/Site.module.css";

/** Shown on every god and lore page, so nobody takes a modern note for evidence from the rune age. */
export function ModernNote() {
  return (
    <p className={styles.small}>
      These are modern study notes from the Elder Futhark Academy data. They are not evidence from the age of the Elder
      Futhark.
    </p>
  );
}
