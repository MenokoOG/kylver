"use client";

import Link from "next/link";
import { useState } from "react";

import type { Rune } from "@/domain/content-schema";
import type { RecallQuestion } from "@/domain/scene/recall";
import { daysUntilNextReview, dueRunes, freePractice, sessionQuestions } from "@/domain/review/session";

import { progressOf } from "../progress/progressStore";
import { useProgress } from "../progress/useProgress";
import styles from "../scene/Scene.module.css";
import { QuestionRun } from "./QuestionRun";

interface Session {
  round: number;
  questions: RecallQuestion[];
}

/** Review sessions: the runes that are due, or any carved runes when none are. */
export function Practice({ runes }: { runes: readonly Rune[] }) {
  const state = useProgress();
  const progress = progressOf(state);
  const [session, setSession] = useState<Session>();
  const [rounds, setRounds] = useState(0);

  if (state.status === "loading") return <p role="status">Loading your progress.</p>;
  if (progress.carved.length === 0) {
    return (
      <>
        <p>Practice starts once a rune is carved.</p>
        <Link href="/" className="button">
          Go to the stone
        </Link>
      </>
    );
  }

  if (session !== undefined) {
    return (
      <QuestionRun
        key={session.round}
        questions={session.questions}
        runes={runes}
        finished={(correct, total) => (
          <>
            <p role="status">
              {correct} of {total} right.
            </p>
            <button type="button" onClick={() => setSession(undefined)}>
              Done
            </button>
          </>
        )}
      />
    );
  }

  function start() {
    const now = Date.now();
    const due = dueRunes(progress, now);
    const ids = due.length > 0 ? due : freePractice(progress.carved, rounds);
    setSession({ round: rounds, questions: sessionQuestions(ids, runes, rounds) });
    setRounds(rounds + 1);
  }

  return <Lobby carved={progress.carved.length} progress={progress} onStart={start} />;
}

function Lobby({ carved, progress, onStart }: { carved: number; progress: ReturnType<typeof progressOf>; onStart: () => void }) {
  // Read once when the lobby opens. A render has to give the same result each time.
  const [now] = useState(() => Date.now());
  const due = dueRunes(progress, now).length;
  const days = daysUntilNextReview(progress, now);
  return (
    <>
      <p role="status">
        {due > 0
          ? `${due} of your ${carved} carved ${carved === 1 ? "rune" : "runes"} ${due === 1 ? "is" : "are"} due for review.`
          : `Nothing is due.${days === undefined ? "" : ` The next review is in ${days} ${days === 1 ? "day" : "days"}.`}`}
      </p>
      <div className={styles.options}>
        <button type="button" onClick={onStart}>
          {due > 0 ? "Start review" : "Practice anyway"}
        </button>
      </div>
      {due === 0 && <p className={styles.meta}>Extra practice doesn&apos;t move a rune&apos;s next review. A miss brings it back at once.</p>}
    </>
  );
}
