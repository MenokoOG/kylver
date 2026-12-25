import type { Lore } from "../../src/domain/content-schema.ts";

export const norwegianRunePoem: Lore = {
  id: "norwegian-rune-poem",
  title: "Norwegian Rune Poem: Compressed Associations",
  body: {
    text: "The Norwegian poem is short and often cryptic. Use it as a “signal,” not a full explanation: if a rune is consistently linked to a specific natural force, tool, or social obligation, that is a strong hint about its core association.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "dickins-1915", section: "Norwegian Rune Poem" },
    ],
  },
  tags: ["rune-poems", "norwegian"],
  godIds: [],
  runeIds: [],
};
