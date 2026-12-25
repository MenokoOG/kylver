import type { Metadata } from "next";

import { LaterNote } from "@/ui/lore/LaterNote";
import { WorldTree } from "@/ui/lore/WorldTree";
import { ClaimText } from "@/ui/scene/Claim";
import styles from "@/ui/site/Site.module.css";

import { content } from "../../../content";

export const metadata: Metadata = { title: "The nine worlds · Kylver" };

const article = (id: string) => content.articles.find((entry) => entry.id === id);

export default function RealmsPage() {
  const worlds = article("nine-worlds");
  const tree = article("yggdrasil");
  return (
    <main className={styles.page}>
      <h1>The nine worlds</h1>
      <p className={styles.lede}>What the Eddas say about the worlds and the tree that holds them, and where they don&apos;t agree.</p>
      <LaterNote what="The Eddas were written down" />
      {worlds?.claims.map((claim) => <ClaimText key={claim.text} claim={claim} sources={content.sources} />)}
      <WorldTree />
      {content.realms
        .toSorted((a, b) => a.order - b.order)
        .map((realm) => (
          <section key={realm.id} id={realm.id}>
            <h2>{realm.name}</h2>
            <p className={styles.lede}>
              World of {realm.of}.{realm.alsoSpelled === undefined ? "" : ` Bellows spells it ${realm.alsoSpelled}.`}
            </p>
            {realm.claims.map((claim) => (
              <ClaimText key={claim.text} claim={claim} sources={content.sources} />
            ))}
          </section>
        ))}
      {tree && (
        <section id={tree.id}>
          <h2>{tree.title}</h2>
          {tree.claims.map((claim) => (
            <ClaimText key={claim.text} claim={claim} sources={content.sources} />
          ))}
        </section>
      )}
    </main>
  );
}
