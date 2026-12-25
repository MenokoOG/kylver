import type { Lore } from "../../src/domain/content-schema.ts";

export const freyjaAndSeidr: Lore = {
  id: "freyja-and-seidr",
  title: "Freyja and Seidr",
  body: {
    text: "Freyja is commonly associated with seidr in later lore discussions. For this app, treat it as context + mnemonic: combine a water-themed rune (Laguz) with a growth-themed rune (Berkanan) to remember 'flow + cultivation'.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Freyja, Folkvangr, seidr mention)" },
    ],
  },
  tags: ["gods", "practice", "seidr"],
  godIds: ["freyja"],
  runeIds: ["berkano", "laguz"],
};
