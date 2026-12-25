import type { Lore } from "../../src/domain/content-schema.ts";

export const divineSociety: Lore = {
  id: "divine-society",
  title: "Gods: Aesir & Vanir",
  body: {
    text: "In Norse tradition, the divine community is often described with groups such as the Aesir and the Vanir. Aesir are commonly framed as the gods of sovereignty and war, while Vanir are linked with fertility, prosperity, and well-being. In practice, you’ll see rune correspondences and lore reference both groups.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  tags: ["gods", "cosmology"],
  godIds: ["odinn", "freyr", "freyja"],
  runeIds: ["ansuz", "ingwaz"],
};
