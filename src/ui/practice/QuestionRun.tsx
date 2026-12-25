"use client";

import { useState, type ReactNode } from "react";

import type { Rune, RuneId } from "@/domain/content-schema";
import { recordAnswer } from "@/domain/progress/progress";
import type { RecallQuestion } from "@/domain/scene/recall";
import { describeShape } from "@/domain/strokes/pieces";

import { Glyph } from "../Glyph";
import { progressStore } from "../progress/useProgress";
import styles from "../scene/Scene.module.css";

interface Props {
  questions: readonly RecallQuestion[];
  runes: readonly Rune[];
  /** Shown after the last question, with how many were right. */
  finished: (correct: number, total: number) => ReactNode;
}

/** Asks the questions one at a time and records each answer in the review schedule. */
export function QuestionRun({ questions, runes, finished }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<RuneId>();
  const [correct, setCorrect] = useState(0);

  const question = questions[index];
  if (question === undefined) return finished(correct, questions.length);
  const find = (id: RuneId) => runes.find((entry) => entry.id === id);
  const answer = find(question.runeId);
  if (answer === undefined) return null;

  function pick(id: RuneId) {
    if (!question) return;
    setPicked(id);
    if (id === question.runeId) setCorrect(correct + 1);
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
