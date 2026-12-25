import type { Lore } from "../../src/domain/content-schema.ts";

export const nornsAndWyrd: Lore = {
  id: "norns-and-wyrd",
  title: "Norns, Fate, and Wyrd: How “Destiny” Works Here",
  body: {
    text: "The Norns are often treated as a system: past, present, and future constraints weaving together. For study, treat fate as “constraints + consequences,” not passive inevitability. This makes rune work and journaling prompts more grounded: what constraints exist, what actions fit the path, what are the consequences?",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Norns at the well)" },
    ],
  },
  tags: ["fate", "cosmology"],
  godIds: [],
  runeIds: ["perthro", "algiz", "raidho"],
};
