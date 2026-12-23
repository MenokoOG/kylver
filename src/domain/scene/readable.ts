import type { Inscription, RuneId } from "../content-schema.ts";

/** Runes of an inscription the learner hasn't carved yet, each once. */
export function missingRunes(inscription: Inscription, carved: readonly RuneId[]): RuneId[] {
  return [...new Set(inscription.runeIds)].filter((runeId) => !carved.includes(runeId));
}

/** The lesson inscription to offer in a rune's scene. Test and practice pieces never appear there. */
export function lessonInscription(inscriptions: readonly Inscription[], runeId: RuneId): Inscription | undefined {
  return inscriptions.find((entry) => entry.use === "lesson" && entry.runeIds.includes(runeId));
}
