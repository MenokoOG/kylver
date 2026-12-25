import type { Metadata } from "next";
import Link from "next/link";

import { guidePages } from "@/server/docs/guide";
import styles from "@/ui/site/Site.module.css";

export const metadata: Metadata = { title: "Docs · Kylver" };

export default function DocsPage() {
  return (
    <main className={styles.page}>
      <h1>Docs</h1>
      <p className={styles.lede}>
        How Kylver works, how its content stays honest, and how to run, host or change it. Kylver is open source, and
        these pages are written from the code.
      </p>
      <ol className={styles.cards}>
        {guidePages().map((page) => (
          <li key={page.slug}>
            <Link href={`/docs/${page.slug}`} className={styles.card}>
              <strong>{page.title}</strong>
              <span className={styles.small}>{page.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
