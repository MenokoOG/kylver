import type { Metadata } from "next";

import { LaterNote } from "@/ui/lore/LaterNote";
import { VegvisirMark } from "@/ui/lore/VegvisirMark";
import { ClaimText } from "@/ui/scene/Claim";
import styles from "@/ui/site/Site.module.css";

import { content } from "../../../content";

export const metadata: Metadata = { title: "Vegvísir · Kylver" };

export default function VegvisirPage() {
  const article = content.articles.find((entry) => entry.id === "vegvisir");
  return (
    <main className={styles.page}>
      <h1>Vegvísir</h1>
      <p className={styles.lede}>The &quot;wayfinder&quot; stave, often called a Viking compass. Here is what the sources support.</p>
      <LaterNote what="This stave is" />
      <VegvisirMark />
      {article?.claims.map((claim) => <ClaimText key={claim.text} claim={claim} sources={content.sources} />)}
    </main>
  );
}
