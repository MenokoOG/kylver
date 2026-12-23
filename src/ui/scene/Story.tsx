import type { Content, RuneId } from "@/domain/content-schema";

import { Citations, ClaimText } from "./Claim";
import styles from "./Scene.module.css";

export function Story({ runeId, content }: { runeId: RuneId; content: Content }) {
  const { sources } = content;
  const stanzas = content.stanzas.filter((stanza) => stanza.runeId === runeId);
  const legends = content.legends.filter((legend) => legend.runeIds.includes(runeId));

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
      {legends.length === 0 && <p>We have no sourced link between this rune and a god or legend.</p>}
    </>
  );
}
