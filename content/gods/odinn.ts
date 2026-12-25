import type { God } from "../../src/domain/content-schema.ts";

export const odinn: God = {
  id: "odinn",
  name: "Odhinn (Odin)",
  group: "Aesir",
  functions: ["sovereignty", "wisdom"],
  domains: ["inspiration", "ecstasy", "rulership", "magic"],
  summary: {
    text: "Chief god associated with rulership, wisdom-seeking, and runic knowledge.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Hávamál; also references in Völuspá" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Odin and the Aesir)" },
    ],
  },
  runeIds: ["ansuz", "gebo", "eihwaz", "mannaz", "dagaz", "othala"],
};
