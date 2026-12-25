import type { God } from "../../src/domain/content-schema.ts";

export const ullr: God = {
  id: "ullr",
  name: "Ullr",
  group: "Aesir",
  functions: ["strength"],
  domains: ["skill", "oaths"],
  summary: {
    text: "Associated with skill and steadiness in commitments.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["eihwaz"],
};
