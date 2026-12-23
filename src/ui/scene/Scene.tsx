"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { Content, Rune } from "@/domain/content-schema";
import { recordCarved } from "@/domain/progress/progress";
import { describeShape } from "@/domain/strokes/pieces";

import { CarveSurface } from "../carve/CarveSurface";
import { StrokeButtons } from "../carve/StrokeButtons";
import { Glyph } from "../Glyph";
import { progressOf } from "../progress/progressStore";
import { progressStore, useProgress } from "../progress/useProgress";
import { ClaimText } from "./Claim";
import { ReadWord } from "./ReadWord";
import { Recall } from "./Recall";
import styles from "./Scene.module.css";
import { Story } from "./Story";

const BEATS = ["Meet", "Carve", "Story", "Recall", "Read"] as const;
type Beat = (typeof BEATS)[number];

function Meet({ rune, content }: { rune: Rune; content: Content }) {
  return (
    <>
      <div className={styles.big}>
        <Glyph strokes={rune.strokes} label={`The rune ${rune.id}: ${describeShape(rune.strokes)}`} />
      </div>
      <p className={styles.sound}>Sound: {rune.soundNote}</p>
      <ClaimText claim={rune.name} sources={content.sources} />
      <ClaimText claim={rune.gloss} sources={content.sources} />
      <ClaimText claim={rune.laterNames} sources={content.sources} />
      {rune.variantNote !== undefined && (
        <>
          {rune.variants.map((shape) => (
            <div key={describeShape(shape)} className={styles.big}>
              <Glyph strokes={shape} label={`Another form of ${rune.id}: ${describeShape(shape)}`} />
            </div>
          ))}
          <ClaimText claim={rune.variantNote} sources={content.sources} />
        </>
      )}
    </>
  );
}

function Carve({ rune, content }: { rune: Rune; content: Content }) {
  const [buttons, setButtons] = useState(false);
  const shapes = [rune.strokes, ...rune.variants];
  const carved = () => progressStore.update((progress) => recordCarved(progress, rune.id, Date.now()));

  return (
    <>
      <div className={styles.options} role="group" aria-label="How to carve">
        <button type="button" aria-pressed={!buttons} onClick={() => setButtons(false)}>
          Draw
        </button>
        <button type="button" aria-pressed={buttons} onClick={() => setButtons(true)}>
          Stroke buttons
        </button>
      </div>
      {buttons ? (
        <StrokeButtons shapes={shapes} allRunes={content.runes.map(({ strokes }) => strokes)} onCarved={carved} />
      ) : (
        <CarveSurface shapes={shapes} onCarved={carved} />
      )}
    </>
  );
}

/** One rune, five beats. */
export function Scene({ rune, content }: { rune: Rune; content: Content }) {
  const [index, setIndex] = useState(0);
  const progress = progressOf(useProgress());
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const beat: Beat = BEATS[index] ?? "Meet";
  // The carve beat holds the way forward until the rune is on the stone.
  const blocked = beat === "Carve" && !progress.carved.includes(rune.id);

  // Keyboard and screen reader users follow the page to the new beat.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [index]);

  function go(next: number) {
    moved.current = true;
    setIndex(next);
  }

  return (
    <main className={styles.scene}>
      <nav>
        <Link href="/">Back to the stone</Link>
      </nav>
      <h1>{rune.id}</h1>
      <ol className={styles.beats} aria-label="Beats">
        {BEATS.map((name, position) => (
          <li key={name} aria-current={position === index ? "step" : undefined}>
            {name}
          </li>
        ))}
      </ol>
      <h2 ref={heading} tabIndex={-1}>
        {beat}
      </h2>
      {beat === "Meet" && <Meet rune={rune} content={content} />}
      {beat === "Carve" && <Carve rune={rune} content={content} />}
      {beat === "Story" && <Story runeId={rune.id} content={content} />}
      {beat === "Recall" && <Recall rune={rune} runes={content.runes} />}
      {beat === "Read" && <ReadWord rune={rune} content={content} />}
      <div className={styles.options}>
        {index > 0 && (
          <button type="button" onClick={() => go(index - 1)}>
            Back
          </button>
        )}
        {index < BEATS.length - 1 ? (
          <button type="button" onClick={() => go(index + 1)} disabled={blocked}>
            Next
          </button>
        ) : (
          <Link href="/" className="button">
            Return to the stone
          </Link>
        )}
      </div>
    </main>
  );
}
