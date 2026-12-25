import type { Lore } from "../../src/domain/content-schema.ts";

export const ragnarokCycle: Lore = {
  id: "ragnarok-cycle",
  title: "Ragnarok: Doom and Renewal (Not Just “The End”)",
  body: {
    text: "Ragnarok is described as catastrophe and renewal. For study, treat it as a cycle: signs, collapse, confrontation, aftermath, and re-emergence. This helps you connect lore entries to a consistent structure rather than isolated facts.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Völuspá (Ragnarok passages)" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Ragnarok overview)" },
    ],
  },
  tags: ["poetic-edda", "ragnarok"],
  godIds: ["odinn", "thor", "loki", "heimdallr"],
  runeIds: [],
};
