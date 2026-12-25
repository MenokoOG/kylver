"use client";

import Link from "next/link";
import { useState } from "react";

import type { Rune } from "@/domain/content-schema";
import { dueRunes } from "@/domain/review/session";

import { progressOf } from "../progress/progressStore";
import { useProgress } from "../progress/useProgress";

/** What to do next: the first rune in row order that isn't carved yet, and any reviews that are due. */
export function NextStep({ runes }: { runes: readonly Rune[] }) {
  const progress = progressOf(useProgress());
  const { carved } = progress;
  // Read once. A render has to give the same result each time.
  const [now] = useState(() => Date.now());
  const due = dueRunes(progress, now).length;
  const next = runes.toSorted((a, b) => a.order - b.order).find((rune) => !carved.includes(rune.id));
  return (
    <>
      {next === undefined ? (
        <p role="status">Every rune is carved.</p>
      ) : (
        <Link href={`/rune/${next.id}`} className="button">
          {carved.length === 0 ? `Start with ${next.id}` : `Next rune: ${next.id}`}
        </Link>
      )}
      {due > 0 && (
        <Link href="/practice">
          {due} {due === 1 ? "rune is" : "runes are"} due for review
        </Link>
      )}
    </>
  );
}
