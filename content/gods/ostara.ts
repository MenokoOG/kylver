import type { God } from "../../src/domain/content-schema.ts";

export const ostara: God = {
  id: "ostara",
  name: "Ostara",
  group: "Other",
  functions: ["production"],
  domains: ["dawn", "renewal"],
  summary: {
    text: "Associated with dawn and renewal.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["dagaz"],
};
