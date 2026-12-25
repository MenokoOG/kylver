import type { Metadata } from "next";
import Link from "next/link";

import { godsByGroup } from "@/domain/lore/links";
import { ModernNote } from "@/ui/lore/ModernNote";
import styles from "@/ui/site/Site.module.css";

import { content } from "../../../content";

export const metadata: Metadata = { title: "Gods · Kylver" };

export default function GodsPage() {
  return (
    <main className={styles.page}>
      <h1>Gods</h1>
      <p className={styles.lede}>The gods and other beings of Norse myth, and the runes each one is linked with.</p>
      <ModernNote />
      {godsByGroup(content.gods).map(([group, members]) => (
        <section key={group}>
          <h2>{group}</h2>
          <ul className={styles.cards}>
            {members.map((god) => (
              <li key={god.id}>
                <Link href={`/gods/${god.id}`} className={styles.card}>
                  <strong>{god.name}</strong>
                  <span className={styles.small}>{god.domains.join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
