"use client";

import { useState } from "react";

import { EFFECTS, type Effect, WrittenText, writingMs } from "@/ui/site/WrittenText";

import styles from "./Voice.module.css";

const STEP_MS = 28;
const PAUSE_MS = 350;

/** Any effect but the one just shown, so "again" always looks different. */
export function anotherEffect(current: Effect | undefined, roll: number): Effect {
  const choices = EFFECTS.filter((effect) => effect !== current);
  return choices[Math.min(choices.length - 1, Math.floor(roll * choices.length))] ?? "smoke";
}

/**
 * A rune's own words from its lesson, writing themselves onto the page in a style picked at
 * random. Shown above the talk while the voice is on, and alone while it rests. No AI is involved.
 */
export function RuneWords({ name, lines, awake = false }: { name: string; lines: readonly string[]; awake?: boolean }) {
  // This only mounts in the browser, after the voice reports whether it is on.
  const [effect, setEffect] = useState<Effect>(() => anotherEffect(undefined, Math.random()));
  const [round, setRound] = useState(0);

  // Each line starts once the one before it has finished writing.
  const starts = lines.map((_, at) => lines.slice(0, at).reduce((ms, line) => ms + writingMs(line, STEP_MS) + PAUSE_MS, 0));
  return (
    <section className={styles.words} aria-label={`${name}, in its own words`}>
      <p role="status">
        {awake
          ? `Here are ${name}'s words from the lesson. Ask it more below.`
          : `${name}'s voice is quiet for now. Here are its words from the lesson.`}
      </p>
      <div key={round} className={styles.written} data-effect={effect}>
        {lines.map((line, at) => (
          <p key={line}>
            <WrittenText text={line} effect={effect} stepMs={STEP_MS} startMs={starts[at] ?? 0} />
          </p>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          setEffect(anotherEffect(effect, Math.random()));
          setRound(round + 1);
        }}
      >
        Write it again
      </button>
    </section>
  );
}
