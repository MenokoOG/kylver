"use client";

import { useState } from "react";

import type { Rune, RuneId } from "@/domain/content-schema";
import { recordAnswer } from "@/domain/progress/progress";
import { recallQuestions } from "@/domain/scene/recall";
import { describeShape } from "@/domain/strokes/pieces";

import { Glyph } from "../Glyph";
import { progressOf } from "../progress/progressStore";
import { progressStore, useProgress } from "../progress/useProgress";
import styles from "./Scene.module.css";

export function Recall({ rune, runes }: { rune: Rune; runes: readonly Rune[] }) {
  const progress = progressOf(useProgress());
  // Fixed when the beat opens, so answering doesn't reshuffle the questions.
  const [questions] = useState(() => recallQuestions(rune, runes, progress.carved));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<RuneId>();

  const question = questions[index];
  if (question === undefined) return <p role="status">That&apos;s all the questions.</p>;
  const find = (id: RuneId) => runes.find((entry) => entry.id === id);
  const answer = find(question.runeId);
  if (answer === undefined) return null;

  function pick(id: RuneId) {
    if (!question) return;
    setPicked(id);
    progressStore.update((saved) => recordAnswer(saved, question.runeId, id === question.runeId, Date.now()));
  }

  return (
    <>
      <p>
        {question.ask === "sound" ? "Which sound does this rune make?" : `Which rune makes the sound "${answer.transliteration}"?`}
      </p>
      {question.ask === "sound" && (
        <div className={styles.big}>
          <Glyph strokes={answer.strokes} label={`The rune in question: ${describeShape(answer.strokes)}`} />
        </div>
      )}
      <div className={styles.options}>
        {question.options.map((id, position) => {
          const option = find(id);
          if (option === undefined) return null;
          return (
            <button key={id} type="button" onClick={() => pick(id)} disabled={picked !== undefined} aria-pressed={picked === id}>
              {question.ask === "sound" ? (
                option.transliteration
              ) : (
                <span className={styles.option}>
                  <Glyph strokes={option.strokes} label={`Rune choice ${position + 1}: ${describeShape(option.strokes)}`} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      {picked !== undefined && (
        <>
          <p role="status">
            {picked === question.runeId ? "Right." : "Not that one."} It&apos;s {answer.id}, the sound &quot;
            {answer.transliteration}&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setPicked(undefined);
              setIndex(index + 1);
            }}
          >
            Continue
          </button>
        </>
      )}
    </>
  );
}
