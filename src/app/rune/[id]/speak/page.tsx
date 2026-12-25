import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { describeShape } from "@/domain/strokes/pieces";
import { Glyph } from "@/ui/Glyph";
import styles from "@/ui/site/Site.module.css";
import { Citations } from "@/ui/scene/Claim";
import { RuneVoice } from "@/ui/voice/RuneVoice";
import { RuneWords } from "@/ui/voice/RuneWords";
import voice from "@/ui/voice/Voice.module.css";

import { content } from "../../../../../content";

interface Props {
  params: Promise<{ id: string }>;
}

/** The page is prebuilt. Only the talk itself needs the server, and the lesson never does. */
export const dynamicParams = false;

export function generateStaticParams() {
  return content.runes.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Talk with ${(await params).id} · Kylver` };
}

export default async function SpeakPage({ params }: Props) {
  const { id } = await params;
  const rune = content.runes.find((entry) => entry.id === id);
  if (rune === undefined) notFound();
  const name = rune.name.text.replace(/\.$/, "");
  const stanza = content.stanzas.find((entry) => entry.runeId === rune.id);
  // The rune's words while its voice rests: its sound, its meaning and its poem stanza, all from the lesson.
  const lines = [`I am ${name}. My sound is ${rune.soundNote}.`, rune.gloss.text, ...(stanza?.translation.split("\n") ?? [])];
  const cited = [...rune.gloss.citations, ...(stanza?.citations ?? [])];
  // Written out whether the voice is on or resting, so the page always has the rune's words to read.
  const words = (awake: boolean) => (
    <>
      <RuneWords name={name} lines={lines} awake={awake} />
      <p className={styles.small}>
        The meaning is a modern reading. The verse is Kylver&apos;s translation of the Old English rune poem, which is
        far later than the runes themselves. Sources: <Citations citations={cited} sources={content.sources} />
      </p>
    </>
  );

  return (
    <main className={styles.page}>
      <nav aria-label="Up">
        <Link href={`/rune/${rune.id}`}>Back to the {name} lesson</Link>
      </nav>
      <h1>Talk with {name}</h1>
      <div className={voice.glyph}>
        <Glyph strokes={rune.strokes} label={`The rune ${rune.id}: ${describeShape(rune.strokes)}`} />
      </div>
      <RuneVoice
        runeId={rune.id}
        name={name}
        intro={
          <>
            {words(true)}
            <p className={styles.lede}>
              Ask {name} about its sound, its shape and what the sources say. An AI plays the rune, from the same cited notes
              as the lesson. It can still be wrong, so check the lesson.
            </p>
          </>
        }
        outro={
            <p className={styles.small}>
              Your messages go to Anthropic, the AI provider, which keeps them for up to 30 days. Kylver doesn&apos;t store
              them. Don&apos;t share personal details. Reading runes for fortune-telling is modern and outside what Kylver
              teaches.
            </p>
        }
        resting={words(false)}
      />
    </main>
  );
}
