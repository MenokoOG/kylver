import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GUIDE, GUIDE_SOURCE, guidePage } from "@/server/docs/guide";
import docs from "@/ui/docs/Docs.module.css";
import { Markdown } from "@/ui/docs/Markdown";
import styles from "@/ui/site/Site.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${guidePage(slug)?.title ?? slug} · Kylver docs` };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const page = guidePage(slug);
  if (page === undefined) notFound();
  const at = GUIDE.findIndex((entry) => entry.slug === page.slug);
  const before = guidePage(GUIDE[at - 1]?.slug ?? "");
  const after = guidePage(GUIDE[at + 1]?.slug ?? "");

  return (
    <main className={styles.page}>
      <nav aria-label="Up">
        <Link href="/docs">All docs</Link>
      </nav>
      <Markdown blocks={page.blocks} />
      <nav aria-label="More docs" className={docs.pager}>
        {before ? <Link href={`/docs/${before.slug}`}>Back: {before.title}</Link> : <span />}
        {after && <Link href={`/docs/${after.slug}`}>Next: {after.title}</Link>}
      </nav>
      <p className={styles.small}>
        This page is{" "}
        <a href={`${GUIDE_SOURCE}/${page.slug}.md`} rel="noopener">
          docs/guide/{page.slug}.md
        </a>{" "}
        in the source. Fixes are welcome.
      </p>
    </main>
  );
}
