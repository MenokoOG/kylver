import Link from "next/link";

import styles from "./Site.module.css";

const LINKS = [
  ["/", "The stone"],
  ["/gods", "Gods"],
  ["/lore", "Lore"],
] as const;

export function SiteNav() {
  return (
    <header className={styles.header}>
      <nav aria-label="Site" className={styles.nav}>
        {LINKS.map(([href, name]) => (
          <Link key={href} href={href}>
            {name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
