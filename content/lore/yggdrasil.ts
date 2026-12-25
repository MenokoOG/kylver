import type { Lore } from "../../src/domain/content-schema.ts";

export const yggdrasil: Lore = {
  id: "yggdrasil",
  title: "Yggdrasil",
  body: {
    text: "Many rune traditions use the World Tree as a memory-map: roots, trunk, and branches correspond to layers of experience. Use it as a mental scaffold for placing gods, worlds, and runes into a single picture.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (cosmology, tree, wells)" },
      { sourceId: "bellows-1923", section: "Völuspá" },
    ],
  },
  tags: ["cosmology"],
  godIds: [],
  runeIds: [],
};
