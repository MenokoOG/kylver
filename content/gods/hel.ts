import type { God } from "../../src/domain/content-schema.ts";

export const hel: God = {
  id: "hel",
  name: "Hel",
  group: "Other",
  functions: ["threshold"],
  domains: ["underworld", "rest", "limits"],
  summary: {
    text: "Associated with the realm of the dead and the boundary of life.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Hel and the realm of Hel)" },
    ],
  },
  runeIds: ["berkano"],
};
