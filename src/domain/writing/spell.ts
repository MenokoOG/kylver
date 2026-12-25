import type { RuneId } from "../content-schema.ts";

/** Checked before single letters, so "th" becomes one rune. */
const PAIRS: Record<string, RuneId[]> = { th: ["thurisaz"], ng: ["ingwaz"] };

/**
 * A modern letter-for-letter convention. The Elder Futhark has no c, q, v, x or y, so those borrow the
 * nearest sound.
 */
const LETTERS: Record<string, RuneId[]> = {
  a: ["ansuz"], b: ["berkano"], c: ["kenaz"], d: ["dagaz"], e: ["ehwaz"], f: ["fehu"], g: ["gebo"],
  h: ["hagalaz"], i: ["isa"], j: ["jera"], k: ["kenaz"], l: ["laguz"], m: ["mannaz"], n: ["nauthiz"],
  o: ["othala"], p: ["perthro"], q: ["kenaz"], r: ["raidho"], s: ["sowilo"], t: ["tiwaz"], u: ["uruz"],
  v: ["wunjo"], w: ["wunjo"], x: ["kenaz", "sowilo"], y: ["jera"], z: ["algiz"],
};

export const MAX_WRITING_LENGTH = 40;

export interface Spelling {
  /** One list of runes per word. */
  words: RuneId[][];
  /** Characters with no rune, each once, in the order met. */
  skipped: string[];
}

/** Spells Latin letters in runes. Anything else is left out and reported, never guessed at. */
export function spell(text: string): Spelling {
  const skipped: string[] = [];
  const words = text
    .slice(0, MAX_WRITING_LENGTH)
    .toLowerCase()
    .split(/\s+/)
    .map((word) => {
      const runes: RuneId[] = [];
      for (let at = 0; at < word.length; at += 1) {
        const pair = PAIRS[word.slice(at, at + 2)];
        const found = pair ?? LETTERS[word.charAt(at)];
        if (pair) at += 1;
        if (found) runes.push(...found);
        else if (!skipped.includes(word.charAt(at))) skipped.push(word.charAt(at));
      }
      return runes;
    })
    .filter((runes) => runes.length > 0);
  return { words, skipped };
}
