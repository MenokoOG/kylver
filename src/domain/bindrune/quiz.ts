import type { RuneId } from "../content-schema.ts";
import type { BindMode } from "./compose.ts";

export interface BindruneChallenge {
  runeIds: RuneId[];
  mode: BindMode;
  /** The answers and the wrong choices, in rune row order. */
  options: RuneId[];
}

/**
 * Made by Kylver, so they are modern and make no claim about any find. The wrong choices are picked by
 * hand: none of them can be traced inside the shape.
 */
export const CHALLENGES: readonly BindruneChallenge[] = [
  { runeIds: ["tiwaz", "tiwaz", "tiwaz"], mode: "stacked", options: ["fehu", "raidho", "tiwaz", "berkano"] },
  { runeIds: ["gebo", "ansuz"], mode: "stacked", options: ["uruz", "ansuz", "gebo", "wunjo", "berkano"] },
  { runeIds: ["hagalaz", "raidho"], mode: "ligature", options: ["uruz", "raidho", "hagalaz", "jera", "dagaz"] },
  { runeIds: ["fehu", "othala"], mode: "stacked", options: ["fehu", "thurisaz", "sowilo", "berkano", "othala"] },
];

/** Every rune in the bindrune has to be named, and nothing else. One miss fails. */
export function namedEveryRune(picked: readonly RuneId[], runeIds: readonly RuneId[]): boolean {
  const wanted = new Set(runeIds);
  const chosen = new Set(picked);
  return wanted.size === chosen.size && [...wanted].every((id) => chosen.has(id));
}
