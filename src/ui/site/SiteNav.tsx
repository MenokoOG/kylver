import Link from "next/link";

import { Logo } from "./Logo";
import styles from "./Site.module.css";
import { ThemeSwitch } from "./ThemeSwitch";

const LINKS = [
  ["/", "The stone"],
  ["/practice", "Practice"],
  ["/write", "Write"],
  ["/bindrunes", "Bindrunes"],
  ["/gods", "Gods"],
  ["/lore", "Lore"],
  ["/realms", "Worlds"],
  ["/tutor", "Tutor"],
  ["/progress", "Progress"],
  ["/docs", "Docs"],
] as const;

export function SiteNav() {
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="Kylver, home">
          <Logo />
          Kylver
        </Link>
        <ThemeSwitch />
      </div>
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
