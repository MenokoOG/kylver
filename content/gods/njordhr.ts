import type { God } from "../../src/domain/content-schema.ts";

export const njordhr: God = {
  id: "njordhr",
  name: "Njordhr (Njord)",
  group: "Vanir",
  functions: ["production"],
  domains: ["sea", "wealth", "voyaging"],
  summary: {
    text: "Vanic deity associated with the sea and prosperity.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["laguz"],
};
