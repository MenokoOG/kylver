"use client";

import { useState } from "react";

import { compose, MAX_BIND_RUNES, MIN_BIND_RUNES, toSvg, type BindMode } from "@/domain/bindrune/compose";
import type { Rune, RuneId } from "@/domain/content-schema";

import { Glyph } from "../Glyph";
import scene from "../scene/Scene.module.css";
import styles from "./Bindrune.module.css";
import { BindruneShape } from "./BindruneShape";
import { downloadPng, downloadSvg } from "./download";

const MODES: [BindMode, string, string][] = [
  ["stacked", "Stacked", "Every rune on one stave."],
  ["ligature", "Ligature", "Neighbors share a stave, left to right."],
];

/** Build a bindrune from 2 to 4 runes and save it. What a learner builds is always modern. */
export function BindruneBuilder({ runes }: { runes: readonly Rune[] }) {
  const [ids, setIds] = useState<RuneId[]>([]);
  const [mode, setMode] = useState<BindMode>("stacked");
  const [failed, setFailed] = useState(false);

  const row = runes.toSorted((a, b) => a.order - b.order);
  const parts = ids.flatMap((id) => row.find((rune) => rune.id === id) ?? []);
  const shape = compose(parts, mode);
  const ready = ids.length >= MIN_BIND_RUNES;
  const name = `bindrune-${ids.join("-")}-${mode}`;
  const svg = toSvg(shape, `A modern bindrune of ${ids.join(", ")}, made with Kylver`);

  return (
    <>
      <p>
        Pick {MIN_BIND_RUNES} to {MAX_BIND_RUNES} runes, in the order you want them.
      </p>
      <div className={styles.picker} role="group" aria-label="Runes to add">
        {row.map((rune) => (
          <button
            key={rune.id}
            type="button"
            aria-label={`Add ${rune.id}`}
            disabled={ids.length >= MAX_BIND_RUNES}
            onClick={() => setIds([...ids, rune.id])}
          >
            <Glyph strokes={rune.strokes} />
          </button>
        ))}
      </div>
      <p className={styles.chosen} role="status">
        {ids.length === 0 ? "No runes picked yet." : `Picked: ${ids.join(", ")}.`}
      </p>
      <div className={scene.options} role="group" aria-label="How to join them">
        {MODES.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)}>
            {label}
          </button>
        ))}
        <button type="button" onClick={() => setIds(ids.slice(0, -1))} disabled={ids.length === 0}>
          Undo
        </button>
        <button type="button" onClick={() => setIds([])} disabled={ids.length === 0}>
          Clear
        </button>
      </div>
      <p className={scene.meta}>{MODES.find(([value]) => value === mode)?.[2]}</p>
      {ready && (
        <>
          <BindruneShape shape={shape} label={`Your bindrune of ${ids.join(", ")}`} />
          <p className={scene.meta}>
            <span className={scene.label}>modern</span>
            You made this one. It isn&apos;t copied from any find.
          </p>
          <div className={scene.options}>
            <button type="button" onClick={() => downloadSvg(svg, name)}>
              Save as SVG
            </button>
            <button type="button" onClick={() => void downloadPng(svg, shape.width, shape.height, name).then((ok) => setFailed(!ok))}>
              Save as PNG
            </button>
          </div>
          {failed && <p role="alert">This browser couldn&apos;t make the PNG. The SVG still works.</p>}
        </>
      )}
    </>
  );
}
