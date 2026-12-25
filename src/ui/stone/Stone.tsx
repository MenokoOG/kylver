"use client";

import Link from "next/link";

import { RUNE_IDS, type Rune } from "@/domain/content-schema";

import { Glyph } from "../Glyph";
import { progressOf } from "../progress/progressStore";
import { useProgress } from "../progress/useProgress";
import { stoneStatus } from "./status";
import styles from "./Stone.module.css";

const GROUPS = [0, 1, 2].map((group) => RUNE_IDS.slice(group * 8, group * 8 + 8));

/** The 24-rune row. It's the menu and the progress view: learning a rune carves it. */
export function Stone({ runes }: { runes: readonly Rune[] }) {
  const progress = progressOf(useProgress());
  const written = new Map(runes.map((rune) => [rune.id, rune]));
  const carved = runes.filter((rune) => progress.carved.includes(rune.id)).length;

  return (
    <>
      <p className={styles.count} role="status">
        {stoneStatus(carved, runes.length, RUNE_IDS.length)}
      </p>
      <div className={styles.stone}>
        {GROUPS.map((ids, group) => (
          <ol key={group} className={styles.group} aria-label={`Group ${group + 1}`} start={group * 8 + 1}>
            {ids.map((id) => {
              const rune = written.get(id);
              if (rune === undefined) {
                return (
                  <li key={id} className={styles.blank}>
                    <span className="hidden">Not written yet</span>
                  </li>
                );
              }
              const isCarved = progress.carved.includes(id);
              return (
                <li key={id}>
                  <Link
                    href={`/rune/${id}`}
                    className={isCarved ? styles.carved : styles.open}
                    aria-label={`${id}, ${isCarved ? "carved" : "not carved yet"}`}
                  >
                    <Glyph strokes={rune.strokes} />
                  </Link>
                </li>
              );
            })}
          </ol>
        ))}
      </div>
    </>
  );
}
