import type { God } from "../../src/domain/content-schema.ts";

export const baldr: God = {
  id: "baldr",
  name: "Baldr",
  group: "Aesir",
  functions: ["sovereignty"],
  domains: ["light", "beauty", "renewal"],
  summary: {
    text: "Associated with light and ideals of harmony.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Baldr’s death)" },
    ],
  },
  runeIds: ["laguz"],
};
