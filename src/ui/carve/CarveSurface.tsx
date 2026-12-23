"use client";

import { useRef, useState, type PointerEvent } from "react";

import type { Point, Segment, Stroke } from "@/domain/strokes/geometry";
import { scoreCarving, type CarvingScore } from "@/domain/strokes/score";

import { pointsOf } from "../Glyph";
import styles from "./Carve.module.css";

interface Props {
  shapes: readonly (readonly Stroke[])[];
  onCarved: () => void;
}

/** Where the pointer is on the rune's 100 by 100 grid. */
function gridPoint(event: PointerEvent<SVGSVGElement>): Point {
  const box = event.currentTarget.getBoundingClientRect();
  return [((event.clientX - box.left) / box.width) * 100, ((event.clientY - box.top) / box.height) * 100];
}

function feedback(score: CarvingScore): string {
  if (score.accepted) return "Carved.";
  const missing = score.missing.length;
  const parts = [
    missing > 0 ? `${missing} ${missing === 1 ? "piece is" : "pieces are"} missing, shown as dashed lines.` : "",
    score.hasExtra ? "There's a line this rune doesn't have." : "",
  ];
  return parts.filter(Boolean).join(" ");
}

/** The only part of the app that captures touch, so the rest of the page still scrolls. */
export function CarveSurface({ shapes, onCarved }: Props) {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [current, setCurrent] = useState<Point[]>([]);
  const [score, setScore] = useState<CarvingScore>();
  const [guide, setGuide] = useState(true);
  // Refs, because several pointer events can arrive before React renders again.
  const pointer = useRef<number>(null);
  const line = useRef<Point[]>([]);

  const done = score?.accepted === true;

  function start(event: PointerEvent<SVGSVGElement>) {
    // One finger at a time, main button only.
    if (done || pointer.current !== null || event.button !== 0) return;
    pointer.current = event.pointerId;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    line.current = [gridPoint(event)];
    setCurrent(line.current);
    setScore(undefined);
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    if (pointer.current !== event.pointerId) return;
    line.current = [...line.current, gridPoint(event)];
    setCurrent(line.current);
  }

  function end(event: PointerEvent<SVGSVGElement>) {
    if (pointer.current !== event.pointerId) return;
    pointer.current = null;
    setCurrent([]);
    // A tap leaves one point, which isn't a line.
    if (line.current.length < 2) return;
    const next = [...strokes, line.current];
    setStrokes(next);
    const result = scoreCarving(next, shapes);
    if (result.accepted) {
      setScore(result);
      onCarved();
    }
  }

  function clear() {
    pointer.current = null;
    setStrokes([]);
    setCurrent([]);
    setScore(undefined);
  }

  const missing: Segment[] = score?.missing ?? [];

  return (
    <div className={styles.carve}>
      <svg
        viewBox="0 0 100 100"
        className={done ? `${styles.surface} ${styles.done}` : styles.surface}
        role="img"
        aria-label="Carving stone. Draw the rune with a finger or mouse, or use the stroke buttons."
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      >
        {guide && shapes[0]?.map((stroke, index) => <polyline key={index} className={styles.guide} points={pointsOf(stroke)} />)}
        {[...strokes, current].map((stroke, index) => (
          <polyline key={index} className={styles.cut} points={pointsOf(stroke)} />
        ))}
        {missing.map((segment, index) => (
          <polyline key={index} className={styles.missing} points={pointsOf(segment)} />
        ))}
      </svg>
      <p role="status">{score ? feedback(score) : "Cut the rune into the stone."}</p>
      <div className={styles.controls}>
        <button type="button" onClick={() => setScore(scoreCarving(strokes, shapes))} disabled={done || strokes.length === 0}>
          Show what&apos;s missing
        </button>
        <button type="button" onClick={clear} disabled={strokes.length === 0}>
          Clear
        </button>
        <button type="button" onClick={() => setGuide(!guide)} aria-pressed={guide}>
          Guide
        </button>
      </div>
    </div>
  );
}
