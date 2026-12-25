import { ProgressNotice } from "@/ui/progress/ProgressNotice";
import Link from "next/link";

import site from "@/ui/site/Site.module.css";
import { NextStep } from "@/ui/stone/NextStep";
import { Stone } from "@/ui/stone/Stone";

import { content } from "../../content";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <ProgressNotice />
      <main className={styles.main}>
        <h1>Kylver</h1>
        <p>Learn to read the Elder Futhark.</p>
        <NextStep runes={content.runes} />
        <Stone runes={content.runes} />
        <ul className={`${site.cards} ${styles.more}`}>
          <li>
            <Link href="/gods" className={site.card}>
              <strong>Gods</strong>
              <span className={site.small}>{content.gods.length} gods and beings, and the runes linked with each.</span>
            </Link>
          </li>
          <li>
            <Link href="/lore" className={site.card}>
              <strong>Lore</strong>
              <span className={site.small}>{content.lore.length} short notes on the myths and the rune poems.</span>
            </Link>
          </li>
        </ul>
      </main>
    </>
  );
}
