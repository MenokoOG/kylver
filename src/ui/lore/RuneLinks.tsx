import Link from "next/link";

import type { Rune, RuneId } from "@/domain/content-schema";

import { Glyph } from "../Glyph";
import styles from "../site/Site.module.css";

/** The runes an entry is tied to, each a way into that rune's scene. */
export function RuneLinks({ runeIds, runes }: { runeIds: readonly RuneId[]; runes: readonly Rune[] }) {
  const linked = runes.filter((rune) => runeIds.includes(rune.id));
  if (linked.length === 0) return null;
  return (
    <section>
      <h2>Runes</h2>
      <ul className={styles.runes}>
        {linked.map((rune) => (
          <li key={rune.id}>
            <Link href={`/rune/${rune.id}`}>
              <Glyph strokes={rune.strokes} />
              {rune.id}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
