import type { God } from "../../src/domain/content-schema.ts";

export const freyr: God = {
  id: "freyr",
  name: "Freyr",
  group: "Vanir",
  functions: ["production"],
  domains: ["fertility", "harvest", "peace"],
  summary: {
    text: "Vanic god linked with fertility, good seasons, and prosperity.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Skírnismál" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Vanir and Frey)" },
    ],
  },
  runeIds: ["wunjo", "jera", "ehwaz", "ingwaz"],
};
