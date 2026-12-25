"use client";

import { useState } from "react";

import { compose } from "@/domain/bindrune/compose";
import { CHALLENGES, namedEveryRune } from "@/domain/bindrune/quiz";
import type { Rune, RuneId } from "@/domain/content-schema";

import { Glyph } from "../Glyph";
import scene from "../scene/Scene.module.css";
import styles from "./Bindrune.module.css";
import { BindruneShape } from "./BindruneShape";

/** Pick out every rune in a bindrune. One miss fails, as in the spec's bindrune test. */
export function BindruneQuiz({ runes }: { runes: readonly Rune[] }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<RuneId[]>([]);
  const [checked, setChecked] = useState(false);
  const [right, setRight] = useState(0);

  const challenge = CHALLENGES[index];
  if (challenge === undefined) {
    return (
      <>
        <p role="status">
          {right} of {CHALLENGES.length} read with every rune named.
        </p>
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setRight(0);
          }}
        >
          Read them again
        </button>
      </>
    );
  }

  const find = (id: RuneId) => runes.find((rune) => rune.id === id);
  const parts = challenge.runeIds.flatMap((id) => find(id) ?? []);
  const passed = namedEveryRune(picked, challenge.runeIds);
  const toggle = (id: RuneId) => setPicked(picked.includes(id) ? picked.filter((other) => other !== id) : [...picked, id]);

  return (
    <>
      <p>
        Bindrune {index + 1} of {CHALLENGES.length}. Which runes are in it? Pick every one.
      </p>
      <BindruneShape shape={compose(parts, challenge.mode)} label={`Bindrune ${index + 1}, made by Kylver`} />
      <div className={styles.choices} role="group" aria-label="Runes to choose from">
        {challenge.options.map((id) => {
          const rune = find(id);
          if (rune === undefined) return null;
          return (
            <button key={id} type="button" aria-pressed={picked.includes(id)} disabled={checked} onClick={() => toggle(id)}>
              <Glyph strokes={rune.strokes} />
              {id}
            </button>
          );
        })}
      </div>
      {checked ? (
        <>
          <p role="status">
            {passed ? "Right." : "Not quite."} It holds {[...new Set(challenge.runeIds)].join(" and ")}.
          </p>
          <button
            type="button"
            onClick={() => {
              setIndex(index + 1);
              setPicked([]);
              setChecked(false);
            }}
          >
            Continue
          </button>
        </>
      ) : (
        <div className={scene.options}>
          <button
            type="button"
            disabled={picked.length === 0}
            onClick={() => {
              setChecked(true);
              if (passed) setRight(right + 1);
            }}
          >
            Check
          </button>
        </div>
      )}
    </>
  );
}
