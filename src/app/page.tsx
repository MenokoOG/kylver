import { ProgressNotice } from "@/ui/progress/ProgressNotice";
import Link from "next/link";

import { FloatingRunes } from "@/ui/site/FloatingRunes";
import { RuneHero } from "@/ui/site/RuneHero";
import { WrittenText } from "@/ui/site/WrittenText";
import site from "@/ui/site/Site.module.css";
import { NextStep } from "@/ui/stone/NextStep";
import { Stone } from "@/ui/stone/Stone";

import { content } from "../../content";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <FloatingRunes runes={content.runes} />
      <ProgressNotice />
      <main className={styles.main}>
        <RuneHero runes={content.runes} />
        <h1>
          <WrittenText text="Kylver" stepMs={110} startMs={200} />
        </h1>
        <p>
          <WrittenText text="Learn to read the Elder Futhark." stepMs={35} startMs={1000} />
        </p>
        <NextStep runes={content.runes} />
        <Stone runes={content.runes} />
        <ul className={`${site.cards} ${styles.more}`}>
          <li>
            <Link href="/practice" className={site.card}>
              <strong>Practice</strong>
              <span className={site.small}>Short reviews of the runes you&apos;ve carved, spaced so they stick.</span>
            </Link>
          </li>
          <li>
            <Link href="/write" className={site.card}>
              <strong>Write in runes</strong>
              <span className={site.small}>Type a word or your name and see it in runes.</span>
            </Link>
          </li>
          <li>
            <Link href="/bindrunes" className={site.card}>
              <strong>Bindrunes</strong>
              <span className={site.small}>Read runes joined into one shape, then build and save your own.</span>
            </Link>
          </li>
          <li>
            <Link href="/gods" className={site.card}>
              <strong>Gods</strong>
              <span className={site.small}>{content.gods.length} gods and beings, and the runes linked with each.</span>
            </Link>
          </li>
          <li>
            <Link href="/lore" className={site.card}>
              <strong>Lore</strong>
              <span className={site.small}>{content.lore.length} short notes on the myths and the rune poems, plus the nine worlds and the vegvísir.</span>
            </Link>
          </li>
        </ul>
      </main>
    </>
  );
}
