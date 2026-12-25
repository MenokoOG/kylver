import styles from "../site/Site.module.css";

/** Shown wherever the Eddas or Icelandic staves appear, so nobody takes them for Elder Futhark sources. */
export function LaterNote({ what }: { what: string }) {
  return (
    <p className={styles.small}>
      {what} far later than the Elder Futhark. Nothing here says what the first rune carvers believed.
    </p>
  );
}
