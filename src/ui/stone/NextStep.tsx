"use client";

import Link from "next/link";

import type { Rune } from "@/domain/content-schema";

import { progressOf } from "../progress/progressStore";
import { useProgress } from "../progress/useProgress";

/** The one thing to do next: the first rune in row order that isn't carved yet. */
export function NextStep({ runes }: { runes: readonly Rune[] }) {
  const { carved } = progressOf(useProgress());
  const next = runes.toSorted((a, b) => a.order - b.order).find((rune) => !carved.includes(rune.id));
  if (next === undefined) return <p role="status">Every rune is carved.</p>;
  return (
    <Link href={`/rune/${next.id}`} className="button">
      {carved.length === 0 ? `Start with ${next.id}` : `Next rune: ${next.id}`}
    </Link>
  );
}
