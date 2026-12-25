import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProgressNotice } from "@/ui/progress/ProgressNotice";
import { Scene } from "@/ui/scene/Scene";
import voice from "@/ui/voice/Voice.module.css";

import { content } from "../../../../content";

interface Props {
  params: Promise<{ id: string }>;
}

/** Every lesson page is prebuilt, so lessons don't depend on the server. */
export const dynamicParams = false;

export function generateStaticParams() {
  return content.runes.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${(await params).id} · Kylver` };
}

export default async function RunePage({ params }: Props) {
  const { id } = await params;
  const rune = content.runes.find((entry) => entry.id === id);
  if (rune === undefined) notFound();
  return (
    <>
      <ProgressNotice />
      <Scene key={rune.id} rune={rune} content={content} />
      <p className={voice.invite}>
        <Link href={`/rune/${rune.id}/speak`}>Talk with this rune</Link>
      </p>
    </>
  );
}
