"use client";

import { useState } from "react";

import styles from "./ProgressNotice.module.css";
import { progressStore, useProgress } from "./useProgress";

/** Says when progress can't be saved, and rescues damaged data before anything replaces it. */
export function ProgressNotice() {
  const state = useProgress();
  const [downloaded, setDownloaded] = useState(false);

  if (state.status === "unavailable") {
    return (
      <p className={styles.notice} role="status">
        This browser won&apos;t save your progress. It lasts until you close the page.
      </p>
    );
  }
  if (state.status !== "damaged") return null;

  return (
    <div className={styles.notice} role="alert">
      <p>Your saved progress can&apos;t be read. Download a copy, then start fresh.</p>
      <a
        href={`data:application/json;charset=utf-8,${encodeURIComponent(state.raw)}`}
        download="kylver-progress.json"
        onClick={() => setDownloaded(true)}
      >
        Download the saved data
      </a>
      <button type="button" onClick={progressStore.startFresh} disabled={!downloaded}>
        Start fresh
      </button>
    </div>
  );
}
