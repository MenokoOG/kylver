import type { Lore } from "../../src/domain/content-schema.ts";

export const runePoemsOverview: Lore = {
  id: "rune-poems-overview",
  title: "Rune Poems: A Memorization Map",
  body: {
    text: "The rune poems are short verses that pair each rune-name with a vivid image or proverb-like line. For study, treat them as a mnemonic layer: name -> image -> meaning -> sound -> shape. We use the poems as a cross-check, not as a single authoritative meaning.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "dickins-1915", section: "Introduction; Rune poems collection" },
    ],
  },
  tags: ["sources", "rune-poems", "memory"],
  godIds: [],
  runeIds: [],
};
