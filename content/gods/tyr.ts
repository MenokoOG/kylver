import type { God } from "../../src/domain/content-schema.ts";

export const tyr: God = {
  id: "tyr",
  name: "Tyr",
  group: "Aesir",
  functions: ["strength", "law"],
  domains: ["justice", "oaths", "courage"],
  summary: {
    text: "Associated with law, oaths, and courageous commitment.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Fenrir binding)" },
    ],
  },
  runeIds: ["tiwaz"],
};
