import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EntryLinks } from "@/ui/lore/EntryLinks";
import { ModernNote } from "@/ui/lore/ModernNote";
import { RuneLinks } from "@/ui/lore/RuneLinks";
import { ClaimText } from "@/ui/scene/Claim";
import styles from "@/ui/site/Site.module.css";

import { content } from "../../../../content";

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return content.lore.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `${content.lore.find((entry) => entry.id === id)?.title ?? id} · Kylver` };
}

export default async function LoreEntryPage({ params }: Props) {
  const { id } = await params;
  const entry = content.lore.find((lesson) => lesson.id === id);
  if (entry === undefined) notFound();
  const gods = content.gods.filter((god) => entry.godIds.includes(god.id)).map(({ id: godId, name }) => ({ id: godId, name }));

  return (
    <main className={styles.page}>
      <nav aria-label="Up">
        <Link href="/lore">All lore</Link>
      </nav>
      <h1>{entry.title}</h1>
      <ClaimText claim={entry.body} sources={content.sources} />
      <EntryLinks title="Gods" base="/gods" entries={gods} />
      <RuneLinks runeIds={entry.runeIds} runes={content.runes} />
      <ModernNote />
    </main>
  );
}
