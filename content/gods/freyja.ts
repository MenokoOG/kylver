import type { God } from "../../src/domain/content-schema.ts";

export const freyja: God = {
  id: "freyja",
  name: "Freyja",
  group: "Vanir",
  functions: ["production", "love"],
  domains: ["love", "seidr", "fertility"],
  summary: {
    text: "Vanic goddess linked with fertility, love, and magical practice.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Freyja, Folkvangr)" },
    ],
  },
  runeIds: ["kenaz", "gebo", "ehwaz"],
};
