import type { God } from "../../src/domain/content-schema.ts";

export const thor: God = {
  id: "thor",
  name: "Thorr (Thor)",
  group: "Aesir",
  functions: ["strength", "protection"],
  domains: ["strength", "storm", "defense"],
  summary: {
    text: "Protector figure associated with strength and defense against chaotic forces.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Þrymskviða; Hymiskviða" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Thor, Mjöllnir, giants)" },
    ],
  },
  runeIds: ["thurisaz", "othala"],
};
