import type { God } from "../../src/domain/content-schema.ts";

export const skadhi: God = {
  id: "skadhi",
  name: "Skaði (Skadi)",
  group: "Jotnar",
  functions: ["endurance", "strength"],
  domains: ["winter", "mountains", "hunting"],
  summary: {
    text: "A winter/mountain figure tied to endurance, independence, and the hard path.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: [],
};
