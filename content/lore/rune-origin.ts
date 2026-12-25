import type { Lore } from "../../src/domain/content-schema.ts";

export const runeOrigin: Lore = {
  id: "rune-origin",
  title: "Origin of Runes",
  body: {
    text: "Common stories connect rune-knowledge with sacrifice, ordeal, and disciplined practice. The takeaway for learning: slow, deliberate repetition beats binge-studying.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Hávamál (Odin’s ordeal + runes)" },
    ],
  },
  tags: ["myth", "odinn"],
  godIds: ["odinn"],
  runeIds: ["ansuz"],
};
