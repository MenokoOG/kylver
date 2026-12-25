import type { Lore } from "../../src/domain/content-schema.ts";

export const voluspaCosmology: Lore = {
  id: "voluspa-cosmology",
  title: "Völuspá: Mythic Timeline and World Order",
  body: {
    text: "Völuspá is a “big picture” spine: creation, the ordering of beings, the fate-thread, and the catastrophe/renewal cycle. When adding lore, you can tag entries by where they fit in the arc: creation, ordering, conflict, doom, renewal.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Völuspá" },
    ],
  },
  tags: ["poetic-edda", "cosmology"],
  godIds: ["odinn", "thor", "freyja", "loki"],
  runeIds: [],
};
