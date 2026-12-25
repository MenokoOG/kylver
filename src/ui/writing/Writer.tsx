"use client";

import Link from "next/link";
import { useState } from "react";

import type { Rune } from "@/domain/content-schema";
import { MAX_WRITING_LENGTH, spell } from "@/domain/writing/spell";

import { Glyph } from "../Glyph";
import styles from "./Writer.module.css";

/** Type a word, see it in runes. Each rune leads to its lesson. */
export function Writer({ runes }: { runes: readonly Rune[] }) {
  const [text, setText] = useState("");
  const { words, skipped } = spell(text);
  const find = (id: string) => runes.find((rune) => rune.id === id);

  return (
    <>
      <label className={styles.field}>
        Your word or name
        <input
          type="text"
          value={text}
          maxLength={MAX_WRITING_LENGTH}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => setText(event.target.value)}
        />
      </label>
      <div className={styles.words} aria-live="polite">
        {words.map((word, at) => (
          <ol key={at} className={styles.word} aria-label={`Word ${at + 1} in runes`}>
            {word.map((id, position) => {
              const rune = find(id);
              if (rune === undefined) return null;
              return (
                <li key={position}>
                  <Link href={`/rune/${id}`} aria-label={`${id}, the sound ${rune.transliteration}`}>
                    <Glyph strokes={rune.strokes} />
                    <span>{rune.transliteration}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ))}
      </div>
      {skipped.length > 0 && <p role="status">No rune for: {skipped.join(" ")}</p>}
      <p className={styles.note}>
        This is a modern letter-for-letter spelling, made for fun. It is not how any old inscription was written.
      </p>
    </>
  );
}
