import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { loreOfGod } from "@/domain/lore/links";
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
  return content.gods.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `${content.gods.find((god) => god.id === id)?.name ?? id} · Kylver` };
}

export default async function GodPage({ params }: Props) {
  const { id } = await params;
  const god = content.gods.find((entry) => entry.id === id);
  if (god === undefined) notFound();
  const lessons = loreOfGod(content, god.id).map((entry) => ({ id: entry.id, name: entry.title }));

  return (
    <main className={styles.page}>
      <nav aria-label="Up">
        <Link href="/gods">All gods</Link>
      </nav>
      <h1>{god.name}</h1>
      <p className={styles.lede}>{god.group}</p>
      <ClaimText claim={god.summary} sources={content.sources} />
      <section>
        <h2>Functions</h2>
        <ul className={styles.tags}>
          {god.functions.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Domains</h2>
        <ul className={styles.tags}>
          {god.domains.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
      <RuneLinks runeIds={god.runeIds} runes={content.runes} />
      <EntryLinks title="Lore" base="/lore" entries={lessons} />
      <ModernNote />
    </main>
  );
}
