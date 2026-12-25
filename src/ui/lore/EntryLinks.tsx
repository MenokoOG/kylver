import Link from "next/link";

import styles from "../site/Site.module.css";

/** A titled list of links to gods or lore. Renders nothing when there are none. */
export function EntryLinks({ title, base, entries }: { title: string; base: "/gods" | "/lore"; entries: readonly { id: string; name: string }[] }) {
  if (entries.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul className={styles.links}>
        {entries.map(({ id, name }) => (
          <li key={id}>
            <Link href={`${base}/${id}`}>{name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
