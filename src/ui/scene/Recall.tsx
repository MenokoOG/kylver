"use client";

import { useState } from "react";

import type { Rune } from "@/domain/content-schema";
import { recallQuestions } from "@/domain/scene/recall";

import { QuestionRun } from "../practice/QuestionRun";
import { progressOf } from "../progress/progressStore";
import { useProgress } from "../progress/useProgress";

export function Recall({ rune, runes }: { rune: Rune; runes: readonly Rune[] }) {
  const progress = progressOf(useProgress());
  // Fixed when the beat opens, so answering doesn't reshuffle the questions.
  const [questions] = useState(() => recallQuestions(rune, runes, progress.carved));
  return <QuestionRun questions={questions} runes={runes} finished={() => <p role="status">That&apos;s all the questions.</p>} />;
}
