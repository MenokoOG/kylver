import type { Metadata } from "next";
import Link from "next/link";

import { ModernNote } from "@/ui/lore/ModernNote";
import styles from "@/ui/site/Site.module.css";

import { content } from "../../../content";

export const metadata: Metadata = { title: "Lore · Kylver" };

export default function LorePage() {
  return (
    <main className={styles.page}>
      <h1>Lore</h1>
      <p className={styles.lede}>Short notes on the myths, the poems and the world the runes are taught with.</p>
      <ul className={styles.cards}>
        <li>
          <Link href="/realms" className={styles.card}>
            <strong>The nine worlds</strong>
            <span className={styles.small}>What the Eddas say about the worlds and the tree, with sources.</span>
          </Link>
        </li>
        <li>
          <Link href="/vegvisir" className={styles.card}>
            <strong>Vegvísir</strong>
            <span className={styles.small}>The wayfinder stave: where it comes from, and how old it is.</span>
          </Link>
        </li>
      </ul>
      <h2>Study notes</h2>
      <ModernNote />
      <ul className={styles.cards}>
        {content.lore.map((entry) => (
          <li key={entry.id}>
            <Link href={`/lore/${entry.id}`} className={styles.card}>
              <strong>{entry.title}</strong>
              <span className={styles.small}>{entry.tags.join(", ")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
