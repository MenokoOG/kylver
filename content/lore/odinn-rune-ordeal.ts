import type { Lore } from "../../src/domain/content-schema.ts";

export const odinnRuneOrdeal: Lore = {
  id: "odinn-rune-ordeal",
  title: "Odin and the Rune-Ordeal",
  body: {
    text: "A common teaching story ties rune-knowledge to Odin's self-sacrifice and sustained ordeal. Use the myth as a learning rule: train like a craft — deliberate reps, clear notes, and honest review.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Hávamál" },
    ],
  },
  tags: ["myth", "odinn", "discipline"],
  godIds: ["odinn"],
  runeIds: ["ansuz"],
};
