import type { God } from "../../src/domain/content-schema.ts";

export const mani: God = {
  id: "mani",
  name: "Mani",
  group: "Other",
  functions: ["phenomena"],
  domains: ["moon", "cycles"],
  summary: {
    text: "Personification of the moon and its cycles.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["tiwaz"],
};
