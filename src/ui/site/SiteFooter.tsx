import Link from "next/link";

import styles from "./Site.module.css";

const MAKER = "Lawrence Jefferson II";
const HANDLE = "Menoko OG";

const LINKS = [
  ["https://ljefferson-menoko-site.netlify.app", "Menoko OG's site"],
  ["https://github.com/MenokoOG", "GitHub"],
  ["https://github.com/MenokoOG/kylver", "Source code"],
] as const;

/** Who made Kylver and where to find him. Shown under every page. */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p>
        Kylver is a hobby project by {MAKER}, {HANDLE}. It is open source under the Apache 2.0 license.
      </p>
      <nav aria-label="Maker" className={styles.nav}>
        <Link href="/docs">Docs</Link>
        {LINKS.map(([href, name]) => (
          <a key={href} href={href} rel="noopener">
            {name}
          </a>
        ))}
      </nav>
    </footer>
  );
}
