import type { God } from "../../src/domain/content-schema.ts";

export const nornir: God = {
  id: "nornir",
  name: "Nornir",
  group: "Other",
  functions: ["sovereignty"],
  domains: ["fate", "weaving"],
  summary: {
    text: "Fate-weavers; the shaping of destinies.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["nauthiz", "perthro"],
};
