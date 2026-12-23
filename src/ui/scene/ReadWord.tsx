"use client";

import Link from "next/link";
import { useState } from "react";

import type { Content, Inscription, Rune, RuneId } from "@/domain/content-schema";
import { lessonInscription, missingRunes } from "@/domain/scene/readable";
import { describeShape } from "@/domain/strokes/pieces";

import { Glyph } from "../Glyph";
import { progressOf } from "../progress/progressStore";
import { useProgress } from "../progress/useProgress";
import { ClaimText } from "./Claim";
import styles from "./Scene.module.css";

function Reading({ inscription, content }: { inscription: Inscription; content: Content }) {
  const [answers, setAnswers] = useState<RuneId[]>([]);
  const runes = inscription.runeIds.map((id) => content.runes.find((rune) => rune.id === id)).filter((rune): rune is Rune => rune !== undefined);
  const sounds = content.runes.toSorted((a, b) => a.order - b.order);
  const done = answers.length === runes.length;
  const correct = answers.every((id, index) => id === inscription.runeIds[index]);
  const fromRight = inscription.direction === "right-to-left";

  return (
    <>
      <p>
        {inscription.object}. {inscription.findPlace}.
      </p>
      <ClaimText claim={inscription.dating} sources={content.sources} />
      <p>
        It reads from {fromRight ? "right to left" : "left to right"}. Start on the {fromRight ? "right" : "left"}. These are
        our lesson shapes, set in a row, not a copy of the stone.
      </p>
      <ol className={styles.word} dir={fromRight ? "rtl" : "ltr"}>
        {runes.map((rune, index) => (
          <li key={index} aria-current={index === answers.length ? "step" : undefined}>
            <Glyph strokes={rune.strokes} label={`Rune ${index + 1} of the word: ${describeShape(rune.strokes)}`} />
          </li>
        ))}
      </ol>
      {!done && (
        <>
          <p role="status">What sound is rune {answers.length + 1}?</p>
          <div className={styles.options}>
            {sounds.map((rune) => (
              <button key={rune.id} type="button" onClick={() => setAnswers([...answers, rune.id])}>
                {rune.transliteration}
              </button>
            ))}
          </div>
        </>
      )}
      {done && (
        <>
          <p role="status">
            {correct ? `You read it: ${inscription.transliteration}.` : `Not quite. It reads ${inscription.transliteration}.`}
          </p>
          <ClaimText claim={inscription.reading} sources={content.sources} />
          <ClaimText claim={inscription.meaning} sources={content.sources} />
          {!correct && (
            <button type="button" onClick={() => setAnswers([])}>
              Read it again
            </button>
          )}
        </>
      )}
    </>
  );
}

export function ReadWord({ rune, content }: { rune: Rune; content: Content }) {
  const progress = progressOf(useProgress());
  const inscription = lessonInscription(content.inscriptions, rune.id);
  if (inscription === undefined) return <p>We don&apos;t have a sourced word for this rune yet.</p>;

  const missing = missingRunes(inscription, progress.carved);
  if (missing.length === 0) return <Reading inscription={inscription} content={content} />;

  return (
    <>
      <p>A real word is waiting. Carve these runes first:</p>
      <div className={styles.options}>
        {missing.map((id) => (
          <Link key={id} href={`/rune/${id}`} className="button">
            {id}
          </Link>
        ))}
      </div>
    </>
  );
}
