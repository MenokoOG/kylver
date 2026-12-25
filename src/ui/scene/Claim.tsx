import type { Claim, Source } from "@/domain/content-schema";

import styles from "./Scene.module.css";

export function Citations({ citations, sources }: { citations: Claim["citations"]; sources: readonly Source[] }) {
  const text = citations.map(({ sourceId, pages, section }) => {
    const source = sources.find(({ id }) => id === sourceId);
    return `${source?.author ?? sourceId}, ${source?.title ?? ""} (${source?.year ?? "?"})${section === undefined ? "" : `, ${section}`}${pages === undefined ? "" : `, p. ${pages}`}`;
  });
  return <cite className={styles.cite}>{text.join("; ")}</cite>;
}

/** A statement with its label and sources. Nothing historical is shown without both. */
export function ClaimText({ claim, sources }: { claim: Claim; sources: readonly Source[] }) {
  return (
    <div className={styles.claim}>
      <p>{claim.text}</p>
      <p className={styles.meta}>
        <span className={styles.label}>{claim.label}</span>
        <Citations citations={claim.citations} sources={sources} />
      </p>
    </div>
  );
}
