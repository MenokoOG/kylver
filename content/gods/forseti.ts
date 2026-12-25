import type { God } from "../../src/domain/content-schema.ts";

export const forseti: God = {
  id: "forseti",
  name: "Forseti",
  group: "Aesir",
  functions: ["law"],
  domains: ["conciliation", "justice"],
  summary: {
    text: "Associated with lawful settlement and fair judgment.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["raidho"],
};
