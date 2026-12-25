import type { Lore } from "../../src/domain/content-schema.ts";

export const nineWorlds: Lore = {
  id: "nine-worlds",
  title: "The Nine Worlds",
  body: {
    text: "The worlds framework (Asgard, Midgard, Hel, etc.) is a narrative tool. In the app, treat it like a graph: nodes are worlds, edges are travel/relations, and lore entries link to the nodes.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (world structure)" },
      { sourceId: "bellows-1923", section: "Völuspá" },
    ],
  },
  tags: ["cosmology"],
  godIds: [],
  runeIds: [],
};
