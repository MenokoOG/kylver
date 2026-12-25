"use client";

import { useState, type ChangeEvent } from "react";

import { RUNE_IDS } from "@/domain/content-schema";
import {
  emptyProgress,
  MAX_PROGRESS_LENGTH,
  parseProgress,
  serializeProgress,
  type Progress,
  type ProgressProblem,
} from "@/domain/progress/progress";

import styles from "../scene/Scene.module.css";
import { progressOf } from "./progressStore";
import { progressStore, useProgress } from "./useProgress";

const PROBLEMS: Record<ProgressProblem, string> = {
  "too-large": "That file is too large to be Kylver progress.",
  "not-json": "That file isn't a Kylver progress file.",
  "newer-version": "That file comes from a newer Kylver. Reload this page and try again.",
  "wrong-shape": "That file isn't a Kylver progress file, or it has been changed.",
};

type Picked = { ok: true; progress: Progress } | { ok: false; message: string };

/** Keeps progress safe outside the browser: download it, bring it back, or start over. */
export function ProgressFile() {
  const state = useProgress();
  const progress = progressOf(state);
  const [picked, setPicked] = useState<Picked>();
  const [confirmReset, setConfirmReset] = useState(false);
  const [done, setDone] = useState<string>();

  if (state.status === "loading") return <p role="status">Loading your progress.</p>;
  // The banner above handles damaged data. Nothing here may write over it.
  if (state.status === "damaged") return <p>Your saved progress has to be rescued first. See the message at the top of the page.</p>;

  async function choose(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setDone(undefined);
    if (file === undefined) return setPicked(undefined);
    // Checked before reading, so a huge file is never loaded.
    if (file.size > MAX_PROGRESS_LENGTH) return setPicked({ ok: false, message: PROBLEMS["too-large"] });
    let text: string;
    try {
      text = await file.text();
    } catch {
      return setPicked({ ok: false, message: "That file couldn't be read." });
    }
    const parsed = parseProgress(text);
    setPicked(parsed.ok ? parsed : { ok: false, message: PROBLEMS[parsed.problem] });
  }

  function replaceWith(next: Progress, message: string) {
    progressStore.update(() => next);
    setPicked(undefined);
    setConfirmReset(false);
    setDone(message);
  }

  return (
    <>
      <p role="status">
        {done ?? `${progress.carved.length} of ${RUNE_IDS.length} runes carved. ${progress.readingTests.length} reading tests taken.`}
      </p>

      <section>
        <h2>Save a copy</h2>
        <p>Progress lives in this browser only. Clearing the browser erases it, so keep a copy.</p>
        <a
          className="button"
          href={`data:application/json;charset=utf-8,${encodeURIComponent(serializeProgress(progress))}`}
          download="kylver-progress.json"
        >
          Download my progress
        </a>
      </section>

      <section>
        <h2>Bring a copy back</h2>
        <label className={styles.file}>
          Choose a progress file
          <input type="file" accept="application/json,.json" onChange={(event) => void choose(event)} />
        </label>
        {picked?.ok === false && <p role="alert">{picked.message}</p>}
        {picked?.ok === true && (
          <>
            <p>
              The file has {picked.progress.carved.length} carved runes. This browser has {progress.carved.length}. Using
              the file replaces what&apos;s here.
            </p>
            <button type="button" onClick={() => replaceWith(picked.progress, "Progress restored from the file.")}>
              Use the file
            </button>
          </>
        )}
      </section>

      <section>
        <h2>Start over</h2>
        {confirmReset ? (
          <div className={styles.options}>
            <button type="button" onClick={() => replaceWith(emptyProgress(), "Progress cleared.")}>
              Yes, clear everything
            </button>
            <button type="button" onClick={() => setConfirmReset(false)}>
              Keep my progress
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirmReset(true)} disabled={progress.carved.length === 0}>
            Clear my progress
          </button>
        )}
      </section>
    </>
  );
}
