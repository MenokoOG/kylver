import Link from "next/link";

import type { Content, RuneId } from "@/domain/content-schema";
import { godsOfRune, loreOfRune } from "@/domain/lore/links";


import { Citations, ClaimText } from "./Claim";
import styles from "./Scene.module.css";

export function Story({ runeId, content }: { runeId: RuneId; content: Content }) {
  const { sources } = content;
  const stanzas = content.stanzas.filter((stanza) => stanza.runeId === runeId);
  const legends = content.legends.filter((legend) => legend.runeIds.includes(runeId));
  const gods = godsOfRune(content, runeId);
  const lessons = loreOfRune(content, runeId);

  return (
    <>
      {stanzas.map((stanza) => {
        const poem = content.poems.find(({ id }) => id === stanza.poem);
        return (
          <section key={stanza.poem}>
            <h3>{poem?.title}</h3>
            <blockquote className={styles.verse}>{stanza.translation}</blockquote>
            <p className={styles.meta}>
              Translation by {stanza.translator}. <Citations citations={stanza.citations} sources={sources} />
            </p>
            <details>
              <summary>Old English words</summary>
              <p className={styles.verse} lang="ang">
                {stanza.originalText}
              </p>
            </details>
            {stanza.note && <ClaimText claim={stanza.note} sources={sources} />}
            {poem && <ClaimText claim={poem.dating} sources={sources} />}
          </section>
        );
      })}
      {legends.map((legend) => (
        <section key={legend.id}>
          <h3>{legend.figure}</h3>
          {legend.retelling.map((claim) => (
            <ClaimText key={claim.text} claim={claim} sources={sources} />
          ))}
        </section>
      ))}
      {gods.length > 0 && (
        <section>
          <h3>Gods linked with this rune</h3>
          <p className={styles.links}>
            {gods.map((god) => (
              <Link key={god.id} href={`/gods/${god.id}`} className="button">
                {god.name}
              </Link>
            ))}
          </p>
          <p className={styles.meta}>A modern link from the Elder Futhark Academy data, not a claim about early carvers.</p>
        </section>
      )}
      {lessons.length > 0 && (
        <section>
          <h3>Lore</h3>
          <p className={styles.links}>
            {lessons.map((entry) => (
              <Link key={entry.id} href={`/lore/${entry.id}`} className="button">
                {entry.title}
              </Link>
            ))}
          </p>
        </section>
      )}
      {legends.length + gods.length + lessons.length === 0 && <p>Our data links no god or legend to this rune.</p>}
    </>
  );
}
