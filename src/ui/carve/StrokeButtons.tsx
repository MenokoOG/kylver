"use client";

import { useState } from "react";

import type { Stroke } from "@/domain/strokes/geometry";
import { assembles, pieceChoices } from "@/domain/strokes/pieces";

import { Glyph } from "../Glyph";
import styles from "./Carve.module.css";

interface Props {
  shapes: readonly (readonly Stroke[])[];
  /** The strokes of every written rune. They supply the choices. */
  allRunes: readonly (readonly Stroke[])[];
  onCarved: () => void;
}

export function StrokeButtons({ shapes, allRunes, onCarved }: Props) {
  const [picked, setPicked] = useState<string[]>([]);
  const choices = pieceChoices(shapes, allRunes);
  const done = assembles(picked, shapes);

  function toggle(name: string) {
    const next = picked.includes(name) ? picked.filter((other) => other !== name) : [...picked, name];
    setPicked(next);
    if (assembles(next, shapes)) onCarved();
  }

  const preview = choices.filter(({ name }) => picked.includes(name)).map(({ segment }) => segment);

  return (
    <div className={styles.carve}>
      <Glyph strokes={preview} className={`glyph ${styles.preview}`} />
      <p role="status">
        {done ? "Carved." : `${picked.length} picked. Pick the strokes that make this rune.`}
      </p>
      <ul className={styles.pieces}>
        {choices.map(({ name }) => (
          <li key={name}>
            <button type="button" aria-pressed={picked.includes(name)} onClick={() => toggle(name)} disabled={done}>
              {name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
